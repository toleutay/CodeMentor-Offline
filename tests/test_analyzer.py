import unittest
from codementor.analyzer import analyze_code

EXERCISE = {"required_constructs": ["if"]}

class AnalyzerTests(unittest.TestCase):
    def test_empty_code_is_rejected(self):
        self.assertFalse(analyze_code("", EXERCISE).valid)

    def test_syntax_error_is_reported(self):
        result = analyze_code("if True print('x')", EXERCISE)
        self.assertFalse(result.valid)
        self.assertIn("Синтаксическая ошибка", result.message)

    def test_valid_code_is_accepted_for_analysis(self):
        self.assertTrue(analyze_code("if 2 > 1:\n    print(2)", EXERCISE).valid)

if __name__ == "__main__":
    unittest.main()
