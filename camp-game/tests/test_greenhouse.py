"""温室迁移、公开条件和运行版本绑定的关键行为。"""
from copy import deepcopy
from contextlib import closing
import json
from pathlib import Path
import sqlite3
import sys
import tempfile
import threading
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.catalog import LESSONS
from camp.chapters.greenhouse_rules import rule_error
from camp.progress import apply_action, initial_save
from camp.save_schema import validate_save
from camp.service import GameService
from camp.store import SaveStore
from camp.runner import RunResult
from test_gameplay import finish, prepare


def chapter_one():
    """通过原有动作完成第一章，保留旧版存档的 30% 水位。"""
    save = initial_save()
    save["chapters"]["greenhouse"]["water_level"] = 30
    solutions = {
        "robot": ('print("一起出发吧，小灯")', "一起出发吧，小灯\n"),
        "lamp": ("battery_a = 2\nbattery_b = 3\nprint(battery_a + battery_b)", "5\n"),
        "radio": ('camp_name = "青苔"\nprint("欢迎来到" + camp_name + "营地！")', "欢迎来到青苔营地！\n"),
    }
    for target, solution in solutions.items():
        save = finish(save, target, *solution)
    return save


def legacy_save():
    """构造保留旧草稿与运行证据的版本一快照。"""
    save = chapter_one()
    save["schema_version"] = 1
    save.pop("chapters", None)
    for proof in save["ready"].values():
        proof.pop("state_revision", None)
        proof.pop("checks", None)
    for key in ("water", "irrigation", "shade"):
        save["drafts"].pop(key, None)
        save["hints"].pop(key, None)
    save["drafts"]["lamp"]["revision"] = 9
    save["ready"]["lamp"]["revision"] = 9
    return save


class GreenhouseMigrationTests(unittest.TestCase):
    def test_version_one_migrates_without_changing_original_fields(self):
        old = legacy_save()
        before = deepcopy(old)
        migrated = validate_save(old)
        self.assertEqual(old, before)
        self.assertEqual(migrated["schema_version"], 3)
        self.assertEqual(migrated["chapters"]["greenhouse"], {"water_level": 50, "temperature": 26, "prediction": None, "revision": 0})
        for key in before:
            if key not in {"schema_version", "drafts", "hints", "ready"}:
                self.assertEqual(migrated[key], before[key])
        for target in before["drafts"]:
            self.assertEqual(migrated["drafts"][target], before["drafts"][target])
            self.assertEqual(migrated["hints"][target], before["hints"][target])
        self.assertEqual(set(migrated["drafts"]), set(LESSONS))

    def test_version_one_is_strictly_validated_before_migration(self):
        changes = (
            lambda s: s.update(greenhouse={}),
            lambda s: s["hints"].update(water=0),
            lambda s: s.update(completed=["radio"]),
        )
        for mutate in changes:
            old = legacy_save()
            mutate(old)
            with self.subTest(mutate=mutate):
                if mutate is changes[1]:
                    self.assertEqual(validate_save(old)["hints"]["water"], 0)
                else:
                    with self.assertRaises(ValueError):
                        validate_save(old)

    def test_load_migrates_in_memory_and_import_uses_original_transaction(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "save.sqlite3"
            store = SaveStore(path)
            old = legacy_save()
            encoded = json.dumps(old, ensure_ascii=False)
            with closing(sqlite3.connect(path)) as connection, connection:
                connection.execute("UPDATE saves SET snapshot = ? WHERE id = 1", (encoded,))
            self.assertEqual(store.load()["schema_version"], 3)
            with closing(sqlite3.connect(path)) as connection:
                self.assertEqual(connection.execute("SELECT snapshot FROM saves").fetchone()[0], encoded)
            result = GameService(store, None).import_save(old)
            self.assertEqual(result["save"]["drafts"]["lamp"]["revision"], 9)
            self.assertEqual(result["save"]["schema_version"], 3)
            self.assertTrue((Path(directory) / result["backup"]).is_file())

    def test_temperature_and_water_bounds_are_strict(self):
        invalid = (("water_level", True), ("water_level", 101), ("temperature", 9),
                   ("temperature", 46), ("prediction", 1), ("revision", -1))
        for field, value in invalid:
            save = initial_save()
            save["chapters"]["greenhouse"][field] = value
            with self.subTest(field=field, value=value), self.assertRaises(ValueError):
                validate_save(save)

    def test_greenhouse_unlocks_in_order_and_has_one_sensor(self):
        with self.assertRaises(ValueError):
            prepare(initial_save(), "water")
        save = chapter_one()
        water = prepare(save, "water")
        self.assertIn("water:greenhouse_sensor", water["installed"])
        self.assertEqual(LESSONS["irrigation"]["materials"], [])
        self.assertEqual(LESSONS["shade"]["materials"], [])
        for target in ("irrigation", "shade"):
            with self.assertRaises(ValueError):
                prepare(save, target)
        invalid = deepcopy(water)
        invalid["inspected"].append("shade")
        with self.assertRaises(ValueError):
            validate_save(invalid)


SOLUTIONS = {
    "water": "print(water_level < 50)",
    "irrigation": 'if water_level < 50:\n    print("浇水")',
    "shade": 'if temperature > 30:\n    print("展开")\nelse:\n    print("收起")',
}


class GreenhouseSyntaxTests(unittest.TestCase):
    def test_new_game_starts_at_boundary_but_old_readings_are_preserved(self):
        self.assertEqual(initial_save()["chapters"]["greenhouse"]["water_level"], 50)
        self.assertEqual(validate_save(chapter_one())["chapters"]["greenhouse"]["water_level"], 30)

    def test_previous_chapter_variables_work_but_sensors_stay_read_only(self):
        self.assertEqual(rule_error("water", "dry = water_level < 50\nprint(dry)"), "")
        self.assertEqual(rule_error("water", "limit = 40 + 10\ndry = water_level < limit\nprint(dry)"), "")
        self.assertIn("不要重新给传感器赋值", rule_error("water", "water_level = 20\nprint(water_level < 50)"))

    def test_future_syntax_names_the_concept_and_chapter(self):
        reason = rule_error("water", "for value in [water_level]:\n    print(value < 50)")
        self.assertIn("for 循环", reason)
        self.assertIn("第三章", reason)
