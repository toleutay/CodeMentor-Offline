"use strict";

const englishHints = [
 ["Split the input at spaces.","Convert each piece of text to an integer.","Add the two values and print the result."],
 ["How can you split one line into three parts?","Convert each part with int().","Add all three values."],
 ["A square is the number multiplied by itself.","Python uses ** for powers.","Convert the input before doing arithmetic."],
 ["input() gives you text.","How can you convert that text to an integer?","type() reports the value's type."],
 ["Check the remainder after division by two.","What is the remainder for an even number?","Match the spelling of the required output."],
 ["Compare the two input values.","Think about what > reports.","Decide what your other branch should print."],
 ["There are three possible signs.","Check positive and negative values.","Which case remains after both checks?"],
 ["Start by checking divisibility by four.","Multiples of one hundred need another check.","Recall how divisibility by four hundred affects the result."],
 ["Start with an accumulator.","Check that your loop includes N.","Add one term per iteration."],
 ["Which starting value leaves a product unchanged?","Check the range from 1 through N.","Multiply the accumulator by one term each time."],
 ["The remainder after division by ten gives the last digit.","Integer division by ten removes that digit.","Stop when there are no digits left."],
 ["Every new term depends on the previous two.","Keep both previous values.","Update the pair in the right order after each term."],
 ["Start the counter at zero.","Test every value in the input.","Increment only when the remainder after division by two is zero."],
 ["What starting value is guaranteed to belong to the list?","Compare each later value with the current best.","Check what happens when every number is negative."],
 ["The mean uses a total and a count.","sum() and len() can give you those values.","Identify the denominator before dividing."],
 ["Choose a collection that drops duplicates.","Convert the list into that collection.","Count the remaining values."],
 ["You can read the input from last to first.","Recall the slice with step −1.","Match the space-separated output."],
 ["Start a function with def.","The caller supplies the name as a parameter.","Use return to send back the formatted greeting."],
 ["The function needs one parameter.","How can you square the parameter?","Return the value to the caller."],
 ["Values below two are outside the prime numbers.","Look for divisors up to the square root.","What should the function return if a divisor is found?"],
 ["Compare the text with its reverse.","The slice step determines direction.","Print the exact word required for each result."],
 ["Choose one case before checking letters.","Keep the allowed vowels together.","Count a letter only if it belongs to that group."],
 ["Consider the numbers from one through N.","A multiple of three leaves zero remainder.","Print only the numbers that pass the test."],
 ["There are five multipliers.","Think about what changes from one iteration to the next.","Put the products in the required order."],
 ["Duplicates should represent one value each.","Put the distinct values in order.","Find the value directly before the largest."],
 ["First separate the input into rows.","Split each row into its numbers.","Accumulate values across all rows."]
];

