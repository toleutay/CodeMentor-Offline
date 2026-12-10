"use strict";

(function setupCloudDrafts(){
  if (document.documentElement.dataset.cloud !== "true") return;
  const panel = document.querySelector("#cloudPanel");
  const keyField = document.querySelector("#cloudKey");
  const status = document.querySelector("#cloudStatus");
  const actions = [...panel.querySelectorAll("[data-cloud-action]")];
  panel.hidden = false;
  document.querySelector("#cloudEdition").hidden = false;
  document.querySelector("#cloudLink").hidden = true;
  keyField.value = localStorage.getItem("cm-cloud-workspace") || "";
  const show = message => { status.textContent = message; };
  document.querySelector("#cloudGenerate").onclick = () => {
    if (keyField.value && !confirm("Создать новое пространство? Сохрани прежний ключ, чтобы открыть прежние черновики.")) return;
    keyField.value = Array.from(crypto.getRandomValues(new Uint8Array(32)),byte=>byte.toString(16).padStart(2,"0")).join("");
    localStorage.setItem("cm-cloud-workspace",keyField.value);
    show("Пространство создано. Скопируй ключ для доступа с другого устройства.");
  };
  document.querySelector("#cloudCopy").onclick = async () => {
    if (!keyField.value) return show("Сначала создай пространство или вставь ключ.");
    try {
      await navigator.clipboard.writeText(keyField.value);
      show("Ключ скопирован. Он даёт доступ к черновикам, храни его как пароль.");
    } catch {
      keyField.type = "text";
      keyField.select();
      show("Скопируй выделенный ключ сочетанием Ctrl+C.");
    }
  };
  actions.forEach(button => button.onclick = async () => {
    const key = keyField.value.trim();
    if (!/^[a-f0-9]{64}$/.test(key)) return show("Создай пространство или вставь его ключ из 64 символов.");
    const task = current;
    if (task >= tasks.length) return show("Облачное сохранение доступно для 26 встроенных задач.");
    const method = button.dataset.cloudAction;
    const editor = document.querySelector("#code");
    const initialDraft = editor.value;
    const profile = user;
    if (method === "DELETE" && !confirm("Удалить облачный черновик этой задачи?")) return;
    localStorage.setItem("cm-cloud-workspace",key);
    actions.forEach(control => { control.disabled = true; });
    show("Обращаюсь к облачной базе…");
    try {
      const response = await fetch("/api/drafts/"+task,{
        method, headers:{Authorization:"Bearer "+key,...(method==="PUT"?{"Content-Type":"application/json"}:{})},
        body:method==="PUT"?JSON.stringify({code:initialDraft}):undefined,
        signal:AbortSignal.timeout(12000)
      });
      if (response.status===404 && method==="GET") return show("Для этой задачи пока нет облачного черновика.");
      if (response.status===400) return show("Сократи черновик до 12 000 символов и попробуй снова.");
      if (!response.ok) throw new Error("cloud_request_failed");
      const result = await response.json();
      if (method==="GET") {
        if (current!==task || user!==profile || editor.value!==initialDraft) return show("Задача или редактор изменились. Нажми «Загрузить» ещё раз.");
        if (initialDraft && result.code!==initialDraft && !confirm("Заменить содержание редактора облачным черновиком?")) return show("Загрузка отменена.");
        editor.value=result.code;
        state().drafts[task]=result.code;
        persist();
        renderProfile();
        show("Черновик загружен из облачной базы.");
      } else {
        show(method==="PUT"?"Черновик сохранён в облачной базе.":"Черновик удалён из облачной базы.");
      }
    } catch {
      show("Облако недоступно. Проверь подключение и повтори попытку.");
    } finally {
      actions.forEach(control => { control.disabled = false; });
    }
  });
})();
