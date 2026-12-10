"use strict";

const assert=require("node:assert/strict");
const {readFileSync}=require("node:fs");
const {test}=require("node:test");
const vm=require("node:vm");

const context=vm.createContext({});
vm.runInContext(readFileSync("site/profile-backup.js","utf8"),context);
const clean=vm.runInContext("cleanProfileBackup",context);
const copy=object=>JSON.parse(JSON.stringify(object));

test("restores course records without copying unknown keys or invalid indices",()=>{
  const input=JSON.parse(`{
    "format":"codementor-profile-1",
    "name":" Асылбек ",
    "progress":{"xp":80,"attempts":2,"done":[0,0,26,58,"1"],"lessons":[0,2,5],
    "drafts":{"0":"print('Сәлем')","26":"answer","99":"stale","__proto__":"invalid"},
    "custom":[["Own","basics","Description","1","1",[],["Think"],"custom"]],
    "results":{"passed":1,"wrong":1,"other":10},"lastTask":26,
    "cloudKey":"must stay out","activity":{"2026-12-10":2,"not a date":30},
    "history":[{"label":"Checked answer","date":"2026-12-10"},{"label":"wrong","date":"bad"}]}
  }`);
  const restored=copy(clean(input,26,5));
  assert.equal(restored.name,"Асылбек");
  assert.deepEqual(restored.progress.done,[0,26]);
  assert.deepEqual(restored.progress.lessons,[0,2]);
  assert.deepEqual(restored.progress.drafts,{"0":"print('Сәлем')","26":"answer"});
  assert.deepEqual(restored.progress.results,{passed:1,wrong:1,error:0,timeout:0});
  assert.equal(restored.progress.cloudKey,undefined);
  assert.equal(restored.progress.lastTask,26);
  assert.deepEqual(restored.progress.activity,{"2026-12-10":2});
  assert.equal(restored.progress.history.length,1);
});

test("rejects a malformed backup without attempting to restore it",()=>{
  assert.equal(clean({format:"wrong",name:"Some name",progress:{}},26,5),null);
  const broken={format:"codementor-profile-1",name:"Some name",progress:{custom:[["incomplete"]]}};
  assert.equal(clean(broken,26,5),null);
});
