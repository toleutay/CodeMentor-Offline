import sqlite3
from contextlib import closing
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
    connection.execute("""
        CREATE TABLE IF NOT EXISTS drafts (
            exercise_id TEXT PRIMARY KEY,
            source TEXT NOT NULL
        )
    """)
    return connection

def save_attempt(exercise_id: str, passed: bool):
    with closing(connect()) as db, db:
        db.execute("INSERT INTO attempts(exercise_id, passed) VALUES (?, ?)",
                   (exercise_id, int(passed)))

def get_stats():
    with closing(connect()) as db, db:
        total, passed = db.execute(
            "SELECT COUNT(*), COALESCE(SUM(passed), 0) FROM attempts"
        ).fetchone()
    return {"attempts": total, "passed": passed}


def load_draft(exercise_id: str) -> str:
    with closing(connect()) as db:
        row = db.execute("SELECT source FROM drafts WHERE exercise_id = ?", (exercise_id,)).fetchone()
    return row[0] if row else ""


def save_draft(exercise_id: str, source: str) -> None:
    with closing(connect()) as db, db:
        db.execute("""
            INSERT INTO drafts(exercise_id, source) VALUES (?, ?)
            ON CONFLICT(exercise_id) DO UPDATE SET source = excluded.source
        """, (exercise_id, source))
