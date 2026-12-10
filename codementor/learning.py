def get_hint(exercise: dict, level: int) -> str:
    hints = exercise.get("hints", [])
    if not hints:
        return "Разбей задачу на небольшие шаги и проверь входные данные."
    index = max(0, min(level, len(hints) - 1))
    return hints[index]
