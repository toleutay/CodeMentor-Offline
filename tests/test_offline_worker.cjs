"use strict";

const {readFileSync}=require("node:fs");
const {test}=require("node:test");
const assert=require("node:assert/strict");
const vm=require("node:vm");

test("precaches the application and serves the editor after a network failure",async()=>{
  const root="https://example.test/CodeMentor-Offline/";
  const events=new Map();
  const sharedName="other-project";
  let currentName;
  const removed=[];
  let connected=false;
  const saved=new Map();
  const cache={
    async addAll(urls) {
      for(const url of urls) saved.set(url.href,new Response("cached "+url.pathname));
    },
    async put(url,response) { saved.set(url,response); },
    async match(url) { return saved.get(url)?.clone(); }
  };
  const scope={
    addEventListener:(name,handler)=>events.set(name,handler),
    registration:{scope:root},
    clients:{claim:async()=>{}}
  };
  vm.runInNewContext(readFileSync("site/offline-worker.js","utf8"),{
    self:scope,URL,Response,
    caches:{
      async open(name){currentName=name;return cache;},
      async keys(){return [sharedName,currentName,"codementor-static:"+root+"outdated"];},
      async delete(name){removed.push(name);}
    },
    fetch:async request=>{if(connected)return new Response("network "+request.url);throw new Error("offline");}
  });
  let action;
  events.get("install")({waitUntil:promise=>{action=promise;}});
  await action;
  assert.ok(saved.has(root+"index.html"));
  assert.ok(saved.has(root+"mentor.js"));
  assert.ok(saved.has(root+"vendor/skulpt-runtime.js"));
  events.get("activate")({waitUntil:promise=>{action=promise;}});
  await action;
  assert.deepEqual(removed,["codementor-static:"+root+"outdated"]);

  function request(url,mode="cors"){
    action=undefined;
    events.get("fetch")({
      request:{method:"GET",mode,url},
      respondWith:promise=>{action=promise;}
    });
    return action;
  }
  assert.match(await (await request(root+"?demo=1","navigate")).text(),/index\.html/);
  assert.match(await (await request(root+"mentor.js?v=5")).text(),/mentor\.js/);
  connected=true;
  await request(root+"mentor.js","navigate");
  connected=false;
  assert.match(await (await request(root,"navigate")).text(),/index\.html/);
  assert.match(await (await request(root+"mentor.js")).text(),/network .*mentor\.js/);
  assert.equal(request(root+"api/drafts/13"),undefined);
  assert.equal(request("https://example.test/CodeMentor-Other/index.html"),undefined);
});
