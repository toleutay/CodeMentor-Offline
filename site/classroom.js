"use strict";

const classroomCopy={
  ru:{
    navClassroom:"Группа",classroomTitle:"Учебная группа",classroomLead:"Назначай задачи или присоединяйся по коду. Статусы выполнения доступны организатору группы.",
    classroomKey:"Секретный ключ пространства",classroomKeyHelp:"Сохрани ключ для входа с другого устройства.",
    classroomGenerate:"Создать ключ",classroomCopy:"Скопировать ключ",classroomCopied:"Ключ скопирован.",classroomOpen:"Открыть группу",classroomTeacher:"Моя группа",classroomCreate:"Создать группу",
    classroomName:"Название группы",classroomInvite:"Выпустить код приглашения",classroomInviteCode:"Код приглашения",
    classroomInviteHelp:"Новый код заменяет прежний. Уже подключённые ученики сохраняют доступ.",
    classroomTask:"Задача",classroomAssign:"Назначить",classroomExport:"Скачать отчёт",classroomMembers:"Участники",classroomReports:"Сообщили о выполнении",
    classroomJoin:"Присоединиться к группе",classroomNick:"Имя в группе",classroomStudent:"Мои назначения",
    classroomNoTasks:"Пока задач нет.",classroomLaunch:"Открыть задачу",classroomComplete:"Сообщить о выполнении",
    classroomCompleted:"Отмечено",classroomSolveFirst:"Сначала пройди проверку задачи в текущем профиле.",
    classroomNote:"Статусы передают ученики после локальной проверки Python. Оценивание остаётся у преподавателя.",
    classroomInvalidKey:"Введи ключ пространства из 64 символов.",classroomBusy:"Обращаюсь к учебной группе…",
    classroomReady:"Группа обновлена.",classroomError:"Группа недоступна. Проверь ключ и подключение.",
    classroomBadInput:"Проверь заполнение полей.",classroomInviteMissing:"Код приглашения устарел или введён с ошибкой.",
    classroomConflict:"У этого пространства уже есть группа или членство.",
    classroomSelectKey:"Сначала открой группу с ключом пространства."
  },
  en:{
    navClassroom:"Classroom",classroomTitle:"Classroom",classroomLead:"Assign exercises or join with an invitation. The organizer sees completion reports.",
    classroomKey:"Secret workspace key",classroomKeyHelp:"Keep the key to open your workspace from another device.",
    classroomGenerate:"Generate key",classroomCopy:"Copy key",classroomCopied:"Key copied.",classroomOpen:"Open classroom",classroomTeacher:"My classroom",classroomCreate:"Create classroom",
    classroomName:"Classroom name",classroomInvite:"Generate invitation",classroomInviteCode:"Invitation code",
    classroomInviteHelp:"A new code replaces the previous one. Existing members keep access.",
    classroomTask:"Exercise",classroomAssign:"Assign",classroomExport:"Download report",classroomMembers:"Members",classroomReports:"Reported complete",
    classroomJoin:"Join a classroom",classroomNick:"Classroom display name",classroomStudent:"My assignments",
    classroomNoTasks:"No assignments yet.",classroomLaunch:"Open exercise",classroomComplete:"Report completion",
    classroomCompleted:"Reported",classroomSolveFirst:"Pass the exercise check in the current profile first.",
    classroomNote:"Learners report completion after a local Python check. Teachers retain grading responsibility.",
    classroomInvalidKey:"Enter a 64-character workspace key.",classroomBusy:"Connecting to the classroom…",
    classroomReady:"Classroom updated.",classroomError:"Classroom unavailable. Check the key and your connection.",
    classroomBadInput:"Check the fields and try again.",classroomInviteMissing:"The invitation is invalid or expired.",
    classroomConflict:"This workspace already teaches or belongs to a classroom.",
    classroomSelectKey:"Open the classroom using a workspace key first."
  },
  kk:{
    navClassroom:"Топ",classroomTitle:"Оқу тобы",classroomLead:"Тапсырма тағайында немесе шақыру кодымен қосыл. Тапсырма күйлерін топ ұйымдастырушысы көреді.",
    classroomKey:"Кеңістіктің құпия кілті",classroomKeyHelp:"Басқа құрылғыдан кіру үшін кілтті сақта.",
    classroomGenerate:"Кілт жасау",classroomCopy:"Кілтті көшіру",classroomCopied:"Кілт көшірілді.",classroomOpen:"Топты ашу",classroomTeacher:"Менің тобым",classroomCreate:"Топ құру",
    classroomName:"Топ атауы",classroomInvite:"Шақыру кодын жасау",classroomInviteCode:"Шақыру коды",
    classroomInviteHelp:"Жаңа код алдыңғы кодты ауыстырады. Қосылған оқушылардың қолжетімділігі сақталады.",
    classroomTask:"Тапсырма",classroomAssign:"Тағайындау",classroomExport:"Есепті жүктеп алу",classroomMembers:"Қатысушылар",classroomReports:"Орындалғанын хабарлады",
    classroomJoin:"Топқа қосылу",classroomNick:"Топтағы атың",classroomStudent:"Маған берілген тапсырмалар",
    classroomNoTasks:"Әзірше тапсырма жоқ.",classroomLaunch:"Тапсырманы ашу",classroomComplete:"Орындалғанын хабарлау",
    classroomCompleted:"Белгіленді",classroomSolveFirst:"Алдымен осы профильде тапсырманың тексеруінен өт.",
    classroomNote:"Оқушы жергілікті Python тексерісінен кейін орындалғанын хабарлайды. Бағалауды оқытушы жүргізеді.",
    classroomInvalidKey:"64 таңбалы кеңістік кілтін енгіз.",classroomBusy:"Оқу тобына қосылып жатыр…",
    classroomReady:"Топ деректері жаңартылды.",classroomError:"Топ қолжетімсіз. Кілт пен қосылымды тексер.",
    classroomBadInput:"Өрістердің толтырылуын тексер.",classroomInviteMissing:"Шақыру коды ескірген немесе қате енгізілген.",
    classroomConflict:"Бұл кеңістікте топ не мүшелік бар.",
    classroomSelectKey:"Алдымен кеңістік кілтімен топты аш."
  }
};

