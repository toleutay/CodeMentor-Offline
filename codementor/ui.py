import tkinter as tk
from concurrent.futures import ThreadPoolExecutor
from sqlite3 import Error as DatabaseError
from tkinter import ttk, messagebox
from .exercises import load_exercises
from .analyzer import analyze_code
from .runner import run_code
from .storage import get_stats, load_draft, save_attempt, save_draft
from .learning import get_hint

class CodeMentorApp:
    def __init__(self, root):
        self.root = root
        self.root.title("CodeMentor Offline — Python Tutor")
        self.root.geometry("1050x720")
        self.exercises = load_exercises()
        self.current = self.exercises[0]
        self.hint_level = 0
        self.executor = ThreadPoolExecutor(max_workers=1)
        self.saved_source = ""
        self._build()
        self.task_list.selection_set(0)
        self.root.protocol("WM_DELETE_WINDOW", self._close)
        self.root.bind("<Control-Return>", lambda _event: self._test())
        self.root.after(1000, self._autosave)
        self._show_exercise()

    def _build(self):
        outer = ttk.Frame(self.root, padding=12)
        outer.pack(fill="both", expand=True)
        ttk.Label(outer, text="CodeMentor Offline", font=("Segoe UI", 20, "bold")).pack(anchor="w")
        ttk.Label(outer, text="Автономный тьютор: анализируй, пробуй, исправляй — готовое решение не выдаётся.",
                  wraplength=950).pack(anchor="w", pady=(0, 12))
        body = ttk.Panedwindow(outer, orient="horizontal")
        body.pack(fill="both", expand=True)
        left = ttk.Frame(body, padding=6)
        right = ttk.Frame(body, padding=6)
        body.add(left, weight=1); body.add(right, weight=3)
        ttk.Label(left, text="Задания", font=("Segoe UI", 12, "bold")).pack(anchor="w")
        self.task_list = tk.Listbox(left, height=15, exportselection=False)
        self.task_list.pack(fill="x", pady=6)
        for item in self.exercises:
            self.task_list.insert("end", item["title"])
        self.task_list.bind("<<ListboxSelect>>", self._select_exercise)
        self.task_text = tk.Text(left, height=12, wrap="word", state="disabled")
        self.task_text.pack(fill="both", expand=True)
        ttk.Label(right, text="Твой код", font=("Segoe UI", 12, "bold")).pack(anchor="w")
        self.editor = tk.Text(right, height=20, wrap="none", font=("Consolas", 11), undo=True)
        self.editor.pack(fill="both", expand=True, pady=6)
        actions = ttk.Frame(right); actions.pack(fill="x")
        ttk.Button(actions, text="Анализировать", command=self._analyze).pack(side="left", padx=(0, 6))
        self.test_button = ttk.Button(actions, text="Запустить тесты", command=self._test)
        self.test_button.pack(side="left", padx=6)
        ttk.Button(actions, text="Подсказка", command=self._hint).pack(side="left", padx=6)
        ttk.Button(actions, text="Статистика", command=self._stats).pack(side="right")
        ttk.Label(right, text="Обратная связь").pack(anchor="w", pady=(10, 2))
        self.output = tk.Text(right, height=8, wrap="word", state="disabled")
        self.output.pack(fill="x")

    def _show_exercise(self):
        self.task_text.configure(state="normal")
        self.task_text.delete("1.0", "end")
        self.task_text.insert("1.0", self.current["description"] + "\n\nПример:\n" + self.current["example"])
        self.task_text.configure(state="disabled")
        self.saved_source = load_draft(self.current["id"])
        self.editor.delete("1.0", "end")
        self.editor.insert("1.0", self.saved_source)
        self.editor.edit_reset()
        self.hint_level = 0
        self._write_output("")

    def _select_exercise(self, _event=None):
        selection = self.task_list.curselection()
        if selection and self.exercises[selection[0]] is not self.current:
            if not self._save_current():
                self.task_list.selection_clear(0, "end")
                self.task_list.selection_set(self.exercises.index(self.current))
                return
            self.current = self.exercises[selection[0]]
            self._show_exercise()

    def _write_output(self, text):
        self.output.configure(state="normal")
        self.output.delete("1.0", "end")
        self.output.insert("1.0", text)
        self.output.configure(state="disabled")

    def _source(self):
        return self.editor.get("1.0", "end-1c")

    def _save_current(self):
        source = self._source()
        if source == self.saved_source:
            return True
        try:
            save_draft(self.current["id"], source)
        except (DatabaseError, OSError):
            self._write_output("Не удалось сохранить черновик. Проверь доступ к папке data.")
            return False
        self.saved_source = source
        return True

    def _autosave(self):
        self._save_current()
        self.root.after(1000, self._autosave)

    def _close(self):
        if self._save_current():
            self.executor.shutdown(wait=False)
            self.root.destroy()

    def _analyze(self):
        result = analyze_code(self._source(), self.current)
        self._write_output(result.message + "\n\n" + "\n".join("• " + h for h in result.hints))

    def _hint(self):
        text = get_hint(self.current, self.hint_level)
        self.hint_level = min(self.hint_level + 1, len(self.current.get("hints", [])) - 1)
        self._write_output("Подсказка:\n" + text)

    def _test(self):
        if self.test_button.instate(["disabled"]):
            return
        source = self._source()
        exercise = self.current
        analysis = analyze_code(source, exercise)
        if not analysis.valid:
            self._write_output(analysis.message)
            return
        self.test_button.state(["disabled"])
        self._write_output("Выполняю проверку…")
        future = self.executor.submit(run_code, source, exercise.get("input_data", ""))
        self.root.after(50, self._collect_result, future, exercise, source)

    def _collect_result(self, future, exercise, source):
        if not future.done():
            self.root.after(50, self._collect_result, future, exercise, source)
            return
        self.test_button.state(["!disabled"])
        try:
            result = future.result()
        except (OSError, UnicodeError) as error:
            if self.current is exercise:
                self._write_output(f"Не удалось запустить проверку: {error}")
            return
        if result["timed_out"]:
            passed = False
            report = result["stderr"]
        elif result["returncode"] != 0:
            passed = False
            report = result["stderr"] or "Программа завершилась с ошибкой."
        else:
            actual = result["stdout"].strip()
            expected = exercise["expected_output"].strip()
            passed = actual == expected
            report = f"Ожидалось:\n{expected}\n\nПолучено:\n{actual}"
        try:
            save_attempt(exercise["id"], passed)
        except (DatabaseError, OSError):
            report += "\n\nНе удалось сохранить статистику."
        if self.current is exercise and self._source() == source:
            self._write_output(("Тест пройден." if passed else "Проверка не пройдена.") + "\n\n" + report)

    def _stats(self):
        stats = get_stats()
        messagebox.showinfo("Прогресс", f"Всего попыток: {stats['attempts']}\nУспешных проверок: {stats['passed']}")

def run_app():
    root = tk.Tk()
    CodeMentorApp(root)
    root.mainloop()
