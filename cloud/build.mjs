import {readFile,mkdir,writeFile} from "node:fs/promises";
const assets = {};
for (const [route,type,file] of [
  ["/","text/html","index.html"],
  ["/index.html","text/html","index.html"],
  ["/theme.css","text/css","theme.css"],
  ["/checker.js","text/javascript","checker.js"],
  ["/reference.js","text/javascript","reference.js"],
  ["/cloud.js","text/javascript","cloud.js"],
  ["/classroom.js","text/javascript","classroom.js"],
  ["/python-editor.js","text/javascript","python-editor.js"],
  ["/study.js","text/javascript","study.js"],
  ["/mentor.js","text/javascript","mentor.js"],
  ["/curriculum.js","text/javascript","curriculum.js"],
  ["/offline.js","text/javascript","offline.js"],
  ["/profile-backup.js","text/javascript","profile-backup.js"],
  ["/language-content.js","text/javascript","language-content.js"],
  ["/offline-worker.js","text/javascript","offline-worker.js"],
  ["/vendor/skulpt-runtime.js","text/javascript","vendor/skulpt-runtime.js"]
]) {
  let content = await readFile("site/"+file,"utf8");
  if (type === "text/html") content = content.replace('<html lang="ru">','<html lang="ru" data-cloud="true">');
  assets[route] = [type+"; charset=utf-8",content];
}
await mkdir("dist/server",{recursive:true});
const worker = await readFile("cloud/worker.mjs","utf8");
const classroom = await readFile("cloud/classroom.mjs","utf8");
await writeFile("dist/server/index.js","const assets = "+JSON.stringify(assets)+";\n"+classroom+";\n"+worker);
