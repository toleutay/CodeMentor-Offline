const json = (data, status = 200) => Response.json(data, {
  status, headers: {"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}
});

async function readBoundedJson(request,limit) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let total = 0;
  let text = "";
  for (;;) {
    const {done, value} = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > limit) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, {stream:true});
  }
  try {
    return JSON.parse(text + decoder.decode());
  } catch {
    return null;
  }
}

function readKey(request) {
  return /^Bearer ([a-f0-9]{64})$/.exec(request.headers.get("Authorization")||"")?.[1];
}

async function route(request, env) {
  const url = new URL(request.url);
  if (url.pathname === "/api/health" && request.method === "GET") {
    await env.DB.prepare("SELECT COUNT(*) FROM cloud_drafts").first();
    return json({status:"ok", database:"D1"});
  }
  if (url.pathname==="/api/classroom"||url.pathname.startsWith("/api/classroom/")) {
    return classroomRoute(request,env.DB,url.pathname);
  }
  const match = /^\/api\/drafts\/(\d{1,2})$/.exec(url.pathname);
  if (match) {
    if (Number(match[1]) > 25) return json({error:"unknown_task"},404);
    if (!["GET","PUT","DELETE"].includes(request.method)) return json({error:"method"},405);
    const key = readKey(request);
    if (!key) return json({error:"workspace_key_required"},401);
    const owner = await hash(key);
    const task = Number(match[1]);
    if (request.method === "GET") {
      const draft = await env.DB.prepare("SELECT code, updated_at FROM cloud_drafts WHERE owner_hash = ? AND task_id = ?").bind(owner,task).first();
      return draft ? json(draft) : json({error:"draft_missing"},404);
    }
    if (request.method === "DELETE") {
      await env.DB.prepare("DELETE FROM cloud_drafts WHERE owner_hash = ? AND task_id = ?").bind(owner,task).run();
      return json({deleted:true});
    }
    const {code} = await readBoundedJson(request,32000)||{};
    if (typeof code!=="string"||code.length>12000) return json({error:"invalid_code"},400);
    const draft = await env.DB.prepare("INSERT INTO cloud_drafts (owner_hash,task_id,code) VALUES (?,?,?) ON CONFLICT(owner_hash,task_id) DO UPDATE SET code = excluded.code, updated_at = CURRENT_TIMESTAMP RETURNING updated_at").bind(owner,task,code).first();
    return json({saved:true,updated_at:draft.updated_at});
  }
  if (url.pathname === "/favicon.ico") return new Response(null,{status:204});
  const asset = Object.hasOwn(assets,url.pathname) && assets[url.pathname];
  if (!asset || request.method !== "GET") return json({error:"not_found"},404);
  return new Response(asset[1],{headers:{"Content-Type":asset[0],"X-Content-Type-Options":"nosniff"}});
}

export default {
  async fetch(request, env) {
    try {
      return await route(request,env);
    } catch (error) {
      console.error("CodeMentor Worker:",error.message);
      return json({error:"service_unavailable"},503);
    }
  }
};
