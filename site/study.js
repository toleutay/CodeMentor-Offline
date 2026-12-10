"use strict";

const studyCopy = {
  ru: {
    recordStreak: "Лучшая серия", exportDrafts: "Скачать черновики", noDrafts: "Пока нет черновиков.",
    tryTitle: "Запуск со своим вводом", tryInput: "Ввод · каждая строка для отдельного input()",
    tryRun: "Запустить код", copyExample: "Подставить пример", tryEmpty: "Сначала введи код.",
    tryRunning: "Выполняю Python…", tryNoOutput: "Программа ничего не вывела.",
    tryTimeout: "Превышено время выполнения.", tryUnavailable: "Не удалось запустить Python.",
    tryChanged: "Код или ввод изменился. Запусти проверку снова.",
    quizRetry: "Перечитай пример и попробуй ещё раз.", noHints: "Для этой задачи пока нет подсказок.",
    storageFailed: "Браузер не смог сохранить изменения."
  },
  en: {
    recordStreak: "Best streak", exportDrafts: "Download drafts", noDrafts: "No drafts yet.",
    tryTitle: "Run with custom input", tryInput: "Input · one line per input() call",
    tryRun: "Run code", copyExample: "Use example input", tryEmpty: "Write code first.",
    tryRunning: "Running Python…", tryNoOutput: "The program produced no output.",
    tryTimeout: "Time limit exceeded.", tryUnavailable: "Could not start Python.",
    tryChanged: "Code or input changed. Run it again.",
    quizRetry: "Read the example and try again.", noHints: "This task has no hints yet.",
    storageFailed: "The browser could not save your changes."
  },
  kk: {
    recordStreak: "Ең ұзақ серия", exportDrafts: "Нобайларды жүктеп алу", noDrafts: "Әзірше нобай жоқ.",
    tryTitle: "Өз дерегіңмен іске қосу", tryInput: "Кіріс · әр input() шақыруына бір жол",
    tryRun: "Кодты іске қосу", copyExample: "Мысалды қою", tryEmpty: "Алдымен код жаз.",
    tryRunning: "Python орындалып жатыр…", tryNoOutput: "Бағдарлама ештеңе шығармады.",
    tryTimeout: "Орындау уақыты аяқталды.", tryUnavailable: "Python іске қосылмады.",
    tryChanged: "Код немесе кіріс өзгерді. Қайта іске қос.",
    quizRetry: "Мысалды қайта оқып, тағы көр.", noHints: "Бұл тапсырмаға әзірше нұсқау жоқ.",
    storageFailed: "Браузер өзгерістерді сақтай алмады."
  }
};

const quizAnswers = [1, 2, 0, 1, 2];
const quizContent = {
  ru: [
    ["Что выведет пример при вводе 18?", ["18", "19", "181"]],
    ["Какая ветка сработает при вводе −1?", ["if", "elif", "else"]],
    ["Какой диапазон напечатает числа от 1 до 4?", ["range(1, 5)", "range(1, 4)", "range(4)"]],
    ["Что выведет второй print, если добавить ещё одну четвёрку?", ["1", "2", "4"]],
    ["Что выведет print, если заменить double(3) на double(5)?", ["6", "10", "11"]]
  ],
  en: [
    ["What does the example print for input 18?", ["18", "19", "181"]],
    ["Which branch runs for input −1?", ["if", "elif", "else"]],
    ["Which range prints 1 through 4?", ["range(1, 5)", "range(1, 4)", "range(4)"]],
    ["What does the second print output after adding another 4?", ["1", "2", "4"]],
    ["What is printed if double(3) becomes double(5)?", ["6", "10", "11"]]
  ],
  kk: [
    ["18 енгізгенде мысал не шығарады?", ["18", "19", "181"]],
    ["−1 енгізгенде қай тармақ орындалады?", ["if", "elif", "else"]],
    ["1-ден 4-ке дейінгі сандарды қай диапазон шығарады?", ["range(1, 5)", "range(1, 4)", "range(4)"]],
    ["Тағы бір 4 санын қосқанда екінші print не шығарады?", ["1", "2", "4"]],
    ["double(3) орнына double(5) жазсақ, не шығады?", ["6", "10", "11"]]
  ]
};
