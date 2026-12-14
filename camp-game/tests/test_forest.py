"""巡林对象的独立状态和真实回合协议。"""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters.forest_chapter import ForestChapter
from check_lessons import SOLUTIONS


class ForestTests(unittest.TestCase):
    def test_each_lesson_requires_its_object_concept(self):
        chapter = ForestChapter()
        for target in chapter.lessons:
            self.assertFalse(chapter.rule_error(target, SOLUTIONS[target]))
            self.assertTrue(chapter.rule_error(target, 'print("硬写结果")'))

    def test_blueprint_requires_the_printed_name_to_come_from_the_instance(self):
        chapter = ForestChapter()
        scout = "class Scout:\n    def __init__(self, name):\n        self.name = name\n"
        for code in (
            "class Scout:\n    pass\nScout()\nprint(partner_name)",
            scout + "partner = Scout(partner_name)\nprint(partner_name)",
            scout + "partner = Scout(partner_name)\nvalue = partner.name\nvalue = partner_name\nprint(value)",
            scout + "partner = Scout(partner_name)\nvalue = partner.name\nif True:\n    value = partner_name\nprint(value)",
            scout + "class Other:\n    name = partner_name\nScout = lambda name: Other()\nprint(Scout(partner_name).name)",
            scout + "if False:\n    print(Scout(partner_name).name)\nprint(partner_name)",
            scout + "partner = Scout('青禾')\npartner.name = partner_name\nprint(partner.name)",
            scout.replace("self.name = name", "self.name = partner_name") + "print(Scout(partner_name).name)",
            scout + "partner = Scout(partner_name)\nprint(partner.name if False else partner_name)",
        ):
            with self.subTest(code=code):
                self.assertTrue(chapter.rule_error("blueprint", code))

    def test_blueprint_accepts_equivalent_ways_to_read_the_name(self):
        chapter = ForestChapter()
        scout = "class Scout:\n    def __init__(self, name):\n        self.name = name\n"
        for body in (
            "print(Scout(partner_name).name)",
            "buddy = Scout(name=partner_name)\nprint(buddy.name)",
            "buddy = Scout(partner_name)\nlabel = buddy.name\nprint(label)",
            "buddy = Scout(partner_name)\nprint(f'{buddy.name}')",
            "name = partner_name\nbuddy: Scout = Scout(name)\nprint(str(buddy.name))",
        ):
            with self.subTest(body=body):
                self.assertEqual(chapter.rule_error("blueprint", scout + body), "")

    def test_blueprint_rejects_a_previous_shortcut_even_with_three_correct_outputs(self):
        chapter = ForestChapter()
        state = chapter.initial_state()
        checks = [
            {"inputs": values, "expected": values["partner_name"], "actual": values["partner_name"], "passed": True}
            for values in chapter.public_cases("blueprint", state)
        ]
        proof = {"state_revision": state["revision"], "checks": checks, "output": checks[0]["actual"]}
        chapter.validate_proof("blueprint", SOLUTIONS["blueprint"], state, proof)
        with self.assertRaises(ValueError):
            chapter.validate_proof("blueprint", "class Scout:\n    pass\nScout()\nprint(partner_name)", state, proof)

    def test_battle_checks_shield_and_obstacle_each_turn(self):
        chapter = ForestChapter()
        scenarios = chapter.lessons["forest_battle"]["scenarios"]
        for scenario, verdict in zip(scenarios, ["通路打开", "通路打开", "再试一次"], strict=True):
            output = chapter.expected_output("forest_battle", scenario["inputs"])
            lines = output.splitlines()
            self.assertTrue(lines[0].startswith("防御 "))
            self.assertEqual(lines[-1], verdict)
            self.assertEqual(len(lines), 4)
        values = {**chapter.lessons["forest_battle"]["scenarios"][0]["inputs"], "actions": ["攻击", "攻击"]}
        self.assertEqual(chapter.expected_output("forest_battle", values).splitlines()[-1], "再试一次")

    def test_battle_contract_leaves_only_the_method_bodies_to_the_player(self):
        chapter = ForestChapter()
        lesson = chapter.lessons["forest_battle"]
        solution = SOLUTIONS["forest_battle"]
        self.assertNotIn("print(", solution)
        self.assertNotIn("for action", solution)
        self.assertFalse(chapter.rule_error("forest_battle", solution))
        self.assertFalse(chapter.rule_error("forest_battle", solution.replace("god", "guardian")))
        self.assertIn("Bot.__init__", chapter.rule_error("forest_battle", lesson["seed"]))
        for code, message in (
            (solution.replace("def defend(", "def deffence("), "Bot.defend"),
            (solution.replace("def strike(self, god)", "def strike(self)"), "Bot.strike"),
            (solution.replace("class Guardian:", "class Other:"), "Guardian"),
            (solution + '\nprint("通路打开")', "test()"),
            (solution.replace("self.guard += self.guard_gain", 'print("通路打开")'), "test()"),
        ):
            with self.subTest(message=message):
                self.assertIn(message, chapter.rule_error("forest_battle", code))

    def test_battle_runs_the_displayed_validator_for_each_input(self):
        from unittest.mock import Mock
        from camp.runner import RunResult

        chapter = ForestChapter()
        lesson = chapter.lessons["forest_battle"]
        runner = Mock()
        state = {"scenario": 2, "revision": 1}
        cases = chapter.public_cases("forest_battle", state)
        outputs = tuple(RunResult("succeeded", chapter.expected_output("forest_battle", values), 0)
                        for values in cases)
        runner.run.return_value = RunResult("succeeded", outputs[0].stdout, 0, cases=outputs)
        solution = SOLUTIONS["forest_battle"]
        result, experiment = chapter.run(runner, "forest_battle", solution, state, None)
        runner.run.assert_called_once_with(solution, None, cases=cases, validator=lesson["validator"])
        self.assertTrue(experiment["passed"])
        self.assertIn("攻击 -1 0\n再试一次", result.stdout)
        chapter.validate_proof("forest_battle", solution, state, {
            "state_revision": 1, "checks": experiment["checks"], "output": result.stdout,
        })
        runner.reset_mock()
        _, experiment = chapter.run(runner, "forest_battle", 'print("通路打开")', state, None)
        self.assertFalse(experiment["passed"])
        runner.run.assert_not_called()

    def test_each_partner_keeps_own_energy(self):
        chapter = ForestChapter()
        self.assertEqual(chapter.expected_output("buddy_battery", {"lead_name": "搬运者", "lead_energy": 8, "scout_name": "巡检者", "scout_energy": 3}), "搬运者 8\n巡检者 3")


if __name__ == "__main__":
    unittest.main()
