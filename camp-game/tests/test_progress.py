"""验证修复必须经过真实准备动作。"""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.progress import apply_action, initial_save


class ProgressTests(unittest.TestCase):
    def test_robot_cannot_activate_without_preparation(self):
        with self.assertRaises(ValueError):
            apply_action(initial_save(), {"type": "activate", "target": "robot"})

    def test_wrong_material_keeps_the_inventory(self):
        save = initial_save()
        for action in [
            {"type": "inspect", "target": "robot"},
            {"type": "inspect", "target": "toolbox"},
            {"type": "collect", "target": "robot", "item": "robot_battery"},
        ]:
            save = apply_action(save, action)
        with self.assertRaises(ValueError):
            apply_action(save, {"type": "install", "target": "lamp", "item": "robot_battery"})
        self.assertEqual(save["inventory"], ["robot_battery"])