const kazakhHints = [
 ["Кіріс жолын бос орын бойынша бөл.","Әр бөлікті бүтін санға түрлендір.","Екі мәнді қосып, нәтижені шығар."],
 ["Бір жолды үш бөлікке қалай бөлуге болады?","Әр бөлікті int() арқылы түрлендір.","Үш мәнді қос."],
 ["Квадрат санның өзіне көбейтілуінен шығады.","Дәрежелеу үшін ** операторы қолданылады.","Арифметика алдында кірісті санға түрлендір."],
 ["input() мәтін қайтарады.","Мәтінді бүтін санға қалай түрлендіруге болады?","type() мәннің түрін көрсетеді."],
 ["Екіге бөлгендегі қалдықты тексер.","Жұп сан қандай қалдық береді?","Күтілетін нәтиженің жазылуын сақта."],
 ["Екі кіріс мәнін салыстыр.","Оператор > қандай нәтиже береді?","Екінші тармақ нені шығаратынын анықта."],
 ["Санның үш түрлі таңбасы болуы мүмкін.","Оң және теріс жағдайларды тексер.","Екі тексеруден кейін қай жағдай қалады?"],
 ["Төртке бөлінуден баста.","Жүзге еселі жылды бөлек тексер.","Төрт жүзге бөліну нәтижені қалай өзгертеді?"],
 ["Жинақтауыштың бастапқы мәнін анықта.","Циклге N саны да кіретінін тексер.","Әр қадамда бір мән қос."],
 ["Көбейтіндіні өзгертпейтін бастапқы мән қандай?","1-ден N-ге дейінгі ауқымды тексер.","Әр қадамда жинақтауышты бір мәнге көбейт."],
 ["Онға бөлгендегі қалдық соңғы цифрды береді.","Бүтін бөлу сол цифрды алып тастайды.","Цифр қалмағанша қайтала."],
 ["Келесі сан алдыңғы екі санға байланысты.","Екі алдыңғы мәнді де сақта.","Әр қадамнан кейін жұпты дұрыс ретпен жаңарт."],
 ["Санағышты нөлден баста.","Кірістегі әр мәнді тексер.","Екіге қалдықсыз бөлінсе ғана санағышты арттыр."],
 ["Тізімге міндетті түрде кіретін бастапқы мән қандай?","Әр келесі санды ағымдағы максимуммен салыстыр.","Барлық сандар теріс болған жағдайды тексер."],
 ["Орташа мән үшін қосынды және элемент саны қажет.","Оларды sum() және len() бере алады.","Бөлмес бұрын бөлгішті анықта."],
 ["Қай жинақ қайталанатын мәндерді алып тастайды?","Тізімді сол жинаққа түрлендір.","Қалған мәндерді сана."],
 ["Кірісті соңынан басына қарай оқи аласың.","Қадамы −1 болатын тілімді еске түсір.","Шығыстағы сандарды бос орынмен бөл."],
 ["Функцияны def арқылы баста.","Функция атауды параметр ретінде алады.","Дайындалған жолды return арқылы қайтар."],
 ["Функцияға бір параметр қажет.","Параметрді квадраттау жолын ойла.","Нәтижені шақырушыға қайтар."],
 ["Екіден кіші мәндер жай сан болмайды.","Бөлгіштерді квадрат түбірге дейін тексер.","Бөлгіш табылса, функция не қайтаруы керек?"],
 ["Мәтінді өзінің кері нұсқасымен салыстыр.","Тілім бағытын қадам анықтайды.","Әр жағдайға талап етілген сөзді шығар."],
 ["Әріптерді бір регистрге келтір.","Қажетті дауыстыларды бір жинақта сақта.","Жинаққа кіретін әріпті ғана сана."],
 ["1-ден N-ге дейінгі сандарды қара.","Үшке еселі санның қалдығы нөлге тең.","Шарттан өткен сандарды ғана шығар."],
 ["Бес көбейткіш бар.","Әр итерацияда не өзгеретінін анықта.","Нәтижелерді берілген ретпен шығар."],
 ["Қайталанатын мәнді бір рет қана есепте.","Бірегей мәндерді ретте.","Ең үлкен мәннің алдындағы санды тап."],
 ["Алдымен кірісті қатарларға бөл.","Әр қатарды сандарға бөл.","Барлық қатардағы мәндерді бір жинақтауышқа қос."]
];

const lessonTranslations = {
  en: [
    ["Python basics","Scripts, variables and the interpreter.","Variables and types","input(), print(), int(), str().","input() returns text. int() converts it to an integer. print() displays a result."],
    ["Conditions and logic","Comparison, truth values and branches.","if / elif / else","and, or, not and nested conditions.","Python checks conditions in order. It runs the first matching branch. else runs when the prior conditions are false."],
    ["Loops","Repeat an action and control iteration.","for and range","while, break, continue.","for walks through values. The upper bound of range is excluded."],
    ["Collections","Work with sets of values and sequences.","Lists and tuples","Slices, set, dict and nested structures.","A list keeps values in order. A set keeps one copy of each distinct value."],
    ["Functions and algorithms","Break a program into reusable parts.","Parameters and return","Recursion, complexity and testing.","A function takes arguments and sends a value back with return. Its result can be used in an expression."]
  ],
  kk: [
    ["Python негіздері","Бағдарлама, интерпретатор және айнымалы.","Айнымалылар мен түрлер","input(), print(), int(), str().","input() мәтін қайтарады. int() оны бүтін санға түрлендіреді. print() нәтижені шығарады."],
    ["Шарттар және логика","Салыстыру, логикалық мәндер және тармақтар.","if / elif / else","and, or, not және ішкі шарттар.","Шарттар ретімен тексеріледі. Бірінші сәйкес тармақ орындалады. Алдыңғы шарттар жалған болса, else орындалады."],
    ["Циклдер","Әрекетті қайталау және итерацияны басқару.","for және range","while, break, continue.","for мәндерді біртіндеп қарайды. range ауқымының жоғарғы шегі кірмейді."],
    ["Деректер жинақтары","Тізбектермен және мәндер жинақтарымен жұмыс.","Тізімдер мен кортеждер","Тілімдер, set, dict және ішкі құрылымдар.","Тізім мәндердің ретін сақтайды. Жиын әр бірегей мәннің бір данасын ғана сақтайды."],
    ["Функциялар мен алгоритмдер","Бағдарламаны қайта қолданылатын бөліктерге бөлу.","Параметрлер және return","Рекурсия, күрделілік және тестілеу.","Функция аргументтерді қабылдап, return арқылы мән қайтарады. Нәтижені өрнекте қолдануға болады."]
  ]
};

