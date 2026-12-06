"""分支任务、现场试用和持久完成记录。"""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.catalog import LESSONS
from camp.progress import apply_action, apply_run, goal_met, initial_save


def prepare(save, target):
    """走完查看、收集和安装，而非直接填入完成字段。"""
    save = apply_action(save, {"type": "inspect", "target": target})
    if target == "robot":
        save = apply_action(save, {"type": "inspect", "target": "toolbox"})
    for material in LESSONS[target]["materials"]:
        for kind in ("collect", "install"):
            save = apply_action(save, {"type": kind, "target": target, "item": material["id"]})
    return save


def finish(save, target, code, output):
    """提供已执行结果，现场试用仍经过动作规则。"""
    save = prepare(save, target)
    save["drafts"][target] = {"code": code, "revision": 1}
    save = apply_run(save, target, code, output, 0, save["generation"])
    return apply_action(save, {"type": "activate", "target": target})


class BranchTests(unittest.TestCase):
    def test_locked_branch_and_unprepared_activation_are_rejected(self):
        save = initial_save()
        with self.assertRaises(ValueError):
            apply_action(save, {"type": "inspect", "target": "radio"})
        save = finish(save, "robot", 'print("小灯，一起出发吧")', "小灯，一起出发吧\n")
        save = prepare(save, "lamp")
        with self.assertRaises(ValueError):
            apply_action(save, {"type": "activate", "target": "lamp"})

    def test_old_generation_cannot_apply_result(self):
        save = prepare(initial_save(), "robot")
        code = 'print("小灯，一起出发吧")'
        save["drafts"]["robot"] = {"code": code, "revision": 1}
        self.assertEqual(apply_run(save, "robot", code, "小灯，一起出发吧\n", 0, "old-generation"), save)

    def test_both_branch_orders_finish_without_revoking_repairs(self):
        solutions = {
            "robot": ('print("小灯，一起出发吧")', "小灯，一起出发吧\n"),
            "lamp": ("battery_a = 2\nbattery_b = 3\npower = battery_a + battery_b\nprint(power)", "5\n"),
            "radio": ('camp_name = "松果"\nprint("欢迎来到" + camp_name + "营地！")', "欢迎来到松果营地！\n"),
        }
        for order in [("robot", "lamp", "radio"), ("robot", "radio", "lamp")]:
            save = initial_save()
            for target in order:
                save = finish(save, target, *solutions[target])
            self.assertEqual(set(save["completed"]), {"robot", "lamp", "radio"})
            failed = apply_run(save, "lamp", solutions["lamp"][0], "", 1, save["generation"])
            self.assertEqual(failed["completed"], save["completed"])

    def test_radio_requires_custom_name_and_string_concatenation(self):
        code = 'camp_name = "松果"\nprint("欢迎来到" + camp_name + "营地！")'
        self.assertTrue(goal_met("radio", code, "欢迎来到松果营地！\n"))
        self.assertFalse(goal_met("radio", LESSONS["radio"]["seed"], "欢迎来到未命名营地！"))
        self.assertFalse(goal_met("radio", 'print("欢迎来到松果营地！")', "欢迎来到松果营地！"))

    def test_lamp_requires_the_taught_addition_and_correct_output(self):
        code = "battery_a = 2\nbattery_b = 3\npower = battery_a + battery_b\nprint(power)"
        self.assertTrue(goal_met("lamp", code, "5\n"))
        self.assertFalse(goal_met("lamp", "print(5)", "5\n"))
        self.assertFalse(goal_met("lamp", code, "3\n"))
