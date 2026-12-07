"""补给站的输入边界、课程反例与旧存档继承。"""
from copy import deepcopy
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters.supply_chapter import SupplyChapter
from camp.chapters.supply_rules import public_cases, expected_output, rule_error
from camp.limits import validate_cases
from camp.progress import initial_save, ensure_open, apply_action
from camp.runner import RunResult
from camp.save_schema import validate_save

SOLUTIONS = {
    "parcel_label": 'print("给" + visitor_name.strip() + "的补给")',
    "stockroom": "print(stock[requested_item])",
    "packing": "stock[requested_item] -= quantity\nprint(stock[requested_item])",
    "handover": "for item in manifest:\n    print(item, manifest[item])",
}


def unlocked():
    """返回前三章完成、第四章未开始的快照。"""
    save = initial_save()
    save["completed"] = ["robot", "lamp", "radio", "water", "irrigation", "shade",
                         "route", "patrol", "gates", "reservoir"]
    return save


class SupplyTests(unittest.TestCase):
    def test_dictionary_inputs_are_shallow_bounded_and_independent(self):
        original = {"饮水": 6, "干粮": 8}
        checked = validate_cases([{"stock": original}, {"stock": original}])
        checked[0]["stock"]["饮水"] -= 2
        self.assertEqual(checked[1]["stock"]["饮水"], 6)
        self.assertEqual(original["饮水"], 6)
        invalid = [{1: 2}, {"x": []}, {"x": {}}, {"x": 1.5},
                   {"x" * 129: 1}, {"x": "y" * 129}, {str(n): n for n in range(17)}]
        for value in invalid:
            with self.subTest(value=value), self.assertRaises(ValueError):
                validate_cases([{"stock": value}])

    def test_unlocks_after_waterway_and_in_order(self):
        with self.assertRaises(ValueError):
            ensure_open(initial_save(), "parcel_label")
        save = unlocked()
        for target in SOLUTIONS:
            ensure_open(save, target)
            remaining = list(SOLUTIONS)[list(SOLUTIONS).index(target) + 1:]
            for locked in remaining:
                with self.assertRaises(ValueError):
                    ensure_open(save, locked)
            save["completed"].append(target)

    def test_public_cases_expose_whitespace_keys_counts_and_order(self):
        state = SupplyChapter().initial_state()
        for target, code in SOLUTIONS.items():
            cases = public_cases(target, state)
            self.assertGreaterEqual(len(cases), 3)
            self.assertFalse(rule_error(target, code))
            outputs = [expected_output(target, values) for values in cases]
            self.assertGreater(len(set(outputs)), 1, target)
        self.assertEqual(expected_output("parcel_label", {"visitor_name": "  阿 岚  "}), "给阿 岚的补给")
        self.assertEqual(expected_output("packing", {"stock": {"饮水": 6}, "requested_item": "饮水", "quantity": 2}), "4")
        self.assertTrue(rule_error("packing", "print(stock[requested_item] - quantity)"))

    def test_changes_expire_proof_preserve_draft_and_reject_invalid_state(self):
        save = unlocked()
        save["ready"]["parcel_label"] = {"placeholder": True}
        before = deepcopy(save)
        state = {key: value for key, value in save["chapters"]["supply"].items() if key != "revision"}
        changed = apply_action(save, {"type": "supply", "target": "parcel_label", **state, "visitor_name": " 小夏 "})
        self.assertNotIn("parcel_label", changed["ready"])
        self.assertEqual(changed["chapters"]["supply"]["revision"], 1)
        self.assertEqual(changed["drafts"], save["drafts"])
        self.assertEqual(save, before)
        for invalid in ({"quantity": True}, {"quantity": 4}, {"manifest": {}},
                        {"stock": {"饮水": 1}}, {"requested_item": "未知"}, {"visitor_name": "  "}):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                apply_action(save, {"type": "supply", "target": "parcel_label", **state, **invalid})

    def test_real_result_checks_reject_fixed_answer_and_forged_proof(self):
        chapter = SupplyChapter()
        state = chapter.initial_state()
        for target, code in SOLUTIONS.items():
            cases = public_cases(target, state)
            checks = [{"inputs": values, "expected": expected_output(target, values),
                       "actual": expected_output(target, values), "passed": True} for values in cases]
            proof = {"state_revision": 0, "checks": checks, "output": checks[0]["actual"]}
            chapter.validate_proof(target, code, state, proof)
            with self.assertRaises(ValueError):
                chapter.validate_proof(target, code, {**state, "revision": 1}, proof)
            proof["checks"][-1]["actual"] = "错误内容"
            with self.assertRaises(ValueError):
                chapter.validate_proof(target, code, state, proof)

        class FixedRunner:
            def run(self, code, cancel, *, cases):
                outputs = tuple(RunResult("succeeded", "6\n", 0) for _ in cases)
                return RunResult("succeeded", "6\n", 0, cases=outputs)

        _, experiment = chapter.run(FixedRunner(), "stockroom", "print(stock[requested_item])", state, None)
        self.assertFalse(experiment["passed"])
        self.assertFalse(chapter.judgement("stockroom", "", "6", experiment)[0])

    def test_v3_without_supply_preserves_existing_progress(self):
        old = unlocked()
        old["chapters"].pop("supply")
        for target in SOLUTIONS:
            old["drafts"].pop(target)
            old["hints"].pop(target)
        old["drafts"]["reservoir"] = {"code": "# 玩家自己的注水程序", "revision": 7}
        old["hints"]["reservoir"] = 2
        before = deepcopy(old)
        current = validate_save(old)
        self.assertEqual(old, before)
        for field in ("generation", "completed", "selected", "inspected", "installed", "inventory"):
            self.assertEqual(current[field], before[field])
        for target in old["drafts"]:
            self.assertEqual(current["drafts"][target], old["drafts"][target])
            self.assertEqual(current["hints"][target], old["hints"][target])
        self.assertEqual(current["chapters"]["supply"], SupplyChapter().initial_state())


if __name__ == "__main__":
    unittest.main()
