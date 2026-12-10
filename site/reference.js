"use strict";

const referenceEntries = {
  input: ['input()', 'Читает одну строку.', 'name = input()'],
  split: ['str.split()', 'Разбивает строку на части по пробелам.', '"яблоко груша".split()  # ["яблоко", "груша"]'],
  int: ['int()', 'Преобразует текст в целое число.', 'int("12")  # 12'],
  print: ['print()', 'Выводит значение или текст.', 'print("Готово")'],
  add: ['+', 'Складывает два числа.', 'minutes = 15 + 20'],
  power: ['**', 'Возводит число в степень.', '2 ** 3  # 8'],
  type: ['type()', 'Возвращает тип значения. У типа есть имя __name__.', 'type("кот").__name__  # "str"'],
  mod: ['%', 'Находит остаток от деления.', '17 % 5  # 2'],
  if: ['if / elif / else', 'Выполняет первую ветку с истинным условием.', 'if temperature > 30:\n    print("Жарко")\nelse:\n    print("Не жарко")'],
  compare: ['> / < / ==', 'Сравнивает величины или проверяет равенство.', 'len("кот") == 3  # True'],
  logic: ['and / or', 'Объединяет условия по принципу «и» или «или».', 'has_ticket and has_passport'],
  for: ['for', 'Перебирает элементы последовательности.', 'for color in ["синий", "белый"]:\n    print(color)'],
  range: ['range()', 'Задаёт диапазон. Правая граница не входит.', 'list(range(3, 6))  # [3, 4, 5]'],
  acc: ['+= / *=', 'Прибавляет или умножает и сохраняет новый результат.', 'coins = 10\ncoins += 3  # 13'],
  while: ['while', 'Повторяет тело, пока условие истинно.', 'steps = 3\nwhile steps > 0:\n    steps -= 1'],
  div: ['//', 'Делит нацело с округлением вниз.', '17 // 5  # 3'],
  swap: ['a, b = …', 'Вычисляет правые значения перед присваиванием.', 'left, right = "A", "B"\nleft, right = right, left'],
  list: ['list() / items[0]', 'Создаёт список. Индекс первого элемента — 0.', 'colors = ["белый", "синий"]\ncolors[0]  # "белый"'],
  sum: ['sum()', 'Складывает элементы последовательности.', 'sum([10, 20])  # 30'],
  len: ['len()', 'Считает элементы или символы.', 'len(["чай", "кофе"])  # 2'],
  divide: ['/', 'Выполняет обычное деление, результат — float.', '9 / 2  # 4.5'],
  set: ['set()', 'Оставляет уникальные элементы.', 'set(["кот", "пёс", "кот"])'],
  slice: ['[start:stop:step]', 'Берёт срез. Отрицательный шаг идёт справа налево.', '"abcdef"[::-2]  # "fdb"'],
  join: ['str.join()', 'Собирает строки с выбранным разделителем.', '" / ".join(["январь", "февраль"])'],
  fn: ['def / return', 'Объявляет функцию и возвращает результат вызова.', 'def double(value):\n    return value * 2'],
  bool: ['True / False', 'Обозначает результат логической проверки.', '3 > 9  # False'],
  lower: ['str.lower()', 'Переводит буквы в нижний регистр.', '"PyThOn".lower()  # "python"'],
  membership: ['in', 'Проверяет наличие элемента в последовательности.', '"a" in "cat"  # True'],
  sorted: ['sorted()', 'Возвращает новый отсортированный список.', 'sorted([8, 1, 3])  # [1, 3, 8]'],
  nested: ['Вложенный for', 'Внутренний цикл выполняется для каждого внешнего элемента.', 'for day in ["пн", "вт"]:\n    for hour in [9, 10]:\n        print(day, hour)'],
  separator: ['split(разделитель)', 'Делит строку по явно заданному разделителю.', '"понедельник/вторник".split("/")']
};

const taskReferences = [
  ['input','split','int','add','print'], ['input','split','int','add','print'],
  ['input','int','power','print'], ['input','int','type','print'],
  ['mod','if','compare','print'], ['split','int','compare','if'],
  ['int','compare','if','print'], ['mod','compare','logic','if'],
  ['for','range','acc'], ['for','range','acc'],
  ['while','mod','div','acc'], ['for','range','swap','print'],
  ['split','for','mod','if','acc'], ['list','for','compare','if'],
  ['split','sum','len','divide'], ['split','set','len'],
  ['list','slice','join','print'], ['fn','add'],
  ['fn','power'], ['fn','for','mod','bool'],
  ['slice','compare','if'], ['lower','membership','for','acc'],
  ['range','mod','if','print'], ['range','for','print'],
  ['set','sorted','list'], ['separator','nested','int','acc']
];

function renderReference(index) {
  const reference = document.querySelector('#taskReference');
  const rows = document.querySelector('#referenceRows');
  const entries = (taskReferences[index] || ['input', 'print', 'if']).map(key => referenceEntries[key]);
  rows.replaceChildren(...entries.map(([tool, explanation, example]) => {
    const row = document.createElement('tr');
    for (const [column, value] of [tool, explanation, example].entries()) {
      const cell = document.createElement(column === 0 ? 'th' : 'td');
      if (column === 0) cell.scope = 'row';
      const text = column === 1 ? cell : cell.appendChild(document.createElement('code'));
      text.textContent = value;
      row.append(cell);
    }
    return row;
  }));
  reference.open = false;
}
