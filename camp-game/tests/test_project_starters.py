"""57 个多文件练习从空白玩家文件开始，保留环境夹具与历史迁移依据。"""
import json
import unittest

from camp.catalog import LESSONS
from camp.curriculum.builder import load_groups, retired_project_seeds
from camp.progress import initial_save
from camp.save_schema import validate_save


class ProjectStarterTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.groups = load_groups()
        cls.entries = [entry for group in cls.groups for entry in group["lessons"]
                       if "project" in entry]

    def test_all_57_player_authored_project_files_start_empty(self):
        self.assertEqual(len(self.entries), 57)
        for entry in self.entries:
            with self.subTest(lesson=entry["id"]):
                files = entry["project"]["seedFiles"]
                self.assertTrue(files)
                for name, code in files.items():
                    if not name.startswith("fixtures/"):
                        self.assertEqual(code, "", name)

    def test_commands_stdin_names_and_environment_fixtures_are_preserved(self):
        for entry in self.entries:
            project = entry["project"]
            previous = json.loads(retired_project_seeds(self.groups)[entry["id"]][0])
            with self.subTest(lesson=entry["id"]):
                self.assertEqual(set(project["seedFiles"]), set(previous["files"]))
                self.assertEqual(project["commands"], previous["commands"])
                self.assertEqual(project.get("stdin", ""), previous.get("stdin", ""))
                self.assertEqual(
                    {name: code for name, code in project["seedFiles"].items() if name.startswith("fixtures/")},
                    {name: code for name, code in previous["files"].items() if name.startswith("fixtures/")})

    def test_historical_seed_lookup_is_private_exact_and_covers_all_projects(self):
        retired = retired_project_seeds(self.groups)
        self.assertEqual(set(retired), {entry["id"] for entry in self.entries})
        for target, seeds in retired.items():
            with self.subTest(lesson=target):
                self.assertEqual(len(seeds), 1)
                previous = json.loads(seeds[0])
                current = next(entry for entry in self.entries if entry["id"] == target)["project"]
                self.assertEqual(set(previous), {"version", "files", "commands", "stdin"})
                self.assertEqual(previous["version"], 1)
                self.assertEqual(previous["commands"], current["commands"])
                self.assertEqual(previous["stdin"], current.get("stdin", ""))
                self.assertNotEqual(previous["files"], current["seedFiles"])

        file_io = json.loads(retired["file_read_methods"][0])
        self.assertIn("data = json.loads(Path('input.json').read_text(encoding='utf-8'))",
                      file_io["files"]["main.py"])
        self.assertTrue(file_io["files"]["main.py"].strip())
        pages = json.dumps(LESSONS, ensure_ascii=False)
        self.assertNotIn("_retired_project_seed_files", pages)

    def test_all_untouched_project_drafts_migrate_and_edited_drafts_remain(self):
        save = initial_save()
        retired = retired_project_seeds(self.groups)
        edited = self.entries[0]["id"]
        for entry in self.entries:
            save["drafts"][entry["id"]] = {"code": retired[entry["id"]][0], "revision": 0}
        edited_workspace = json.loads(retired[edited][0])
        editable_file = next(name for name in edited_workspace["files"]
                             if not name.startswith("fixtures/"))
        edited_workspace["files"][editable_file] = "我自己的项目代码"
        save["drafts"][edited] = {"code": json.dumps(edited_workspace, ensure_ascii=False), "revision": 2}
        loaded = validate_save(save)
        for entry in self.entries:
            target = entry["id"]
            with self.subTest(lesson=target):
                if target == edited:
                    self.assertEqual(loaded["drafts"][target], save["drafts"][target])
                else:
                    self.assertEqual(loaded["drafts"][target]["code"], LESSONS[target]["seed"])


if __name__ == "__main__":
    unittest.main()
