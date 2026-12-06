"""存档重启与事务回滚。"""
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.progress import apply_action
from camp.store import SaveStore


class StoreTests(unittest.TestCase):
    def test_action_survives_store_restart(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "save.sqlite3"
            store = SaveStore(path)
            store.mutate(lambda s: apply_action(s, {"type": "inspect", "target": "robot"}))
            self.assertIn("robot", SaveStore(path).load()["inspected"])

    def test_invalid_state_rolls_back(self):
        with tempfile.TemporaryDirectory() as directory:
            store = SaveStore(Path(directory) / "save.sqlite3")
            previous = store.load()
            with self.assertRaises(ValueError):
                store.mutate(lambda s: {**s, "completed": ["radio"]})
            self.assertEqual(store.load(), previous)