function setupClassroom() {
  if (document.documentElement.dataset.cloud!=="true") return;
  const root=$("#classroom");
  const key=$("#classroomKey");
  const status=$("#classroomStatus");
  $("#classroomNav").hidden=false;
  key.value=localStorage.getItem("cm-cloud-workspace")||"";
  let record=null;
  let currentKey="";
  let busy=false;

  function announce(message) { status.textContent=t(message); }
  function keyValue() { return key.value.trim().toLowerCase(); }
  function optionTitle(index) { return taskDisplay(tasks[index],index)[0]; }
  function button(label,callback) {
    const control=document.createElement("button");
    control.type="button";
    control.className="btn ghost small";
    control.textContent=t(label);
    control.onclick=callback;
    return control;
  }

  function renderList(container,list,member) {
    container.replaceChildren();
    if (!list.length) {
      const text=document.createElement("p");
      text.className="tiny muted";
      text.textContent=t("classroomNoTasks");
      container.append(text);
    }
    for (const entry of list) {
      const index=entry.task_id;
      if (!tasks[index]) continue;
      const row=document.createElement("div");
      row.className="classroom-task";
      const label=document.createElement("strong");
      label.textContent=optionTitle(index);
      row.append(label);
      if (member) {
        row.append(button("classroomLaunch",()=>{pick(index);go("practice");}));
        const report=button(entry.completed_at?"classroomCompleted":"classroomComplete",()=>{
          if (!state().done.includes(index)) return announce("classroomSolveFirst");
          run("/completions/"+index,"PUT");
        });
        report.disabled=Boolean(entry.completed_at);
        row.append(report);
      } else {
        const count=document.createElement("span");
        count.className="tiny muted";
        count.textContent=t("classroomReports")+" "+entry.completed+" / "+record.teacher.members;
        row.append(count);
      }
      container.append(row);
    }
  }

  function render() {
    const controls=$("#classroomWorkspace");
    controls.hidden=!record;
    if (!record) return;
    const teacher=record.teacher;
    const student=record.student;
    $("#classroomCreateForm").hidden=Boolean(teacher);
    $("#classroomTeacher").hidden=!teacher;
    $("#classroomJoinForm").hidden=Boolean(student);
    $("#classroomStudent").hidden=!student;
    if (teacher) {
      $("#classroomTeacherName").textContent=teacher.name;
      $("#classroomMemberCount").textContent=t("classroomMembers")+" "+teacher.members;
      const select=$("#classroomTask");
      const previous=select.value;
      select.replaceChildren();
      tasks.forEach((_,index)=>{
        if (teacher.assignments.some(item=>item.task_id===index)) return;
        const option=document.createElement("option");
        option.value=String(index);
        option.textContent=optionTitle(index);
        select.append(option);
      });
      if ([...select.options].some(option=>option.value===previous)) select.value=previous;
      $("#classroomAssign").disabled=select.options.length===0;
      $("#classroomExport").disabled=teacher.assignments.length===0;
      renderList($("#classroomTeacherTasks"),teacher.assignments,false);
    }
    if (student) {
      $("#classroomStudentName").textContent=student.name;
      renderList($("#classroomStudentTasks"),student.assignments,true);
    }
  }

  async function request(path,method,secret,body) {
    const response=await fetch("/api/classroom"+path,{
      method,headers:{Authorization:"Bearer "+secret,...(body?{"Content-Type":"application/json"}:{})},
      body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(12000)
    });
    const result=await response.json();
    if (!response.ok) {
      const error=new Error(result.error||"request");
      error.status=response.status;
      throw error;
    }
    return result;
  }

  async function run(path="",method="GET",body) {
    if (busy) return;
    const secret=keyValue();
    if (!/^[a-f0-9]{64}$/.test(secret)) return announce("classroomInvalidKey");
    if (method!=="GET"&&secret!==currentKey) return announce("classroomSelectKey");
    busy=true;
    const buttons=[...root.querySelectorAll("button")];
    const disabled=buttons.map(button=>button.disabled);
    buttons.forEach(button=>{button.disabled=true;});
    root.setAttribute("aria-busy","true");
    announce("classroomBusy");
    try {
      const result=await request(path,method,secret,body);
      if (keyValue()!==secret) return;
      if (path==="/invite") {
        $("#classroomInviteCode").value=result.code;
        $("#classroomInviteResult").hidden=false;
      }
      const updated=method==="GET"?result:await request("","GET",secret);
      if (keyValue()!==secret) return;
      currentKey=secret;
      localStorage.setItem("cm-cloud-workspace",secret);
      if ($("#cloudKey").value!==secret) $("#cloudKey").value=secret;
      record=updated;
      render();
      announce("classroomReady");
    } catch(error) {
      if (keyValue()!==secret) return;
      const problem=error.status===400?"classroomBadInput":error.status===409?"classroomConflict":
        error.message==="invite_missing"?"classroomInviteMissing":"classroomError";
      announce(problem);
    } finally {
      busy=false;
      root.removeAttribute("aria-busy");
      buttons.forEach((button,index)=>{button.disabled=disabled[index];});
      render();
    }
  }

  key.oninput=()=>{
    record=null;
    currentKey="";
    render();
    $("#classroomInviteResult").hidden=true;
    $("#classroomInviteCode").value="";
    status.textContent="";
  };
  $("#classroomKeyGenerate").onclick=()=>{
    if (keyValue()) { key.focus(); key.select(); return; }
    key.value=Array.from(crypto.getRandomValues(new Uint8Array(32)),value=>value.toString(16).padStart(2,"0")).join("");
    run();
  };
  $("#classroomKeyCopy").onclick=async()=>{
    const secret=keyValue();
    if (!/^[a-f0-9]{64}$/.test(secret)) return announce("classroomInvalidKey");
    try {
      await navigator.clipboard.writeText(secret);
      announce("classroomCopied");
    } catch {
      key.type="text";
      key.select();
      key.addEventListener("blur",()=>{key.type="password";},{once:true});
    }
  };
  $("#classroomOpen").onclick=()=>run();
  $("#classroomCreateForm").onsubmit=event=>{
    event.preventDefault();
    run("","POST",{name:$("#classroomName").value});
  };
  $("#classroomJoinForm").onsubmit=event=>{
    event.preventDefault();
    run("/join","POST",{name:$("#classroomNick").value,code:$("#classroomJoinCode").value.trim().toLowerCase()});
  };
  $("#classroomInvite").onclick=()=>run("/invite","POST");
  $("#classroomExport").onclick=()=>{
    if (!record?.teacher) return;
    const quote=value=>'"'+String(value).replaceAll('"','""')+'"';
    const teacher=record.teacher;
    const rows=[["task_id",t("classroomTask"),t("classroomMembers"),t("classroomReports")]];
    for (const entry of teacher.assignments) {
      if (tasks[entry.task_id]) rows.push([entry.task_id+1,optionTitle(entry.task_id),teacher.members,entry.completed]);
    }
    const csv="\ufeff"+rows.map(row=>row.map(quote).join(",")).join("\r\n");
    downloadFile("codementor-classroom.csv",csv,"text/csv;charset=utf-8");
  };
  $("#classroomAssign").onclick=()=>{
    const task=$("#classroomTask").value;
    if(task!=="") run("/assignments/"+task,"PUT");
  };
  $("#language").addEventListener("change",render);
  root.addEventListener("focusin",()=>{
    if (!keyValue()) key.value=localStorage.getItem("cm-cloud-workspace")||"";
  });
}
