"use strict";

const translatedTasks = {
  en: [
    ["Sum of two numbers","Read two integers from one line and print their sum."],
    ["Sum of three numbers","Read three integers and print their sum."],
    ["Square a number","Read an integer and print its square."],
    ["Data type","Convert the input to an integer and print its type."],
    ["Even or odd","Print «Чётное» for an even integer and «Нечётное» otherwise."],
    ["Greater of two","Print the greater of two integers."],
    ["Sign of a number","Print «Положительное» for a positive integer, «Отрицательное» for a negative integer, or «Ноль» for zero."],
    ["Leap year","Print «Да» for a leap year and «Нет» otherwise."],
    ["Sum from 1 to N","Print the sum of integers from 1 through N."],
    ["Factorial","Print the product of the integers from 1 through N. For N = 0 the product is 1."],
    ["Sum of digits","Print the sum of the digits of a positive integer."],
    ["Fibonacci numbers","Print the first N Fibonacci numbers, starting at 0 and 1."],
    ["Count even values","Count the even integers on the input line."],
    ["Maximum in a list","Find the largest integer in a non-empty list without max()."],
    ["Arithmetic mean","Print the arithmetic mean of the integers on the input line."],
    ["Unique values","Count the distinct integers on the input line."],
    ["Reverse a list","Print the input integers in reverse order."],
    ["Greeting function","Create greet(name) and return «Привет, {имя}!». The checker calls the function."],
    ["Square function","Create square(n) and return the square of n. The checker calls the function."],
    ["Primality test","Write is_prime(n) and return True for a prime number or False otherwise."],
    ["Palindrome","Print «Да» if the string reads the same in both directions, or «Нет» otherwise."],
    ["Count vowels","Count the Latin vowels a, e, i, o, u, ignoring case."],
    ["Multiples of three","Print the integers from 1 through N divisible by 3."],
    ["Multiplication table","Print the products of the input integer and each integer from 1 through 5."],
    ["Second largest value","Find the second largest distinct integer."],
    ["Matrix sum","Read one line. Rows are separated by / and numbers within each row by spaces. Print the sum of all entries."]
  ],
  kk: [
    ["Екі санның қосындысы","Бір жолдан екі бүтін сан оқып, қосындысын шығар."],
    ["Үш санның қосындысы","Үш бүтін сан оқып, қосындысын шығар."],
    ["Санның квадраты","Бүтін сан оқып, квадратын шығар."],
    ["Дерек түрі","Кірісті бүтін санға түрлендіріп, оның түрін шығар."],
    ["Жұп немесе тақ","Жұп сан үшін «Чётное», тақ сан үшін «Нечётное» деп шығар."],
    ["Екі санның үлкені","Екі бүтін санның үлкенін шығар."],
    ["Санның таңбасы","Оң сан үшін «Положительное», теріс сан үшін «Отрицательное», нөл үшін «Ноль» деп шығар."],
    ["Кібісе жыл","Кібісе жыл үшін «Да», басқа жылдар үшін «Нет» деп шығар."],
    ["1-ден N-ге дейінгі қосынды","1-ден N-ге дейінгі бүтін сандардың қосындысын шығар. N санын да қос."],
    ["Факториал","1-ден N-ге дейінгі бүтін сандардың көбейтіндісін шығар. N = 0 болса, нәтиже 1."],
    ["Цифрлар қосындысы","Оң бүтін санның цифрларының қосындысын шығар."],
    ["Фибоначчи сандары","0 және 1-ден бастап Фибоначчидің алғашқы N санын шығар."],
    ["Жұп мәндер саны","Кіріс жолындағы жұп бүтін сандарды сана."],
    ["Тізімдегі максимум","Бос емес тізімдегі ең үлкен бүтін санды max() қолданбай тап."],
    ["Орташа арифметикалық мән","Кіріс жолындағы бүтін сандардың орташа арифметикалық мәнін шығар."],
    ["Бірегей мәндер","Кіріс жолындағы әртүрлі бүтін сандардың санын тап."],
    ["Тізімді кері аудару","Кірістегі бүтін сандарды кері ретпен шығар."],
    ["Сәлемдесу функциясы","greet(name) функциясы «Привет, {имя}!» жолын қайтарсын. Тексергіш функцияны өзі шақырады."],
    ["Квадрат функциясы","square(n) функциясы n санының квадратын қайтарсын. Тексергіш функцияны өзі шақырады."],
    ["Жай санды тексеру","is_prime(n) функциясын жаз. Жай сан үшін True, қалған жағдайда False қайтар."],
    ["Палиндром","Жол екі бағытта бірдей оқылса «Да», әйтпесе «Нет» деп шығар."],
    ["Дауысты әріптер саны","Регистрді елемей, a, e, i, o, u латын дауыстыларын сана."],
    ["Үшке еселі сандар","1-ден N-ге дейінгі үшке бөлінетін сандарды шығар."],
    ["Көбейту кестесі","Кірістегі бүтін санды 1-ден 5-ке дейінгі әр санға көбейтіп, нәтижелерді шығар."],
    ["Екінші ең үлкен мән","Бірегей бүтін сандардың арасынан екінші ең үлкенін тап."],
    ["Матрица қосындысы","Бір жол оқы. Матрица қатарлары / белгісімен, сандар бос орынмен бөлінген. Барлық сандардың қосындысын шығар."]
  ]
};

