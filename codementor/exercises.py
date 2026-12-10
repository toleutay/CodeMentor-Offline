import json
from pathlib import Path

DATA_FILE = Path(__file__).resolve().parent.parent / "data" / "exercises.json"

def load_exercises():
    with DATA_FILE.open("r", encoding="utf-8") as file:
        return json.load(file)
