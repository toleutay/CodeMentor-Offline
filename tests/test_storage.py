import unittest
from codementor import storage

class StorageTests(unittest.TestCase):
    def test_save_and_read_attempt(self):
        storage.save_attempt("unit_test", True)
        stats = storage.get_stats()
        self.assertGreaterEqual(stats["attempts"], 1)
        self.assertGreaterEqual(stats["passed"], 1)

if __name__ == "__main__":
    unittest.main()
