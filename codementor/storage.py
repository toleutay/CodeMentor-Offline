import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent.parent / "data" / "progress.db"

def connect():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DB_PATH)
    connection.execute("""
        CREATE TABLE IF NOT EXISTS attempts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            exercise_id TEXT NOT NULL,
            passed INTEGER NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
    """)
    return connection

def save_attempt(exercise_id: str, passed: bool):
    with connect() as db:
        db.execute("INSERT INTO attempts(exercise_id, passed) VALUES (?, ?)",
                   (exercise_id, int(passed)))

def get_stats():
    with connect() as db:
        total, passed = db.execute(
            "SELECT COUNT(*), COALESCE(SUM(passed), 0) FROM attempts"
        ).fetchone()
    return {"attempts": total, "passed": passed}
