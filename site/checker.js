"use strict";

const defaultTests = [
  ["-8 2", "-6"], ["0 -1 5", "4"], ["-4", "16"], ["-12", "int"],
  ["0", "Чётное"], ["-5 -5", "-5"], ["0", "Ноль"], ["1900", "Нет"],
  ["1", "1"], ["0", "1"], ["9002", "11"], ["1", "0"],
  ["-2 0 3", "2"], ["-3 -1 -5", "-1"], ["2 3", "2.5"], ["8 8 8", "1"],
  ["9", "9"], ["Асан", "Привет, Асан!"], ["-3", "9"], ["1", "False"],
  ["python", "Нет"], ["SKY", "0"], ["2", ""], ["-2", "-2 -4 -6 -8 -10"],
  ["2 5 5", "2"], ["-1 0 / 2 -3", "-2"]
];
const functionCalls = {
  17: "\nprint(greet(input()))",
  18: "\nprint(square(int(input())))",
  19: "\nprint(is_prime(int(input())))"
};

function pythonWorker() {
  for (const name of ["jseval", "jsmillis", "execfile", "open", "file"]) {
    delete Sk.builtins[name];

  }
  for (const name of ["fetch", "XMLHttpRequest", "WebSocket", "EventSource", "importScripts", "Worker", "BroadcastChannel", "indexedDB", "caches"]) {
    Object.defineProperty(self, name, {value: undefined});
  }
  self.onmessage = async ({data: {source, tests}}) => {
    for (const [index, [input, expected]] of tests.entries()) {
      let output = "";
      const lines = input === "" ? [] : input.split("\n");
      let cursor = 0;
      Sk.configure({
        __future__: Sk.python3,
        execLimit: 1200,
        read(path) {
          const name = path.split("/").pop();
          const library = Sk.builtinFiles.files;
          if (["math.js", "sys.js"].includes(name) && Object.hasOwn(library, path)) return library[path];
          throw new Error("Доступны только модули math и sys.");
        },
        inputfunTakesPrompt: true,
        inputfun() {
          if (cursor >= lines.length) throw new Sk.builtin.EOFError("Нет следующей строки ввода");
          return lines[cursor++];
        },
        output(text) {
          output += text;
          if (output.length > 12000) throw new Error("Слишком большой вывод.");
        }
      });
      try {
        await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody("<solution>", false, source, true));
      } catch (error) {
        self.postMessage({kind: /TimeLimitError/.test(String(error)) ? "timeout" : "error", index, message: String(error).slice(0, 600)});
        return;
      }
      if (expected === null) {
        self.postMessage({kind: "output", output});
        return;
      }
      const normalize = value => value.trim().normalize("NFC").replace(/\s+/g, " ");
      const actual = normalize(output);
      const wanted = normalize(expected);
      const equivalent = actual === wanted ||
        (wanted === "int" && actual === "<class 'int'>") ||
        (/^-?\d+\.\d+$/.test(wanted) && /^-?\d+(?:\.\d+)?$/.test(actual) && Number(actual) === Number(wanted));
      if (!equivalent) {
        self.postMessage({kind: "wrong", index, input, expected, output: output.trim().slice(0, 400)});
        return;
      }
    }
    self.postMessage({kind: "passed", count: tests.length});
  };
}

function checkPython(source, index, task) {
  const tests = [[task[3], task[4]]];
  if (index < defaultTests.length) tests.push(defaultTests[index]);
  return runPython(source + (functionCalls[index] || ""), tests);
}

function runPython(source, tests) {
  return new Promise(resolve => {
    let url, worker, timer;
    function finish(result) {
      clearTimeout(timer);
      if (worker) worker.terminate();
      if (url) URL.revokeObjectURL(url);
      resolve(result);
    }

    try {
      url = URL.createObjectURL(new Blob([
        window.codeMentorRuntime, ";\n(", pythonWorker.toString(), ")();"
      ], {type: "text/javascript"}));
      worker = new Worker(url);
      worker.onmessage = event => finish(event.data);
      worker.onerror = () => finish({kind: "unavailable"});
      timer = setTimeout(() => finish({kind: "timeout"}), 4500);
      worker.postMessage({source, tests});
    } catch {
      finish({kind: "unavailable"});
    }
  });
}

const lessonContent = [
  ["input() возвращает строку. int() преобразует её в целое число. print() выводит результат.", "age = int(input())\nprint(age + 1)", "Что напечатает программа при вводе 18?"],
  ["Условия проверяются сверху вниз. Выполняется первая подходящая ветка. else используется, если остальные условия ложны.", "n = int(input())\nif n > 0:\n    print('плюс')\nelif n == 0:\n    print('ноль')\nelse:\n    print('минус')", "Какая ветка сработает при вводе -1?"],
  ["Цикл for перебирает значения. Верхняя граница range не входит в диапазон.", "for n in range(1, 4):\n    print(n)", "Как изменить диапазон, чтобы программа напечатала и 4?"],
  ["Список хранит элементы по порядку. Множество оставляет только уникальные значения.", "values = [4, 2, 4]\nprint(values[0])\nprint(len(set(values)))", "Что выведется, если добавить ещё одну четвёрку?"],
  ["Функция получает аргументы и возвращает значение через return. Возвращаемое значение можно использовать в другом выражении.", "def double(n):\n    return n * 2\n\nprint(double(3) + 1)", "Какой результат получится, если передать 5?"]
];
