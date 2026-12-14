"""课程内容变化时，玩家事实保留、派生状态重新对齐。"""
from copy import deepcopy
from contextlib import closing
from pathlib import Path
import sqlite3
import json
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from camp.catalog import LESSONS
from camp.content import RETIRED_SEEDS
from camp.limits import validate_cases
from camp.progress import initial_save, source_digest
from camp.save_schema import validate_save
from camp.store import SaveStore


class ContentDriftTests(unittest.TestCase):
    def test_independent_practice_replaces_only_untouched_starters(self):
        save = initial_save()
        old = ('from datetime import date\n\nstart = date.fromisoformat(first_seen)\n'
               'end = date.fromisoformat(last_seen)\nprint(0)')
        self.assertEqual(save["drafts"]["date_trail"]["code"], "")
        save["drafts"]["date_trail"]["code"] = old
        save["drafts"]["complex_meter"]["code"] = RETIRED_SEEDS["complex_meter"][0]
        save["drafts"]["logbook"]["code"] = "# 我的思路"
        save["drafts"]["type_desk"] = {"code": "print(value)\nprint(items)", "revision": 2}
        loaded = validate_save(save)
        self.assertEqual(loaded["drafts"]["date_trail"]["code"], "")
        self.assertEqual(loaded["drafts"]["complex_meter"]["code"], "")
        for target in ("logbook", "type_desk"):
            self.assertEqual(loaded["drafts"][target], save["drafts"][target])
        save["drafts"]["date_trail"]["revision"] = 1
        self.assertEqual(validate_save(save)["drafts"]["date_trail"]["code"], old)

    def test_syntax_reference_and_independent_practice(self):
        for target, lesson in LESSONS.items():
            with self.subTest(target=target):
                self.assertTrue(lesson["syntax"])
                for hint in lesson["hints"]:
                    self.assertNotRegex(hint, r"\n|\bprint\(")
                for note in lesson["syntax"]:
                    self.assertTrue(note["text"].strip())
                    self.assertNotRegex(note["code"], r"\n|\bprint\(|^\w+\s*=\s*\w+")
                if lesson.get("project"):
                    project = json.loads(lesson["seed"])
                    self.assertTrue(project["files"])
                    for name, code in project["files"].items():
                        if not name.startswith("fixtures/"):
                            self.assertEqual(code, "", f"{target}/{name}")
                elif target == "forest_battle":
                    self.assertEqual(lesson["scaffold"], "methods")
                    self.assertIn("def test():", lesson["validator"])
                    self.assertNotIn("def test", lesson["seed"])
                    continue
                else:
                    self.assertEqual(lesson["seed"], "")
                self.assertEqual(lesson["scaffold"], "write")

    def test_battle_template_replaces_only_an_untouched_draft(self):
        save = initial_save()
        template = LESSONS["forest_battle"]["seed"]
        self.assertIn("class Bot:", template)
        self.assertIn("class Guardian:", template)
        for old in ("", RETIRED_SEEDS["forest_battle"][0]):
            save["drafts"]["forest_battle"] = {"code": old, "revision": 0}
            self.assertEqual(validate_save(save)["drafts"]["forest_battle"]["code"], template)
        for edited in ("", "class Bot:\n    pass\n", "class Guardian:\n    pass"):
            draft = {"code": edited, "revision": 2}
            save["drafts"]["forest_battle"] = draft
            self.assertEqual(validate_save(save)["drafts"]["forest_battle"], draft)

    def test_only_untouched_starters_are_cleared_on_upgrade(self):
        save = initial_save()
        legacy = {
            "robot": 'print("你好，小灯")',
            "lamp": "battery_a = 2\nbattery_b = 3\npower = battery_a\nprint(power)",
            "measuring": "import math\n\nprint(length / segment)",
        }
        for target, code in legacy.items():
            save["drafts"][target] = {"code": code, "revision": 0}
        edited = 'print("我自己的问候")'
        save["drafts"]["radio"] = {"code": edited, "revision": 2}

        loaded = validate_save(save)

        for target in legacy:
            self.assertEqual(loaded["drafts"][target]["code"], "")
        self.assertEqual(loaded["drafts"]["radio"], {"code": edited, "revision": 2})

    def test_country_records_are_provided_and_isolated_between_runs(self):
        lesson = LESSONS["dataset_topn_functions"]
        cases = [case["inputs"] for case in lesson["scenarios"]]
        checked = validate_cases(cases)
        self.assertEqual(len(checked[0]["countries"]), 12)
        checked[0]["countries"][0]["languages"].clear()
        self.assertTrue(cases[0]["countries"][0]["languages"])
        self.assertTrue(checked[1]["countries"][0]["languages"])
        with self.assertRaises(ValueError):
            validate_cases([{"countries": [{"unknown": []}]}])

    def test_introductory_variable_and_json_import_notes_are_explicit(self):
        assignment = next(note for note in LESSONS["lamp"]["syntax"] if note["code"] == "= · 赋值")
        self.assertIn("不用 var 或 def", assignment["text"])
        assignment_hint = next(hint for hint in LESSONS["record_repair"]["syntax"]
                               if hint["code"] == "= · 保存结果")
        self.assertIn("不用写 var", assignment_hint["text"])
        import_hint = next(hint for hint in LESSONS["record_repair"]["hints"]
                           if "import json" in hint)
        self.assertIn("try", import_hint)

    def test_syntax_examples_show_what_goes_before_the_dot_or_in_parentheses(self):
        examples = {
            "temperature_mean": [
                ("sum(temperatures)", "内置函数"),
                ("len(temperatures)", "内置函数"),
                ("statistics.mean(temperatures)", "import statistics"),
            ],
            "temperature_span": [("max(temperatures)", "内置函数"), ("min(temperatures)", "内置函数")],
            "light_pick": [("sorted(weights)", "内置函数"), ("weights.sort()", "列表方法")],
            "signal_data": [("response.text", "属性"), ("response.json()", "方法")],
        }
        for target, calls in examples.items():
            notes = [note["code"] + " " + note["text"] for note in LESSONS[target]["syntax"]]
            for call, kind in calls:
                with self.subTest(target=target, call=call):
                    self.assertTrue(any(call in note and kind in note for note in notes), call)

    def test_hint_count_is_clamped_when_lesson_has_fewer_hints(self):
        save = initial_save()
        save["hints"]["robot"] = len(LESSONS["robot"]["hints"])
        changed = deepcopy(LESSONS["robot"])
        changed["hints"] = changed["hints"][:1]
        with patch.dict(LESSONS, {"robot": changed}):
            loaded = validate_save(save)
        self.assertEqual(loaded["hints"]["robot"], 1)

    def test_completed_lesson_survives_new_material_requirement(self):
        save = initial_save()
        save["inspected"] = ["robot", "toolbox"]
        save["completed"] = ["robot"]
        lesson = deepcopy(LESSONS["robot"])
        lesson["materials"] = lesson["materials"] + [{
            "id": "robot_badge", "name": "徽章", "detail": "新的纪念物", "slot": "胸前插槽",
        }]
        with patch.dict(LESSONS, {"robot": lesson}):
            loaded = validate_save(save)
        self.assertIn("robot", loaded["completed"])

    def test_ready_proof_is_removed_when_current_goal_no_longer_accepts_it(self):
        save = initial_save()
        code = 'print("一起出发吧，小灯")'
        save["drafts"]["robot"] = {"code": code, "revision": 1}
        save["inspected"] = ["robot", "toolbox"]
        save["installed"] = ["robot:robot_battery"]
        save["ready"] = {
            "robot": {"revision": 1, "code_hash": "0" * 64, "output": "一起出发吧，小灯", "state_revision": 0, "checks": []}
        }
        save["ready"]["robot"]["code_hash"] = source_digest(code)
        changed = deepcopy(LESSONS["robot"])
        changed["goal"] = "必须输出新的格式。"
        with patch("camp.chapters.camp_chapter.judge", return_value=(False, "目标已更新")), patch.dict(LESSONS, {"robot": changed}):
            loaded = validate_save(save)
        self.assertNotIn("robot", loaded["ready"])
        self.assertEqual(loaded["drafts"]["robot"]["code"], code)

    def test_new_lesson_gets_a_seed_draft_and_hint_counter(self):
        save = initial_save()
        lesson = {
            "id": "beacon", "name": "信标", "label": "林间空地", "title": "点亮信标",
            "number": "07", "description": "", "clue": "", "materials": [],
            "seed": 'print("信标")', "goal": "", "syntax": [], "hints": ["先运行"],
            "activate": "按下开关", "done": "", "concept": "", "reference": "",
        }
        with patch.dict(LESSONS, {"beacon": lesson}):
            loaded = validate_save(save)
        self.assertEqual(loaded["drafts"]["beacon"], {"code": lesson["seed"], "revision": 0})
        self.assertEqual(loaded["hints"]["beacon"], 0)

    def test_unedited_retired_seed_is_replaced_but_edited_draft_is_kept(self):
        save = initial_save()
        old_seed = next(iter(RETIRED_SEEDS["radio"]))
        save["drafts"]["radio"] = {"code": old_seed, "revision": 0}
        loaded = validate_save(save)
        self.assertEqual(loaded["drafts"]["radio"]["code"], LESSONS["radio"]["seed"])
        save["drafts"]["radio"] = {"code": old_seed, "revision": 2}
        loaded = validate_save(save)
        self.assertEqual(loaded["drafts"]["radio"]["code"], old_seed)

    def test_startup_backs_up_and_persists_content_reconciliation(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "save.sqlite3"
            SaveStore(path).mutate(lambda save: {**save, "hints": {**save["hints"], "robot": 3}})
            changed = deepcopy(LESSONS["robot"])
            changed["hints"] = changed["hints"][:1]
            with patch.dict(LESSONS, {"robot": changed}):
                updated = SaveStore(path)
                self.assertEqual(updated.load()["hints"]["robot"], 1)
            backups = list(Path(directory).glob("backup-content-*.sqlite3"))
            self.assertEqual(len(backups), 1)
            self.assertEqual(SaveStore(backups[0]).load()["hints"]["robot"], 3)

    def test_load_reconciles_in_memory_without_writing_database(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "save.sqlite3"
            store = SaveStore(path)
            old = store.load()
            old["hints"]["robot"] = 3
            raw = json.dumps(old, ensure_ascii=False, separators=(",", ":"))
            with closing(sqlite3.connect(path)) as connection, connection:
                connection.execute("UPDATE saves SET snapshot = ? WHERE id = 1", (raw,))
            changed = deepcopy(LESSONS["robot"])
            changed["hints"] = changed["hints"][:1]
            with patch.dict(LESSONS, {"robot": changed}):
                self.assertEqual(store.load()["hints"]["robot"], 1)
            with closing(sqlite3.connect(path)) as connection:
                self.assertEqual(connection.execute("SELECT snapshot FROM saves WHERE id = 1").fetchone()[0], raw)


if __name__ == "__main__":
    unittest.main()
