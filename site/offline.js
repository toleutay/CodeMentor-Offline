"use strict";

const offlineLabels = {
  ru:["Офлайн-копия готова","Офлайн-режим"],
  en:["Offline copy ready","Offline mode"],
  kk:["Офлайн көшірме дайын","Офлайн режим"]
};

(function prepareOffline(){
  const indicator=document.querySelector("#offlineIndicator");
  if(!("serviceWorker" in navigator)||!["http:","https:"].includes(location.protocol)) return;
  let ready=false;
  function update(){
    const labels=offlineLabels[document.documentElement.lang]||offlineLabels.ru;
    indicator.hidden=!ready;
    indicator.textContent=labels[navigator.onLine?0:1];
    indicator.dataset.connected=String(navigator.onLine);
  }
  addEventListener("online",update);
  addEventListener("offline",update);
  document.querySelector("#language").addEventListener("change",update);
  navigator.serviceWorker.register("./offline-worker.js")
    .then(()=>navigator.serviceWorker.ready)
    .then(()=>{ready=true;update();})
    .catch(()=>{indicator.hidden=true;});
})();
