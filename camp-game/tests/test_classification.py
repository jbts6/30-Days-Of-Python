"""集合内容判等与运行证明，拒绝伪集合输出。"""
import ast
from copy import deepcopy
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters import CHAPTERS, opened_targets
from camp.progress import initial_save


class ClassificationTests(unittest.TestCase):
    def chapter(self):
        self.assertIn("classification", CHAPTERS)
        return CHAPTERS["classification"]

    def test_membership_order_and_empty(self):
        chapter = self.chapter()
        self.assertTrue(chapter.output_matches("arrival_log", "{'灯', '绳'}", "{'绳', '灯'}"))
        self.assertTrue(chapter.output_matches("arrival_log", "set()", "set()"))
        self.assertTrue(chapter.output_matches("arrival_log", "{2, -1}", "{-1, 2}"))
        self.assertTrue(chapter.output_matches("unique_tags", "{'灯'}\n1\nTrue", "{'灯'}\n1\nTrue"))

    def test_rejects_wrong_types_duplicates_and_executable_output(self):
        chapter = self.chapter()
        for actual in ["['灯']", "('灯',)", "{'灯': 1}", "{'灯', '灯'}", "set(['灯'])", "{x for x in []}", "{True}", "{1.0}", "{None}", "{('灯',)}", "__import__('os').system('echo bad')"]:
            self.assertFalse(chapter.output_matches("arrival_log", actual, "{'灯'}"), actual)
        for actual in ["{}", "[]", "set( )", "set([])", "set()\nextra"]:
            self.assertFalse(chapter.output_matches("arrival_log", actual, "set()"), actual)
        self.assertFalse(chapter.output_matches("arrival_log", "{1, 1}", "{1}"))
        self.assertFalse(chapter.output_matches("arrival_log", "{True}", "{1}"))
        self.assertFalse(chapter.output_matches("arrival_log", None, "set()"))
        self.assertFalse(chapter.output_matches("arrival_log", "x" * 1001, "set()"))

    def test_requires_all_declared_lines_and_exact_boolean_text(self):
        chapter = self.chapter()
        expected = "{'灯'}\n1\nTrue"
        for actual in ["{'灯'}\n1", expected + "\nextra", "{'灯'}\n1\n1", "{'灯'}\n1\ntrue"]:
            self.assertFalse(chapter.output_matches("unique_tags", actual, expected), actual)

    def test_branch_and_public_conditions(self):
        chapter = self.chapter()
        self.assertEqual(chapter.prerequisites["unique_tags"], ("light_pick",))
        save = initial_save(); save["completed"].append("light_pick")
        self.assertIn("unique_tags", opened_targets(save, chapter.lessons))
        from container_solutions import SOLUTIONS
        for target, lesson in chapter.lessons.items():
            self.assertEqual(len(lesson["scenarios"]), 3)
            self.assertFalse(chapter.rule_error(target, SOLUTIONS[target]), target)
            self.assertTrue(chapter.rule_error(target, 'print("固定答案")'), target)
            for scenario in lesson["scenarios"]:
                output = chapter.expected_output(target, scenario["inputs"])
                self.assertTrue(chapter.output_matches(target, output, output), target)

    def test_same_comparator_revalidates_reordered_proof(self):
        chapter = self.chapter()
        from container_solutions import SOLUTIONS
        target = "shared_needs"; state = chapter.initial_state()
        checks = []
        for values in chapter.public_cases(target, state):
            expected = chapter.expected_output(target, values)
            actual = []
            for line in expected.splitlines():
                items = [] if line == "set()" else sorted(ast.literal_eval(line), reverse=True)
                actual.append("{" + ", ".join(repr(x) for x in items) + "}" if items else "set()")
            checks.append({"inputs": values, "expected": expected, "actual": "\n".join(actual), "passed": True})
        proof = {"state_revision": 0, "checks": checks, "output": checks[0]["actual"]}
        chapter.validate_proof(target, SOLUTIONS[target], state, proof)
        bad = deepcopy(proof); bad["checks"][0]["actual"] = "[]\nset()"
        with self.assertRaises(ValueError): chapter.validate_proof(target, SOLUTIONS[target], state, bad)

    def test_operations_and_empty_boundaries(self):
        chapter = self.chapter()
        self.assertEqual(chapter.expected_output("checkout_log", {"stock": ["灯"], "sent": "灯", "optional": "绳"}), "set()")
        values = {"available": [], "required": [], "forbidden": ["燃油"]}
        self.assertEqual(chapter.expected_output("expedition_kit", values), "True\nTrue\nTrue\nset()")


if __name__ == "__main__":
    unittest.main()