const feedbackCopy = {
  ru:{
    initialFeedback:"Введи код и нажми «Проверить решение».",checkEmpty:"Напиши решение на Python перед проверкой.",
    checkReference:"Добавь задачу с эталонным выводом в панели управления.",checkRunning:"Выполняю Python и проверяю вывод…",
    checkPass:"Решение принято. Пройдено тестов",checkWrong:"Неверный вывод.",checkMore:"Пример пройден, но дополнительный тест дал другой вывод.",
    checkError:"Ошибка Python",checkInput:"Вход",checkExpected:"Ожидалось",checkActual:"Получено",checkBlank:"пусто",
    lessonStart:"Начать урок",lessonAgain:"Повторить",lessonFinish:"Завершить урок",lessonDone:"Пройден",
    lessonClose:"Закрыть",lessonUnit:"уроков",switchProfile:"Сменить профиль"
  },
  en:{
    initialFeedback:"Write Python code, then check your solution.",checkEmpty:"Write a Python solution before checking.",
    checkReference:"Add a task with an expected output in the admin panel.",checkRunning:"Running Python and checking the output…",
    checkPass:"Solution accepted. Tests passed",checkWrong:"The output differs.",checkMore:"The example passed, but the second test produced a different output.",
    checkError:"Python error",checkInput:"Input",checkExpected:"Expected",checkActual:"Received",checkBlank:"empty",
    lessonStart:"Start lesson",lessonAgain:"Review",lessonFinish:"Complete lesson",lessonDone:"Complete",
    lessonClose:"Close",lessonUnit:"lessons",switchProfile:"Switch profile"
  },
  kk:{
    initialFeedback:"Код жазып, «Шешімді тексеру» батырмасын бас.",checkEmpty:"Тексеру алдында Python кодын жаз.",
    checkReference:"Басқару панелінде күтілетін нәтижесі бар тапсырма қос.",checkRunning:"Python коды орындалып, нәтиже тексерілуде…",
    checkPass:"Шешім қабылданды. Өткен сынақтар",checkWrong:"Шығыс күтілетін нәтижеден өзгеше.",checkMore:"Мысал өтті, бірақ қосымша сынақ басқа нәтиже берді.",
    checkError:"Python қатесі",checkInput:"Кіріс",checkExpected:"Күтілетін нәтиже",checkActual:"Нақты нәтиже",checkBlank:"бос",
    lessonStart:"Сабақты бастау",lessonAgain:"Қайталау",lessonFinish:"Сабақты аяқтау",lessonDone:"Аяқталды",
    lessonClose:"Жабу",lessonUnit:"сабақ",switchProfile:"Профильді ауыстыру"
  }
};

function hintsFor(task,index){
  if(lang==="en")return englishHints[index]||task[6];
  if(lang==="kk")return kazakhHints[index]||task[6];
  return task[6];
}

function lessonDisplay(index) {
  const [title,level,description,focus,terms]=lessons[index];
  const text=lessonTranslations[lang]?.[index];
  return text?[text[0],level,...text.slice(1)]:[title,level,description,focus,terms,lessonContent[index][0]];
}
