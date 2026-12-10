"use strict";

const mentorCopy = {
  ru: {
    mentorTitle:"Разбор ошибки", mentorTry:"Открыть в трассировщике",mentorJump:"Перейти к строке",outcomeRate:"Доля принятых проверок",
    mentorExample:"Проверь пример по шагам. На какой строке значение впервые отличается от твоего расчёта?",
    mentorEdge:"Пример работает. Проверь границы алгоритма на собственном вводе.",
    mentorMaximum:"Что произойдёт с начальным максимумом, если все элементы списка меньше нуля? Проверь значение перед первым сравнением.",
    mentorRange:"Начинается ли диапазон с нужного числа? Проверь, входит ли последнее число в range().",
    mentorZero:"Что должно остаться в аккумуляторе, когда цикл не выполнится ни разу?",
    mentorSyntax:"Прочитай строку из сообщения Python и строку перед ней. Сходятся ли скобки, двоеточия и отступы?",
    mentorInput:"Сколько раз код вызывает input()? Сравни это число с количеством строк во входе.",
    mentorRuntime:"Проверь значения и типы переменных перед строкой, указанной в сообщении Python.",
    mentorTimeout:"Посмотри, меняется ли переменная, от которой зависит условие выхода из цикла.",
    traceRun:"Трассировать код", traceTitle:"Шаги программы", tracePrev:"Назад", traceNext:"Далее",
    traceLine:"Следующая строка", traceVars:"Переменные", traceOutput:"Вывод на этом шаге",
    traceStart:"Состояние перед выполнением строки", traceEnd:"Итог выполнения",
    traceCapped:"Показаны первые 160 остановок. Итоговый вывод доступен на последнем шаге.",
    traceNoVars:"Переменных пока нет", traceEmpty:"Нет вывода", traceStep:"Шаг",
    outcomeTitle:"Результаты проверок", outcomeScope:"Проверки с разбивкой по результату",
    outcomePassed:"Принято", outcomeWrong:"Другой вывод", outcomeError:"Ошибка Python", outcomeTimeout:"Тайм-аут"
  },
  en: {
    mentorTitle:"Diagnose the error", mentorTry:"Open in the tracer",mentorJump:"Go to line",outcomeRate:"Pass rate",
    mentorExample:"Step through the example. Which line first gives a value different from your calculation?",
    mentorEdge:"The example works. Try boundary cases with your own input.",
    mentorMaximum:"What happens to the starting maximum when every element is below zero? Inspect its value before the first comparison.",
    mentorRange:"Does the range start at the right value? Check whether range() includes the last number.",
    mentorZero:"What should stay in the accumulator when the loop runs zero times?",
    mentorSyntax:"Read the line reported by Python and the one above it. Check brackets, colons and indentation.",
    mentorInput:"How many times does the code call input()? Compare that with the number of input lines.",
    mentorRuntime:"Inspect the values and types before the line reported by Python.",
    mentorTimeout:"Check whether the variable controlling the loop exit changes.",
    traceRun:"Trace code", traceTitle:"Execution steps", tracePrev:"Previous", traceNext:"Next",
    traceLine:"Next line", traceVars:"Variables", traceOutput:"Output at this step",
    traceStart:"State before executing the line", traceEnd:"Execution result",
    traceCapped:"Showing the first 160 stops. The last step shows the final output.",
    traceNoVars:"No variables yet", traceEmpty:"No output", traceStep:"Step",
    outcomeTitle:"Check results", outcomeScope:"Checks with a recorded outcome",
    outcomePassed:"Passed", outcomeWrong:"Wrong output", outcomeError:"Python error", outcomeTimeout:"Timed out"
  },
  kk: {
    mentorTitle:"Қатені талдау", mentorTry:"Қадамдап орындауды ашу",mentorJump:"Жолға өту",outcomeRate:"Қабылданған тексерулер үлесі",
    mentorExample:"Мысалды қадамдап тексер. Қай жолда мән алғаш рет есебіңнен өзгеше шықты?",
    mentorEdge:"Мысал дұрыс. Шекаралық жағдайларды өз дерегіңмен тексер.",
    mentorMaximum:"Барлық элемент нөлден кіші болса, бастапқы максимумға не болады? Бірінші салыстыру алдындағы мәнді тексер.",
    mentorRange:"Ауқым дұрыс саннан бастала ма? Соңғы санның range() ауқымына кіретінін тексер.",
    mentorZero:"Цикл бір рет те орындалмаса, жинақтауышта қандай мән қалуы керек?",
    mentorSyntax:"Python көрсеткен жолды және алдыңғы жолды оқы. Жақшаларды, қос нүктелерді және шегіністерді тексер.",
    mentorInput:"Код input() функциясын неше рет шақырады? Оны кіріс жолдарының санымен салыстыр.",
    mentorRuntime:"Python көрсеткен жолға дейінгі айнымалылардың мәндері мен түрлерін тексер.",
    mentorTimeout:"Циклден шығу шартындағы айнымалы өзгеретінін тексер.",
    traceRun:"Кодты қадамдап орындау", traceTitle:"Бағдарлама қадамдары", tracePrev:"Артқа", traceNext:"Келесі",
    traceLine:"Келесі жол", traceVars:"Айнымалылар", traceOutput:"Осы қадамдағы шығыс",
    traceStart:"Жол орындалғанға дейінгі күй", traceEnd:"Орындау нәтижесі",
    traceCapped:"Алғашқы 160 тоқтау көрсетілді. Соңғы қадамда қорытынды шығыс бар.",
    traceNoVars:"Айнымалылар әзірше жоқ", traceEmpty:"Шығыс жоқ", traceStep:"Қадам",
    outcomeTitle:"Тексеру нәтижелері", outcomeScope:"Нәтижесі тіркелген тексерулер",
    outcomePassed:"Қабылданды", outcomeWrong:"Басқа нәтиже", outcomeError:"Python қатесі", outcomeTimeout:"Уақыт шегі"
  }
};

