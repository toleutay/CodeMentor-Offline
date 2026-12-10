import ast

class AnalysisResult:
    def __init__(self, valid, message, hints=None, topics=None):
        self.valid = valid
        self.message = message
        self.hints = hints or []
        self.topics = topics or []

def analyze_code(source: str, exercise: dict) -> AnalysisResult:
    if not source.strip():
        return AnalysisResult(False, "Сначала напиши свой вариант решения.", ["Начни с определения входных данных."], ["Основы Python"])
    try:
        tree = ast.parse(source)
    except SyntaxError as exc:
        return AnalysisResult(False, f"Синтаксическая ошибка: {exc.msg} (строка {exc.lineno}).",
                              ["Проверь скобки, двоеточия и отступы."], ["Синтаксис Python"])
    required = set(exercise.get("required_constructs", []))
    found = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.If): found.add("if")
        elif isinstance(node, (ast.For, ast.While)): found.add("loop")
        elif isinstance(node, ast.FunctionDef): found.add("function")
        elif isinstance(node, ast.ListComp): found.add("comprehension")
        elif isinstance(node, ast.Return): found.add("return")
    missing = sorted(required - found)
    hints = []
    if missing:
        hints.append("В условии задания есть требование, связанное с конструкцией: " + ", ".join(missing) + ".")
    if not any(isinstance(n, ast.Call) for n in ast.walk(tree)):
        hints.append("Подумай, нужны ли встроенные функции Python для этой задачи.")
    if not hints:
        hints.append("Структура кода выглядит разумно. Запусти проверки и изучи результат каждого теста.")
    return AnalysisResult(True, "Синтаксис корректен. Это ещё не гарантирует правильный результат.", hints,
                          ["Условия", "Алгоритмическое мышление"])
