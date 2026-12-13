"""分支任务、现场试用和持久完成记录。"""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.catalog import LESSONS
from camp.progress import apply_action, apply_run, initial_save
from camp.progress import judge
from camp.save_schema import reconcile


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
    def test_first_handwritten_greeting_can_match_the_example(self):
        passed, message = judge("robot", 'print("你好，小灯")', "你好，小灯")
        self.assertTrue(passed, message)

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
        self.assertTrue(judge("radio", code, "欢迎来到松果营地！\n")[0])
        self.assertFalse(judge("radio", 'camp_name = "未命名营地"\nprint("欢迎来到" + camp_name)', "欢迎来到未命名营地")[0])
        self.assertFalse(judge("radio", 'print("欢迎来到松果营地！")', "欢迎来到松果营地！")[0])

    def test_radio_records_the_last_passed_name_and_actual_welcome(self):
        save = finish(initial_save(), "robot", 'print("小灯，一起出发吧")', "小灯，一起出发吧\n")
        save = prepare(save, "radio")
        code = 'camp_name = "松果"\nprint("进" + camp_name + "歇歇脚！")'
        output = "进松果歇歇脚！"
        sign = {"name": "松果", "welcome": output}
        save["drafts"]["radio"] = {"code": code, "revision": 1}
        save = apply_run(save, "radio", code, output + "\n", 0, save["generation"])
        self.assertNotIn("radio", save["completed"])
        self.assertEqual(save["chapters"]["camp"]["sign"], sign)
        del save["chapters"]["camp"]["sign"]
        save, _ = reconcile(save)
        self.assertEqual(save["chapters"]["camp"]["sign"], sign)
        failed = apply_run(save, "radio", code, "", 1, save["generation"])
        self.assertNotIn("radio", failed["ready"])
        self.assertEqual(failed["chapters"]["camp"]["sign"], sign)

    def test_lamp_requires_the_taught_addition_and_correct_output(self):
        code = "battery_a = 2\nbattery_b = 3\npower = battery_a + battery_b\nprint(power)"
        self.assertTrue(judge("lamp", code, "5\n")[0])
        self.assertFalse(judge("lamp", "print(5)", "5\n")[0])
        self.assertFalse(judge("lamp", code, "3\n")[0])

    def test_equivalent_programs_preserve_the_learning_goal(self):
        cases = [
            ("lamp", "left = 2\nright = 3\nprint(left + right)", "5"),
            ("lamp", "left = 1 + 1\nright = 4 - 1\nprint(right + left)", "5"),
            ("radio", 'camp_name = "微光"\nprint("欢迎大家来到" + camp_name + "营地！")', "欢迎大家来到微光营地！"),
            ("radio", 'camp_name = "微光营地"\nprint("欢迎来到" + camp_name + "！")', "欢迎来到微光营地！"),
        ]
        for lesson, code, output in cases:
            with self.subTest(lesson=lesson, code=code):
                self.assertEqual(judge(lesson, code, output), (True, ""))

    def test_unmet_goals_explain_the_first_actionable_reason(self):
        variable_reason = "电量算对了！这次请用两个变量分别记下两块电池，再把变量相加。"
        cases = [
            ("robot", 'print()', "", "用 print 显示一句你想对小灯说的话，写 2–160 个字，先放在同一行里。"),
            ("lamp", "left = 2", "", "设备没有收到读数。用 print 把总电量显示出来。"),
            ("lamp", "print(2)", "2", "检测到 2 格，目标是 5 格，还差 3 格。"),
            ("lamp", "print(7)", "7", "检测到 7 格，目标是 5 格，多了 2 格。"),
            ("lamp", "print(5)", "5", variable_reason),
            ("lamp", "print(2 + 3)", "5", variable_reason),
            ("lamp", "left = 1\nright = 4\nprint(left + right)", "5", "变量的值要和电池标签一致：一块 2 格，一块 3 格。"),
            ("radio", 'camp_name = "未命名营地"\nprint("欢迎" + camp_name)', "欢迎未命名营地", "先把‘未命名营地’改成你取的名字。"),
            ("radio", 'camp_name = "微光"\nprint("欢迎来到")', "欢迎来到", "广播里没有听到营地的名字。用 + 把 camp_name 接进欢迎词。"),
            ("radio", 'camp_name = "微光"\nprint(f"欢迎来到{camp_name}！")', "欢迎来到微光！", "f 字符串也能做到。这一关先练习用 + 把文字接起来。"),
        ]
        for lesson, code, output, reason in cases:
            with self.subTest(lesson=lesson, code=code):
                self.assertEqual(judge(lesson, code, output), (False, reason))

    def test_radio_uses_last_assignment_and_requires_joining_the_name(self):
        self.assertFalse(judge("radio", 'camp_name = "微光"\ncamp_name = "未命名营地"\nprint("欢迎" + camp_name)', "欢迎未命名营地")[0])
        self.assertFalse(judge("radio", 'camp_name = "微光"\nlabel = "欢" + "迎"\nprint(label, camp_name)', "欢迎 微光")[0])
