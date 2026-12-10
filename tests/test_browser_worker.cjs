"use strict";

const assert=require("node:assert/strict");
const {readFileSync}=require("node:fs");
const {test}=require("node:test");
const vm=require("node:vm");

test("the learner can inspect variables before the next line runs",async()=>{
  const response=await runCode("total = 1\nfor n in [2, 3]:\n    total += n\nprint(total)","",true);
  assert.equal(response.kind,"output");
  assert.equal(response.output,"6\n");
  assert.equal(response.frames[0].line,1);
  const comparisons=response.frames.filter(frame=>frame.line===3);
  const values=comparisons.map(frame=>Object.fromEntries(frame.variables).total);
  assert.deepEqual(JSON.parse(JSON.stringify(values)),["1","3"]);
});

test("the trace stops collecting frames while the calculation completes",async()=>{
  const response=await runCode("n = 0\nfor i in range(200):\n    n += 1\nprint(n)","",true);
  assert.equal(response.output,"200\n");
  assert.equal(response.frames.length,160);
  assert.equal(response.capped,true);
});

test("a runtime failure returns preceding snapshots",async()=>{
  const response=await runCode("value = 3\nprint(value / 0)","",true);
  assert.equal(response.kind,"error");
  assert.match(response.message,/ZeroDivisionError/);
  assert.ok(response.frames.some(frame=>frame.line===2));
});

async function runCode(source,input,trace){
  let result;
  const scope={window:{},postMessage:value=>{result=value;},setTimeout,clearTimeout,setImmediate,clearImmediate};
  scope.self=scope;
  const context=vm.createContext(scope);
  const read=name=>readFileSync("site/"+name,"utf8");
  vm.runInContext(read("vendor/skulpt-runtime.js"),context);
  vm.runInContext(scope.window.codeMentorRuntime,context);
  vm.runInContext(read("checker.js")+"\npythonWorker();",context);
  await scope.onmessage({data:{source,tests:[[input,null]],trace}});
  return result;
}
