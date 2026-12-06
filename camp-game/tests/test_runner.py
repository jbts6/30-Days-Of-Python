"""执行入口的代码大小边界。"""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.limits import validate_source


class SourceLimitTests(unittest.TestCase):
    def test_unicode_source_uses_byte_limit(self):
        with self.assertRaises(ValueError):
            validate_source("中" * 6000)

    def test_regular_source_is_preserved(self):
        self.assertEqual(validate_source("print(2 + 3)"), "print(2 + 3)")


if __name__ == "__main__":
    unittest.main()
