const hex = bytes => Array.from(bytes,byte=>byte.toString(16).padStart(2,"0")).join("");
const hash = async text => hex(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text))));

function normalizeClassroomName(value,max) {
  if (typeof value!=="string") return null;
  const clean=value.trim().normalize("NFC");
  return clean.length>0&&clean.length<=max?clean:null;
}

async function classroomStatus(db,ownerHash) {
  const teacher=await db.prepare("SELECT id, name FROM classrooms WHERE owner_hash = ?").bind(ownerHash).first();
  const student=await db.prepare(
    "SELECT c.id, c.name, m.display_name FROM classroom_members m JOIN classrooms c ON c.id=m.classroom_id WHERE m.member_hash=?"
  ).bind(ownerHash).first();
  if (teacher) {
    const counts=await db.prepare("SELECT COUNT(*) AS count FROM classroom_members WHERE classroom_id=?")
      .bind(teacher.id).first();
    const {results}=await db.prepare(`
      SELECT a.task_id, COUNT(t.member_hash) AS completed
      FROM classroom_assignments a
      LEFT JOIN classroom_completions t ON t.classroom_id=a.classroom_id AND t.task_id=a.task_id
      WHERE a.classroom_id=? GROUP BY a.task_id ORDER BY a.task_id`
    ).bind(teacher.id).all();
    teacher.members=counts.count;
    teacher.assignments=results;
  }
  if (student) {
    const {results}=await db.prepare(`
      SELECT a.task_id, t.completed_at
      FROM classroom_assignments a
      LEFT JOIN classroom_completions t ON t.classroom_id=a.classroom_id AND t.task_id=a.task_id AND t.member_hash=?
      WHERE a.classroom_id=? ORDER BY a.task_id`
    ).bind(ownerHash,student.id).all();
    student.assignments=results;
  }
  return {teacher,student};
}

async function classroomRoute(request,db,path) {
  if (request.method==="OPTIONS") return new Response(null,{status:405});
  const key=readKey(request);
  if (!key) return json({error:"workspace_key_required"},401);
  const ownerHash=await hash(key);
  const method=request.method;
  if (path==="/api/classroom"&&method==="GET") {
    return json(await classroomStatus(db,ownerHash));
  }
  if (path==="/api/classroom"&&method==="POST") {
    const body=await readBoundedJson(request,2048);
    const name=normalizeClassroomName(body?.name,70);
    if (!name) return json({error:"classroom_name_required"},400);
    const created=await db.prepare(
      "INSERT INTO classrooms(id,owner_hash,name) VALUES (?,?,?) ON CONFLICT(owner_hash) DO NOTHING RETURNING id"
    ).bind(crypto.randomUUID(),ownerHash,name).first();
    return created?json({created:true},201):json({error:"classroom_exists"},409);
  }
  if (path==="/api/classroom/invite"&&method==="POST") {
    const code=hex(crypto.getRandomValues(new Uint8Array(16)));
    const updated=await db.prepare("UPDATE classrooms SET invite_hash=? WHERE owner_hash=? RETURNING id")
      .bind(await hash(code),ownerHash).first();
    return updated?json({code}):json({error:"classroom_missing"},404);
  }
  if (path==="/api/classroom/join"&&method==="POST") {
    const body=await readBoundedJson(request,2048);
    const displayName=normalizeClassroomName(body?.name,30);
    if (!displayName||typeof body.code!=="string"||!/^[a-f0-9]{32}$/.test(body.code)) {
      return json({error:"invite_and_name_required"},400);
    }
    const matched=await db.prepare("SELECT id,owner_hash FROM classrooms WHERE invite_hash=?")
      .bind(await hash(body.code)).first();
    if (!matched) return json({error:"invite_missing"},404);
    if (matched.owner_hash===ownerHash) return json({error:"teacher_cannot_join"},409);
    // Recheck the invite in the write. A concurrent rotation invalidates the old code.
    const joined=await db.prepare(`
      INSERT INTO classroom_members(classroom_id,member_hash,display_name)
      SELECT id,?,? FROM classrooms WHERE id=? AND invite_hash=?
      ON CONFLICT(member_hash) DO NOTHING RETURNING classroom_id`
    ).bind(ownerHash,displayName,matched.id,await hash(body.code)).first();
    if (joined) return json({joined:true},201);
    const existing=await db.prepare("SELECT classroom_id FROM classroom_members WHERE member_hash=?").bind(ownerHash).first();
    return existing?.classroom_id===matched.id
      ?json({joined:true}):json({error:existing?"already_joined":"invite_missing"},existing?409:404);
  }
  const item=/^\/api\/classroom\/(assignments|completions)\/(\d{1,2})$/.exec(path);
  if (!item||method!=="PUT"||Number(item[2])>25) return json({error:"not_found"},404);
  const task=Number(item[2]);
  if (item[1]==="assignments") {
    const teacher=await db.prepare("SELECT id FROM classrooms WHERE owner_hash=?").bind(ownerHash).first();
    if (!teacher) return json({error:"classroom_missing"},404);
    await db.prepare("INSERT INTO classroom_assignments(classroom_id,task_id) VALUES (?,?) ON CONFLICT DO NOTHING")
      .bind(teacher.id,task).run();
    return json({assigned:true});
  }
  const assignment=await db.prepare(`
    SELECT a.classroom_id FROM classroom_assignments a
    JOIN classroom_members m ON m.classroom_id=a.classroom_id
    WHERE m.member_hash=? AND a.task_id=?`
  ).bind(ownerHash,task).first();
  if (!assignment) return json({error:"assignment_missing"},404);
  await db.prepare("INSERT INTO classroom_completions(classroom_id,member_hash,task_id) VALUES (?,?,?) ON CONFLICT DO NOTHING")
    .bind(assignment.classroom_id,ownerHash,task).run();
  return json({reported:true});
}
