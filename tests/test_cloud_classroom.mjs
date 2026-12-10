import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {DatabaseSync} from "node:sqlite";
import {test} from "node:test";

const workerSource=await readFile("dist/server/index.js","utf8");
const {default:worker}=await import("data:text/javascript;base64,"+Buffer.from(workerSource).toString("base64"));

test("instructors assign exercises and see student completion counts",async t=>{
  const connection=new DatabaseSync(":memory:");
  t.after(()=>connection.close());
  connection.exec("PRAGMA foreign_keys = ON");
  for(const migration of ["0000_cloud_drafts","0001_classrooms"]) {
    connection.exec(await readFile("drizzle/"+migration+".sql","utf8"));
  }
  const db={
    prepare(sql){
      return {bind(...args){return statement(sql,args);},first(){return statement(sql,[]).first();}};
    }
  };
  function statement(sql,args) {
    const prepared=connection.prepare(sql);
    return {
      async first(){return prepared.get(...args)||null;},
      async all(){return {results:prepared.all(...args)};},
      async run(){return prepared.run(...args);}
    };
  }

  const instructor="a".repeat(64);
  const student="b".repeat(64);
  const guest="c".repeat(64);
  const path="/api/classroom";
  async function call(route,key,method="GET",body) {
    const headers=key?{Authorization:"Bearer "+key}:{};
    const response=await worker.fetch(new Request("https://example.test"+route,{
      method,headers,...(body?{body:JSON.stringify(body)}:{})
    }),{DB:db});
    return {status:response.status,body:await response.json()};
  }
  assert.equal((await call(path,null)).status,401);
  assert.equal((await call(path,instructor,"POST",{name:"CS-401"})).status,201);
  assert.equal((await call(path,instructor,"POST",{name:"Another"})).status,409);
  assert.equal((await call(path+"/assignments/13",guest,"PUT")).status,404);
  assert.equal((await call(path+"/assignments/13",instructor,"PUT")).status,200);
  assert.equal((await call(path+"/assignments/99",instructor,"PUT")).status,404);
  const first=(await call(path+"/invite",instructor,"POST")).body.code;
  const second=(await call(path+"/invite",instructor,"POST")).body.code;
  assert.notEqual(first,second);
  assert.equal((await call(path+"/join",guest,"POST",{code:first,name:"Guest"})).status,404);
  assert.equal((await call(path+"/join",instructor,"POST",{code:second,name:"Instructor"})).status,409);
  assert.equal((await call(path+"/join",student,"POST",{code:second,name:"Learner"})).status,201);
  assert.equal((await call(path+"/join",student,"POST",{code:second,name:"Learner"})).status,200);
  assert.equal((await call(path+"/completions/13",guest,"PUT")).status,404);
  assert.equal((await call(path+"/completions/13",student,"PUT")).status,200);
  assert.equal((await call(path+"/completions/13",student,"PUT")).status,200);
  const teaching=(await call(path,instructor)).body.teacher;
  assert.equal(teaching.members,1);
  assert.deepEqual(teaching.assignments,[{task_id:13,completed:1}]);
  assert.equal("invite_hash" in teaching,false);
  const learning=(await call(path,student)).body;
  assert.equal(learning.teacher,null);
  assert.ok(learning.student.assignments[0].completed_at);
  assert.equal((await call(path,guest)).body.student,null);
  assert.equal((await call("/api/drafts/13",student,"PUT",{code:"print('Сәлем')"})).status,200);
  assert.equal((await call("/api/drafts/13",guest)).status,404);
  assert.equal((await call("/api/drafts/13",student)).body.code,"print('Сәлем')");
  assert.equal((await call("/api/drafts/13",student,"DELETE")).status,200);
});
