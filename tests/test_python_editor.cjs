"use strict";

const assert=require("node:assert/strict");
const {readFileSync}=require("node:fs");
const {test}=require("node:test");
const vm=require("node:vm");
const scope=vm.createContext({});
vm.runInContext(readFileSync("site/python-editor.js","utf8"),scope);

test("syntax highlighting preserves original Python source",()=>{
  const source='if мән > 1:\n    print("a#b")  # note\n';
  const tokens=scope.pythonTokens(source);
  assert.equal(tokens.map(([,value])=>value).join(""),source);
  assert.ok(tokens.some(([kind,value])=>kind==="keyword"&&value==="if"));
  assert.ok(tokens.some(([kind,value])=>kind==="builtin"&&value==="print"));
  assert.ok(tokens.some(([kind,value])=>kind==="string"&&value==='"a#b"'));
  assert.ok(tokens.some(([kind,value])=>kind==="comment"&&value==="# note"));
});
test("ordinary user text is safe to insert as text nodes",()=>{
  const source='"""<em>quoted # note</em>"""\nprint(0xff, 2.5e-4)\n';
  const tokens=scope.pythonTokens(source);
  assert.equal(tokens.map(([,value])=>value).join(""),source);
  assert.ok(tokens.some(([kind,value])=>kind==="string"&&value.includes("<em>")));
  assert.ok(tokens.some(([kind,value])=>kind==="number"&&value==="0xff"));
});