function diagnosis(result, taskIndex, example) {
  if (result.kind === "timeout") return {key:"mentorTimeout", input:example};
  if (result.kind === "error") {
    const key=/SyntaxError|IndentationError|TabError/.test(result.message) ? "mentorSyntax"
      : /EOFError/.test(result.message) ? "mentorInput" : "mentorRuntime";
    const line=Number(/\bon line (\d+)\b/.exec(result.message)?.[1]);
    return {key,input:example,line};
  }
  if (result.kind !== "wrong") return null;
  if (!result.index) return {key:"mentorExample",input:example};
  if (taskIndex === 13) return {key:"mentorMaximum",input:"-8 -3 -5"};
  if (taskIndex === 8) return {key:"mentorRange",input:"2"};
  if (taskIndex === 9) return {key:"mentorZero",input:"1"};
  return {key:"mentorEdge",input:example};
}

let mentorDiagnosis;
let traceSession;
let traceEpoch=0;
let traceBusy=false;

function resetMentor() {
  mentorDiagnosis=undefined;
  $("#mentorCard").hidden=true;
}

function showMentor(result, index, example) {
  mentorDiagnosis=diagnosis(result,index,example);
  renderMentor();
}

function renderMentor() {
  $("#mentorCard").hidden=!mentorDiagnosis;
  if (mentorDiagnosis) {
    $("#mentorQuestion").textContent=t(mentorDiagnosis.key);
    const line=mentorDiagnosis.line;
    const jump=$("#mentorJump");
    jump.hidden=!(line>0 && line<=$("#code").value.split("\n").length);
    jump.textContent=t("mentorJump")+" "+line;
  }
  if (traceSession) renderTrace();
}

function clearTrace() {
  traceEpoch++;
  traceSession=undefined;
  $("#traceView").hidden=true;
}

