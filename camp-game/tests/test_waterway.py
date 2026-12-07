"""水渠解锁、公开反例和版本失效的定向检查。"""
from copy import deepcopy
from pathlib import Path
import sys
import unittest
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters.waterway_chapter import WaterwayChapter
from camp.chapters.waterway_rules import public_cases, expected_output
from camp.limits import validate_cases
from camp.progress import initial_save, ensure_open, apply_action, apply_run, source_digest
from camp.save_schema import validate_save
from test_gameplay import prepare

SOLUTIONS = {
    "route": "print(checkpoints[start_index])",
    "patrol": "for point in checkpoints:\n    print(point)",
    "gates": "for number in range(1, gate_count + 1):\n    print(number)",
    "reservoir": "water = initial_water\nwhile water < target_water:\n    water += flow\n    print(water)",
}


def unlocked():
    """构造保留真实前置设施关系的第三章入口。"""
    save = initial_save()
    save["completed"] = ["robot", "lamp", "radio", "water", "irrigation", "shade"]
    return save


class WaterwayTests(unittest.TestCase):
    def test_list_inputs_are_bounded_and_copied(self):
        values = [{"checkpoints": ["甲", "乙"]}]
        checked = validate_cases(values)
        checked[0]["checkpoints"].append("丙")
        self.assertEqual(values[0]["checkpoints"], ["甲", "乙"])
        for value in ([[[1]]], [{}], ["x" * 129], list(range(17))):
            with self.subTest(value=value), self.assertRaises(ValueError):
                validate_cases([{"checkpoints": value}])

    def test_unlocks_in_order(self):
        with self.assertRaises(ValueError):
            ensure_open(initial_save(), "route")
        save = unlocked()
        ensure_open(save, "route")
        with self.assertRaises(ValueError):
            ensure_open(save, "patrol")

    def test_route_change_expires_proof_without_changing_draft(self):
        save = unlocked()
        before = deepcopy(save["drafts"])
        save["ready"]["route"] = {"placeholder": True}
        state = {k: v for k, v in save["chapters"]["waterway"].items() if k != "revision"}
        state["checkpoints"] = list(reversed(state["checkpoints"]))
        changed = apply_action(save, {"type": "waterway", "target": "route", **state})
        self.assertNotIn("route", changed["ready"])
        self.assertEqual(changed["chapters"]["waterway"]["revision"], 1)
        self.assertEqual(changed["drafts"], before)

    def test_valid_proof_and_tampered_output(self):
        chapter = WaterwayChapter()
        state = chapter.initial_state()
        for lesson, code in SOLUTIONS.items():
            checks = [{"inputs": values, "expected": expected_output(lesson, values),
                       "actual": expected_output(lesson, values), "passed": True}
                      for values in public_cases(lesson, state)]
            proof = {"state_revision": 0, "checks": checks, "output": checks[0]["actual"]}
            chapter.validate_proof(lesson, code, state, proof)
            proof["checks"][0]["actual"] = "固定答案"
            with self.subTest(lesson=lesson), self.assertRaises(ValueError):
                chapter.validate_proof(lesson, code, state, proof)

    def test_v3_save_missing_new_chapter_is_completed_without_losing_old_data(self):
        old = initial_save()
        old["chapters"].pop("waterway")
        for key in SOLUTIONS:
            old["drafts"].pop(key)
            old["hints"].pop(key)
        new = validate_save(old)
        self.assertIn("waterway", new["chapters"])
        for key in old["drafts"]:
            self.assertEqual(new["drafts"][key], old["drafts"][key])


if __name__ == "__main__":
    unittest.main()
