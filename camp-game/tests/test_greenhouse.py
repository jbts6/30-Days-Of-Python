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
from camp.greenhouse import rule_error
from camp.progress import apply_action, initial_save
from camp.save_schema import validate_save
from camp.service import GameService
from camp.store import SaveStore
from camp.runner import RunResult
from test_gameplay import finish, prepare


def chapter_one():
    """通过原有动作完成第一章，保留旧版存档的 30% 水位。"""
    save = initial_save()
    save["greenhouse"]["water_level"] = 30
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
    save.pop("greenhouse", None)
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
        self.assertEqual(migrated["schema_version"], 2)
        self.assertEqual(migrated["greenhouse"], {"water_level": 50, "temperature": 26, "prediction": None, "revision": 0})
        for key in before:
            if key not in {"schema_version", "drafts", "hints"}:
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
            self.assertEqual(store.load()["schema_version"], 2)
            with closing(sqlite3.connect(path)) as connection:
                self.assertEqual(connection.execute("SELECT snapshot FROM saves").fetchone()[0], encoded)
            result = GameService(store, None).import_save(old)
            self.assertEqual(result["save"]["drafts"]["lamp"]["revision"], 9)
            self.assertEqual(result["save"]["schema_version"], 2)
            self.assertTrue((Path(directory) / result["backup"]).is_file())

    def test_temperature_and_water_bounds_are_strict(self):
        invalid = (("water_level", True), ("water_level", 101), ("temperature", 9),
                   ("temperature", 46), ("prediction", 1), ("revision", -1))
        for field, value in invalid:
            save = initial_save()
            save["greenhouse"][field] = value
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
        self.assertEqual(initial_save()["greenhouse"]["water_level"], 50)
        self.assertEqual(validate_save(chapter_one())["greenhouse"]["water_level"], 30)

    def test_previous_chapter_variables_work_but_sensors_stay_read_only(self):
        self.assertEqual(rule_error("water", "dry = water_level < 50\nprint(dry)"), "")
        self.assertEqual(rule_error("water", "limit = 40 + 10\ndry = water_level < limit\nprint(dry)"), "")
        self.assertIn("不要重新给传感器赋值", rule_error("water", "water_level = 20\nprint(water_level < 50)"))

    def test_future_syntax_names_the_concept_and_chapter(self):
        reason = rule_error("water", "for value in [water_level]:\n    print(value < 50)")
        self.assertIn("for 循环", reason)
        self.assertIn("第三章", reason)


class SensorRunner:
    """返回受控结果并记录传感器前缀，不执行学习代码。"""

    def __init__(self):
        self.sources = []
        self.release = threading.Event()
        self.entered = threading.Event()
        self.release.set()
        self.failure = None

    def run(self, source, cancel, globals=None, cases=None):
        if cases is not None:
            results = tuple(self.run(source, cancel, globals=case) for case in cases)
            first = next((r for r in results if r.status != "succeeded"), results[0])
            return RunResult(first.status, results[0].stdout, first.exit_code, first.message, results)
        self.sources.append({"source": source, "globals": globals or {}})
        self.entered.set()
        if not self.release.wait(5):
            raise RuntimeError("测试没有释放执行器")
        if self.failure:
            return self.failure
        water = globals["water_level"]
        temperature = globals["temperature"]
        code = source
        if 'print(True)' in code:
            output = "True"
        elif 'print("浇水")' in code:
            output = "浇水" if water < 50 else ""
        elif "temperature" in code:
            output = "展开" if temperature > 30 else "收起"
        else:
            output = str(water <= 50 if "<=" in code else water < 50)
        return RunResult("succeeded", output + ("\n" if output else ""), 0)


class GreenhouseRunTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.store = SaveStore(Path(self.directory.name) / "save.sqlite3")
        self.store.mutate(lambda _: apply_action(prepare(chapter_one(), "water"), {"type": "select", "target": "water"}))
        self.runner = SensorRunner()
        self.service = GameService(self.store, self.runner)

    def tearDown(self):
        self.runner.release.set()
        self.service.shutdown()
        self.directory.cleanup()

    def conditions(self, target="water", **changes):
        current = self.store.load()["greenhouse"]
        return self.service.action({"type": "experiment", "target": target,
                                    **{k: current[k] for k in ("water_level", "temperature", "prediction")}, **changes})

    def start(self, target="water", code=None):
        draft = self.store.load()["drafts"][target]
        if code is not None:
            save = self.service.save_draft(target, code, draft["revision"])
            draft = save["drafts"][target]
        return self.service.start_run(target, draft["code"], draft["revision"])

    def run_now(self, target="water", code=None):
        started = self.start(target, code)
        self.service.worker.join(5)
        self.assertFalse(self.service.worker.is_alive())
        return self.service.get_run(started["run_id"])

    def unlock(self, target):
        for current in ("water", "irrigation", "shade"):
            if current == target:
                return
            if current == "water":
                self.conditions(prediction=True)
            self.assertIn(current, self.run_now(current, SOLUTIONS[current])["save"]["ready"])
            self.service.action({"type": "activate", "target": current})
            following = "irrigation" if current == "water" else "shade"
            self.store.mutate(lambda s: prepare(s, following))
            self.service.action({"type": "select", "target": following})

    def test_experiment_action_validates_fields_and_only_changes_revision_when_needed(self):
        initial = self.store.load()["greenhouse"]
        self.assertEqual(self.conditions()["greenhouse"], initial)
        changed = self.conditions(prediction=True)["greenhouse"]
        self.assertEqual(changed["revision"], 1)
        self.assertEqual(self.conditions(prediction=True)["greenhouse"], changed)
        for extra in ({"water_level": True}, {"temperature": 46}, {"prediction": "True"}, {"item": "x"}):
            with self.subTest(extra=extra), self.assertRaises(ValueError):
                self.conditions(**extra)

    def test_water_requires_prediction_and_wrong_prediction_can_retry(self):
        with self.assertRaisesRegex(ValueError, "预测"):
            self.start()
        self.conditions(prediction=False)
        result = self.run_now()
        self.assertFalse(result["experiment"]["prediction_correct"])
        self.assertFalse(result["experiment"]["passed"])
        self.assertNotIn("water", result["save"]["ready"])
        self.assertIn("预测", result["message"])
        self.conditions(prediction=True)
        self.assertTrue(self.run_now()["experiment"]["passed"])

    def test_all_three_rules_use_real_runner_prefixes_and_require_activation(self):
        self.conditions(prediction=True)
        for target in ("water", "irrigation", "shade"):
            if target != "water":
                self.store.mutate(lambda s: prepare(s, target))
                self.service.action({"type": "select", "target": target})
            result = self.run_now(target, SOLUTIONS[target])
            self.assertEqual(result["status"], "succeeded")
            self.assertTrue(result["experiment"]["passed"])
            self.assertEqual(len(result["experiment"]["checks"]), 4)
            self.assertNotIn(target, result["save"]["completed"])
            self.assertIn(target, result["save"]["ready"])
            validate_save(result["save"])
            self.service.action({"type": "activate", "target": target})
        self.assertEqual(self.store.load()["completed"][-3:], ["water", "irrigation", "shade"])
        self.assertEqual(len(self.runner.sources), 12)
        self.assertTrue(all(not item["source"].startswith("water_level = ") for item in self.runner.sources))
        self.assertTrue(all(set(item["globals"]) == {"water_level", "temperature"} for item in self.runner.sources))

    def test_boundary_counterexample_rejects_single_successful_output(self):
        self.conditions(prediction=True)
        result = self.run_now(code="print(water_level <= 50)")
        self.assertEqual(result["stdout"], "True\n")
        counterexample = next(c for c in result["experiment"]["checks"] if c["water_level"] == 50)
        self.assertFalse(counterexample["passed"])
        self.assertEqual(counterexample["expected"], "False")
        self.assertNotIn("water", result["save"]["ready"])
        self.assertIn("50", result["message"])

    def test_fixed_output_and_missing_branch_are_rejected(self):
        self.conditions(prediction=True)
        self.assertFalse(self.run_now(code="print(True)")["experiment"]["passed"])
        self.unlock("irrigation")
        self.assertFalse(self.run_now("irrigation", 'print("浇水")')["experiment"]["passed"])
        self.run_now("irrigation", SOLUTIONS["irrigation"])
        self.service.action({"type": "activate", "target": "irrigation"})
        self.store.mutate(lambda s: prepare(s, "shade"))
        self.service.action({"type": "select", "target": "shade"})
        self.assertFalse(self.run_now("shade", 'if temperature > 30:\n    print("展开")')["experiment"]["passed"])
        missing_else = 'if temperature > 30:\n    print("展开")\nelif temperature <= 30:\n    print("收起")'
        self.assertFalse(self.run_now("shade", missing_else)["experiment"]["passed"])

    def test_reassigning_sensor_explains_read_only_prefix(self):
        self.conditions(prediction=True)
        result = self.run_now(code="water_level = 0\nprint(water_level < 50)")
        self.assertFalse(result["experiment"]["passed"])
        self.assertIn("只修改下面", result["message"])

    def test_conditions_and_drafts_invalidate_finished_proof(self):
        self.conditions(prediction=True)
        self.assertIn("water", self.run_now()["save"]["ready"])
        self.conditions(water_level=20)
        self.assertNotIn("water", self.store.load()["ready"])
        self.assertIn("water", self.run_now()["save"]["ready"])
        self.service.save_draft("water", SOLUTIONS["water"] + "\n", 0)
        self.assertNotIn("water", self.store.load()["ready"])

    def test_ready_proof_cannot_omit_boundary_or_change_actual_output(self):
        self.conditions(prediction=True)
        save = self.run_now()["save"]
        for mutate in (lambda p: p["checks"].pop(), lambda p: p["checks"][0].update(actual="False"), lambda p: p.update(experiment_revision=0)):
            invalid = deepcopy(save)
            mutate(invalid["ready"]["water"])
            with self.subTest(mutate=mutate):
                self.assertNotIn("water", validate_save(invalid)["ready"])

    def test_changed_conditions_during_run_cannot_apply_even_when_changed_back(self):
        self.conditions(prediction=True)
        self.runner.release.clear()
        started = self.start()
        self.assertTrue(self.runner.entered.wait(2))
        self.conditions(water_level=80)
        self.conditions(water_level=30)
        self.runner.release.set()
        self.service.worker.join(5)
        result = self.service.get_run(started["run_id"])
        self.assertTrue(result["stale"])
        self.assertNotIn("water", result["save"]["ready"])

    def test_switch_away_and_back_does_not_apply_running_result(self):
        self.conditions(prediction=True)
        self.runner.release.clear()
        started = self.start()
        self.assertTrue(self.runner.entered.wait(2))
        self.service.action({"type": "select", "target": "robot"})
        self.service.action({"type": "select", "target": "water"})
        self.runner.release.set()
        self.service.worker.join(5)
        result = self.service.get_run(started["run_id"])
        self.assertTrue(result["stale"])
        self.assertNotIn("water", result["save"]["ready"])

    def test_cancelled_run_and_failed_repeat_do_not_enable_activation(self):
        self.conditions(prediction=True)
        self.assertIn("water", self.run_now()["save"]["ready"])
        self.runner.failure = RunResult("failed", "SyntaxError: expected ':'", 1)
        self.assertNotIn("water", self.run_now()["save"]["ready"])
        self.runner.failure = None
        self.runner.release.clear()
        started = self.start()
        self.service.cancel_run(started["run_id"])
        self.runner.release.set()
        self.service.worker.join(5)
        result = self.service.get_run(started["run_id"])
        self.assertEqual(result["status"], "cancelled")
        self.assertNotIn("water", result["save"]["ready"])

    def test_unavailable_repeat_clears_previous_pending_activation(self):
        self.conditions(prediction=True)
        self.assertIn("water", self.run_now()["save"]["ready"])
        self.runner.failure = RunResult("unavailable", message="实验室暂时不可用")
        result = self.run_now()
        self.assertEqual(result["status"], "unavailable")
        self.assertNotIn("water", result["save"]["ready"])

    def test_running_response_uses_snapshot_and_draft_changes_make_result_stale(self):
        self.conditions(prediction=True)
        self.runner.release.clear()
        started = self.start()
        self.assertTrue(self.runner.entered.wait(2))
        running = self.service.get_run(started["run_id"])
        self.assertEqual(running["experiment"]["water_level"], 30)
        self.service.save_draft("water", SOLUTIONS["water"] + "\n", 0)
        self.service.save_draft("water", SOLUTIONS["water"], 1)
        self.runner.release.set()
        self.service.worker.join(5)
        result = self.service.get_run(started["run_id"])
        self.assertTrue(result["stale"])
        self.assertNotIn("water", result["save"]["ready"])

    def test_completed_result_is_rechecked_when_polled_after_world_changes(self):
        for change in ("conditions", "draft", "generation", "selected"):
            with self.subTest(change=change):
                self.conditions(water_level=30, prediction=True)
                self.service.action({"type": "select", "target": "water"})
                started = self.start()
                self.service.worker.join(5)
                self.assertFalse(self.service.worker.is_alive())
                save = self.store.load()
                self.assertIn("water", save["ready"])
                if change == "conditions":
                    self.conditions(water_level=80, prediction=False)
                elif change == "draft":
                    draft = save["drafts"]["water"]
                    self.service.save_draft("water", draft["code"] + "\n", draft["revision"])
                elif change == "generation":
                    self.service.import_save(save)
                else:
                    self.service.action({"type": "select", "target": "robot"})
                before_poll = self.store.load()
                result = self.service.get_run(started["run_id"])
                self.assertTrue(result["stale"])
                self.assertIn("先前版本", result["message"])
                self.assertEqual(result["save"], before_poll)
                self.assertEqual(self.store.load(), before_poll)
                self.service.action({"type": "select", "target": "water"})
                self.assertTrue(self.service.get_run(started["run_id"])["stale"])


if __name__ == "__main__":
    unittest.main()
