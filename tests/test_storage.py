import sqlite3
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from codementor import storage


class StorageTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.path = Path(directory.name) / "progress.db"
        override = patch.object(storage, "DB_PATH", self.path)
        override.start()
        self.addCleanup(override.stop)

    def test_save_and_read_attempt(self):
        storage.save_attempt("unit_test", True)
        storage.save_attempt("unit_test", False)
        self.assertEqual(storage.get_stats(), {"attempts": 2, "passed": 1})

    def test_drafts_preserve_existing_attempts_and_other_tasks(self):
        with sqlite3.connect(self.path) as db:
            db.execute("CREATE TABLE attempts (id INTEGER PRIMARY KEY, exercise_id TEXT, passed INTEGER, created_at TEXT)")
            db.execute("INSERT INTO attempts VALUES (1, 'one', 1, '2026-12-10')")
        self.assertEqual(storage.load_draft("one"), "")
        storage.save_draft("one", "print('Сәлем')")
        storage.save_draft("two", "print(2)")
        self.assertEqual(storage.load_draft("one"), "print('Сәлем')")
        storage.save_draft("one", "")
        self.assertEqual(storage.load_draft("one"), "")
        self.assertEqual(storage.load_draft("two"), "print(2)")
        self.assertEqual(storage.get_stats(), {"attempts": 1, "passed": 1})
