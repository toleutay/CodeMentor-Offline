"use strict";

const backupCopy={
  ru:{
    backupTitle:"Резервная копия профиля",backupSave:"Скачать профиль",backupLoad:"Восстановить из файла",
    backupHelp:"Копия переносит прогресс и черновики в новый локальный профиль.",
    backupInvalid:"Файл не похож на резервную копию CodeMentor или превышает 2 МБ.",
    backupDone:"Резервная копия восстановлена в отдельный профиль.",
    profilePick:"Локальные профили",profileCreate:"Или введи новое имя"
  },
  en:{
    backupTitle:"Profile backup",backupSave:"Download profile",backupLoad:"Restore from file",
    backupHelp:"A backup restores progress and drafts as a separate local profile.",
    backupInvalid:"This is not a CodeMentor backup or the file exceeds 2 MB.",
    backupDone:"Backup restored as a separate profile.",
    profilePick:"Local profiles",profileCreate:"Or enter a new name"
  },
  kk:{
    backupTitle:"Профильдің сақтық көшірмесі",backupSave:"Профильді жүктеу",backupLoad:"Файлдан қалпына келтіру",
    backupHelp:"Сақтық көшірме прогресс пен нобайларды бөлек жергілікті профильге қалпына келтіреді.",
    backupInvalid:"Файл CodeMentor сақтық көшірмесіне сәйкес келмейді немесе көлемі 2 МБ-тан асады.",
    backupDone:"Сақтық көшірме бөлек профиль ретінде қалпына келтірілді.",
    profilePick:"Жергілікті профильдер",profileCreate:"Немесе жаңа ат енгіз"
  }
};

const backupFormat="codementor-profile-1";
const backupLimit=2_000_000;

function profileRecord(value) {
  return value!==null && typeof value==="object" && !Array.isArray(value);
}
function countValue(value) {
  return Number.isSafeInteger(value)&&value>=0?value:0;
}
function boundedStrings(values,count,length) {
  return Array.isArray(values)?values.filter(value=>typeof value==="string").slice(0,count)
    .map(value=>value.slice(0,length)):[];
}
function taskCountMap(input,limit,valueFilter) {
  const result={};
  if (!profileRecord(input)) return result;
  for (const [key,value] of Object.entries(input)) {
    if (!/^(0|[1-9]\d*)$/.test(key)||Number(key)>=limit)continue;
    const clean=valueFilter(value);
    if (clean!==undefined) result[key]=clean;
  }
  return result;
}

function cleanProfileBackup(document,builtInCount,lessonCount) {
  if (!profileRecord(document)||document.format!==backupFormat||
      typeof document.name!=="string"||!document.name.trim()||!profileRecord(document.progress)) return null;
  const progress=document.progress;
  const custom=[];
  if (Array.isArray(progress.custom)) {
    for (const item of progress.custom.slice(0,150)) {
      if (!Array.isArray(item)||![0,2,3,4].every(index=>typeof item[index]==="string")||
          !["basics","conditions","loops","lists","functions"].includes(item[1])) return null;
      custom.push([item[0].slice(0,150),item[1],item[2].slice(0,3000),item[3].slice(0,12000),item[4].slice(0,12000),
        boundedStrings(item[5],20,80),boundedStrings(item[6],12,400),"custom"]);
    }
  }
  const limit=builtInCount+custom.length;
  const date=/^\d{4}-\d{2}-\d{2}$/;
  const activity={};
  if (profileRecord(progress.activity)) {
    for (const [key,value] of Object.entries(progress.activity).slice(-3660)) {
      if (date.test(key)) activity[key]=countValue(value);
    }
  }
  const history=Array.isArray(progress.history)?progress.history.slice(-150).filter(item=>
    profileRecord(item)&&typeof item.label==="string"&&typeof item.date==="string"&&date.test(item.date)
  ).map(item=>({label:item.label.slice(0,300),date:item.date})):[];
  const results={};
  if (profileRecord(progress.results)) {
    for (const key of ["passed","wrong","error","timeout"]) results[key]=countValue(progress.results[key]);
  }
  function indices(value,max) {
    if (!Array.isArray(value)) return [];
    return [...new Set(value.filter(index=>Number.isInteger(index)&&index>=0&&index<max))];
  }
  return {
    name:document.name.trim().slice(0,30),
    progress:{
      xp:countValue(progress.xp),done:indices(progress.done,limit),
      hints:countValue(progress.hints),attempts:countValue(progress.attempts),
      drafts:taskCountMap(progress.drafts,limit,code=>typeof code==="string"?code.slice(0,60000):undefined),
      activity,history,lessons:indices(progress.lessons,lessonCount),custom,
      streak:countValue(progress.streak),best:countValue(progress.best),
      lastDay:typeof progress.lastDay==="string"&&date.test(progress.lastDay)?progress.lastDay:"",
      lastTask:Number.isInteger(progress.lastTask)&&progress.lastTask>=0&&progress.lastTask<limit?progress.lastTask:0,
      hintLevels:taskCountMap(progress.hintLevels,limit,value=>Math.min(12,countValue(value))),results
    }
  };
}

function renderLocalProfiles() {
  const list=$("#localProfileList");
  const peers=Object.entries(data).filter(([,value])=>profileRecord(value));
  $("#knownProfiles").hidden=peers.length===0;
  list.replaceChildren();
  for (const [id,value] of peers) {
    const button=document.createElement("button");
    button.type="button";
    button.className="btn ghost small";
    button.textContent=value.displayName||id;
    button.onclick=()=>openLocalProfile(id,value.displayName||id);
    list.append(button);
  }
}

function setupProfileBackup() {
  $("#backupExport").onclick=()=>{
    if(!ensureLogin())return;
    const body=JSON.stringify({format:backupFormat,name:user.name,progress:state()},null,2);
    downloadJson("codementor-profile.json",body);
  };
  $("#backupImport").onclick=()=>$("#backupFile").click();
  $("#backupFile").onchange=async event=>{
    const input=event.target,file=input.files[0];
    input.value="";
    if (!file) return;
    const status=$("#backupStatus");
    if (file.size>backupLimit) {status.textContent=t("backupInvalid");return;}
    try {
      const restored=cleanProfileBackup(JSON.parse(await file.text()),tasks.length,lessons.length);
      if (!restored) {status.textContent=t("backupInvalid");return;}
      let id;
      do {id="restored-"+Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>n.toString(16).padStart(2,"0")).join("");}
      while (Object.hasOwn(data,id));
      data[id]={...restored.progress,displayName:restored.name};
      const previous=user;
      user={id,name:restored.name};
      if (!persist()) {
        delete data[id];
        user=previous;
        status.textContent=t("storageFailed");
        return;
      }
      openLocalProfile(id,restored.name,"profile");
      status.textContent=t("backupDone");
    } catch {
      status.textContent=t("backupInvalid");
    }
  };
}

function downloadJson(filename,body) {
  downloadFile(filename,body,"application/json");
}

function downloadFile(filename,body,type) {
  const file=new Blob([body],{type});
  const url=URL.createObjectURL(file);
  const link=document.createElement("a");
  link.href=url;
  link.download=filename;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