function renderTrace() {
  const {lines,frames,position,capped}=traceSession;
  const frame=frames[position];
  const numbers=position+1+" / "+frames.length;
  $("#tracePosition").textContent=t("traceStep")+" "+numbers;
  $("#traceSeek").setAttribute("aria-label",t("traceStep"));
  $("#traceSeek").max=frames.length-1;
  $("#traceSeek").value=position;
  $("#tracePrev").disabled=position===0;
  $("#traceNext").disabled=position===frames.length-1;
  $("#traceCaption").textContent=frame.line?t("traceStart"):t(capped?"traceCapped":"traceEnd");
  $("#traceSource").textContent=frame.line?frame.line+"  "+(lines[frame.line-1]||""):"—";
  const list=$("#traceVars");
  list.replaceChildren();
  for (const [name,value] of frame.variables) {
    const term=document.createElement("dt");
    const description=document.createElement("dd");
    term.textContent=name;
    description.textContent=value;
    list.append(term,description);
  }
  if (!list.children.length) {
    const empty=document.createElement("dt");
    empty.textContent=frame.line?t("traceNoVars"):"—";
    list.append(empty);
  }
  $("#traceConsole").textContent=frame.output||t("traceEmpty");
}

async function traceCurrent() {
  if (traceBusy || !ensureLogin()) return;
  const code=$("#code").value;
  const input=$("#tryInput").value;
  const source=code+(functionCalls[current]||"");
  const status=$("#tryOutput");
  if (!code.trim()) {status.textContent=t("tryEmpty");return;}
  clearTrace();
  const epoch=traceEpoch;
  traceBusy=true;
  $("#traceRun").disabled=true;
  $("#tryRun").disabled=true;
  status.textContent=t("tryRunning");
  try {
    const result=await runPython(source,[[input,null]],true);
    if (epoch!==traceEpoch) return;
    status.textContent=result.kind==="output"?"":result.message||t(result.kind==="timeout"?"tryTimeout":"tryUnavailable");
    if (!result.frames?.length) return;
    traceSession={
      lines:source.split("\n"),
      frames:[...result.frames,{line:null,variables:[],output:result.output}],
      position:0,
      capped:result.capped
    };
    $("#traceView").hidden=false;
    renderTrace();
  } finally {
    traceBusy=false;
    $("#traceRun").disabled=false;
    $("#tryRun").disabled=false;
  }
}

function setupMentor() {
  $("#mentorJump").onclick=()=>{
    const editor=$("#code");
    const line=mentorDiagnosis?.line;
    const lines=editor.value.split("\n");
    if (!line||line>lines.length) return;
    const start=lines.slice(0,line-1).reduce((offset,part)=>offset+part.length+1,0);
    editor.focus();
    editor.setSelectionRange(start,start+lines[line-1].length);
    const height=parseFloat(getComputedStyle(editor).lineHeight);
    editor.scrollTop=Math.max(0,(line-2)*height);
    updateEditorPosition();
  };
  $("#mentorTry").onclick=()=>{
    if (!mentorDiagnosis) return;
    $("#tryPanel").open=true;
    $("#tryInput").value=mentorDiagnosis.input;
    $("#tryPanel").scrollIntoView({block:"nearest"});
    traceCurrent();
  };
  $("#traceRun").onclick=traceCurrent;
  $("#tracePrev").onclick=()=>{traceSession.position--;renderTrace();};
  $("#traceNext").onclick=()=>{traceSession.position++;renderTrace();};
  $("#traceSeek").oninput=event=>{traceSession.position=Number(event.target.value);renderTrace();};
  $("#tryInput").addEventListener("input",()=>{
    clearTrace();
    $("#tryOutput").textContent="";
  });
}

function renderOutcomes(results) {
  const kinds=["passed","wrong","error","timeout"];
  const total=kinds.reduce((sum,kind)=>sum+(results[kind]||0),0);
  $("#outcomeTotal").textContent=total;
  $("#outcomeRate").textContent=total
    ?new Intl.NumberFormat(lang,{style:"percent",maximumFractionDigits:0}).format((results.passed||0)/total)
    :"—";
  $("#outcomes").replaceChildren(...kinds.map(kind=>{
    const row=document.createElement("div");
    const label=document.createElement("span");
    const count=document.createElement("strong");
    const bar=document.createElement("progress");
    label.textContent=t("outcome"+kind[0].toUpperCase()+kind.slice(1));
    count.textContent=results[kind]||0;
    bar.max=total||1;
    bar.value=results[kind]||0;
    bar.dataset.kind=kind;
    bar.setAttribute("aria-label",label.textContent);
    row.append(label,count,bar);
    return row;
  }));
}
