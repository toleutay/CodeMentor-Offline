"use strict";

const root = self.registration.scope;
const prefix = "codementor-static:" + root;
const cacheName = prefix + "2026-12-11-editor";
const paths = [
  "", "index.html", "theme.css", "checker.js", "reference.js", "study.js",
  "mentor.js", "curriculum.js", "offline.js", "profile-backup.js", "language-content.js", "classroom.js", "python-editor.js", "cloud.js", "vendor/skulpt-runtime.js"
];
const shell = new URL("index.html",root).href;

self.addEventListener("install",event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(paths.map(path=>new URL(path,root)))));
});

self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch",event=>{
  const request=event.request;
  const url=new URL(request.url);
  if (request.method!=="GET"||!url.href.startsWith(root)) return;
  url.search="";
  url.hash="";
  if (!paths.some(path=>url.href===new URL(path,root).href)) return;
  const fallback=request.mode==="navigate"?shell:url.href;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    try {
      const response=await fetch(request);
      if (response.ok) await cache.put(fallback,response.clone()).catch(()=>{});
      return response;
    } catch {
      return await cache.match(fallback)||Response.error();
    }
  })());
});