const curriculumCopy = {
  ru:{skipContent:"Перейти к содержимому",cloudEditionLabel:"Облачная версия",previewQuestion:"Почему максимум равен нулю, если все числа отрицательные?",heroTitle:"Учись понимать<br><span class='grad'>свой код</span>",heroLead:"Пиши Python, проверяй решения и смотри, как меняются переменные на каждом шаге. Тьютор поможет найти причину ошибки.",exploreTrace:"Разобрать максимум",continueTask:"Продолжить задачу",noAnswer:"Выбери ответ",navDemo:"Демо",demoTitle:"Почему максимум оказался равен нулю?",demoDesc:"Запусти один и тот же код на двух наборах. Сравни вывод и значения переменных.",demoCode:"Код с ошибкой",demoResult:"Результат запуска",demoPractice:"Решить в редакторе",demoActual:"Фактический вывод",demoPrompt:"Выбери один из двух наборов чисел.",demoPass:"На этом наборе код даёт верный ответ. Проверь второй набор."},
  en:{skipContent:"Skip to content",cloudEditionLabel:"Cloud edition",previewQuestion:"Why is the maximum zero when all values are negative?",heroTitle:"Understand<br><span class='grad'>your own code</span>",heroLead:"Write Python, check your solutions, and inspect variables one step at a time. The tutor helps you find the cause of an error.",exploreTrace:"Explore the maximum task",continueTask:"Resume practice",noAnswer:"Choose an answer",navDemo:"Demo",demoTitle:"Why is the maximum zero?",demoDesc:"Run the same code on two input sets. Compare the output and the variable values.",demoCode:"Code with a bug",demoResult:"Run result",demoPractice:"Solve in the editor",demoActual:"Actual output",demoPrompt:"Choose one of the two input sets.",demoPass:"The code works on this set. Try the other one."},
  kk:{skipContent:"Мазмұнға өту",cloudEditionLabel:"Бұлттық нұсқа",previewQuestion:"Барлық сандар теріс болса, максимум неге нөлге тең?",heroTitle:"Өз кодыңды<br><span class='grad'>түсініп үйрен</span>",heroLead:"Python кодын жаз, шешіміңді тексер және айнымалылардың әр қадамда қалай өзгеретінін көр. Тьютор қатенің себебін табуға көмектеседі.",exploreTrace:"Максимум есебін ашу",continueTask:"Тапсырманы жалғастыру",noAnswer:"Жауапты таңда",navDemo:"Демо",demoTitle:"Максимум неге нөлге тең?",demoDesc:"Бір кодты екі дерек жиынымен іске қос. Шығысты және айнымалы мәндерін салыстыр.",demoCode:"Қатесі бар код",demoResult:"Орындау нәтижесі",demoPractice:"Редакторда шешу",demoActual:"Нақты шығыс",demoPrompt:"Екі сан жиынының бірін таңда.",demoPass:"Бұл жиында код дұрыс нәтиже береді. Екінші жиынды тексер."}
};

function taskDisplay(task,index) {
  return translatedTasks[lang]?.[index] || [task[0],task[2]];
}


const demoSource = [
  "values = list(map(int, input().split()))",
  "best = 0",
  "for number in values:",
  "    if number > best:",
  "        best = number",
  "print(best)"
].join("\n");

let demoMessage = "demoPrompt";
let demoHintKey;
function renderDemoMessage() {
  $("#demoStatus").textContent=demoMessage?t(demoMessage):"";
  if (demoHintKey) $("#demoHint").textContent=t(demoHintKey);
}
function setupDemo() {
  $("#demoSource").textContent=demoSource;
  const buttons=[...document.querySelectorAll("[data-demo]")];
  renderDemoMessage();
  for (const button of buttons) button.onclick=async()=>{
    for (const control of buttons) control.disabled=true;
    demoMessage="tryRunning";
    renderDemoMessage();
    $("#demoResult").hidden=true;
    try {
      const input=button.dataset.demo;
      const expected=Math.max(...input.split(" ").map(Number));
      const result=await runPython(demoSource,[[input,null]],true);
      if (result.kind!=="output") {demoMessage="tryUnavailable";renderDemoMessage();return;}
      const actual=result.output.trim();
      $("#demoExpected").textContent=expected;
      $("#demoActual").textContent=actual;
      $("#demoActual").dataset.pass=String(actual===String(expected));
      $("#demoFrames").textContent=result.frames.filter(frame=>frame.line===4).map(frame=>
        frame.variables.filter(([name])=>name==="number"||name==="best")
          .map(([name,value])=>name+" = "+value).join("    ")
      ).join("\n");
      demoHintKey=actual===String(expected)?"demoPass":"mentorMaximum";
      $("#demoResult").hidden=false;
      demoMessage=undefined;
      renderDemoMessage();
    } finally {
      for (const control of buttons) control.disabled=false;
    }
  };
  $("#demoPractice").onclick=()=>{
    if (!ensureLogin()) {
      $("#loginModal").dataset.next="maximum";
      return;
    }
    pick(13);
    go("practice");
  };
}
