"""项目草稿在保存、导入和运行入口采用同一边界。"""
import json
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.project_workspace import decode_project_draft, validate_draft


class ProjectWorkspaceTests(unittest.TestCase):
    def setUp(self):
        self.lesson = {"project": {"seedFiles": {"main.py": ""}}}
        self.workspace = {"version": 1, "files": {"main.py": "print(input())"},
                          "commands": "python main.py", "stdin": "营地\n"}

    def test_preserves_unicode_multifile_source(self):
        self.workspace["files"]["helpers/records.py"] = "名字 = 1"
        code = json.dumps(self.workspace, ensure_ascii=False)
        self.assertEqual(decode_project_draft(code, self.lesson), self.workspace)
        self.assertEqual(validate_draft(self.lesson, code), code)

    def test_rejects_traversal_reserved_and_duplicate_paths(self):
        for path in ("../escape.py", "/tmp/a", "C:/x", "a\\b", "input.json",
                     "./main.py", "a//b", "CON", "main.py "):
            with self.subTest(path=path), self.assertRaises(ValueError):
                self.workspace["files"] = {path: ""}
                decode_project_draft(json.dumps(self.workspace), self.lesson)

    def test_enforces_file_and_total_bytes(self):
        for files in ({"main.py": "中" * 11000},
                      {f"f{i}.py": "x" * 32000 for i in range(4)},
                      {f"f{i}.py": "" for i in range(25)}):
            with self.subTest(files=len(files)), self.assertRaises(ValueError):
                self.workspace["files"] = files
                decode_project_draft(json.dumps(self.workspace), self.lesson)

    def test_rejects_a_file_used_as_another_files_parent(self):
        for files in ({"a": "", "a/b.py": ""}, {"A": "", "a/b.py": ""}):
            with self.subTest(files=files), self.assertRaises(ValueError):
                self.workspace["files"] = files
                decode_project_draft(json.dumps(self.workspace), self.lesson)

    def test_old_source_empty_draft_and_run_rules_are_unchanged(self):
        self.assertEqual(validate_draft({}, ""), "")
        with self.assertRaises(ValueError):
            validate_draft({}, "", allow_empty=False)
        with self.assertRaises(ValueError):
            validate_draft({}, "x" * 16385)


if __name__ == "__main__":
    unittest.main()
