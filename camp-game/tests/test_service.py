"""运行结果与草稿、选中设施及取消之间的竞态边界。"""
from pathlib import Path
import sys
import tempfile
import threading
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.progress import apply_action
from camp.errors import ConflictError
from camp.runner import RunResult
from camp.service import GameService
from camp.store import SaveStore
from test_gameplay import prepare


class ControlledRunner:
    def __init__(self):
        self.release = threading.Event()
        self.release.set()
        self.result = RunResult("succeeded", "小灯，一起出发吧\n", 0)

    def run(self, code, cancel_event):
        if not self.release.wait(5):
            raise RuntimeError("测试没有释放执行器")
        return self.result


class ServiceTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.store = SaveStore(Path(self.directory.name) / "save.sqlite3")
        self.store.mutate(lambda save: prepare(save, "robot"))
        self.runner = ControlledRunner()
        self.service = GameService(self.store, self.runner)
        self.code = 'print("小灯，一起出发吧")'
        self.service.save_draft("robot", self.code, 0)

    def tearDown(self):
        self.runner.release.set()
        self.service.shutdown()
        self.directory.cleanup()

    def run_now(self, revision=1):
        result = self.service.start_run("robot", self.code, revision)
        self.service.worker.join(5)
        self.assertFalse(self.service.worker.is_alive())
        return self.service.get_run(result["run_id"])

    def test_failed_repeat_clears_pending_activation(self):
        self.assertIn("robot", self.run_now()["save"]["ready"])
        self.runner.result = RunResult("failed", "NameError", 1)
        self.assertNotIn("robot", self.run_now()["save"]["ready"])

    def test_late_result_with_new_revision_is_stale_even_if_code_is_same(self):
        self.runner.release.clear()
        started = self.service.start_run("robot", self.code, 1)
        self.service.save_draft("robot", 'print("临时修改")', 1)
        self.service.save_draft("robot", self.code, 2)
        self.runner.release.set()
        self.service.worker.join(5)
        self.assertFalse(self.service.worker.is_alive())
        result = self.service.get_run(started["run_id"])
        self.assertTrue(result["stale"])
        self.assertNotIn("robot", result["save"]["ready"])

    def test_cancelled_result_never_enables_activation(self):
        self.runner.release.clear()
        started = self.service.start_run("robot", self.code, 1)
        self.service.cancel_run(started["run_id"])
        self.runner.release.set()
        self.service.worker.join(5)
        self.assertFalse(self.service.worker.is_alive())
        result = self.service.get_run(started["run_id"])
        self.assertEqual(result["status"], "cancelled")
        self.assertNotIn("robot", result["save"]["ready"])

    def test_import_is_rejected_while_code_is_running(self):
        self.runner.release.clear()
        self.service.start_run("robot", self.code, 1)
        previous = self.store.load()
        with self.assertRaises(ConflictError):
            self.service.import_save(previous)
        self.assertEqual(self.store.load(), previous)

    def test_second_run_cannot_start_until_first_finishes(self):
        self.runner.release.clear()
        self.service.start_run("robot", self.code, 1)
        with self.assertRaises(ConflictError):
            self.service.start_run("robot", self.code, 1)

    def test_changing_facility_makes_previous_result_stale(self):
        from test_gameplay import finish
        self.store.mutate(lambda s: finish(s, "robot", self.code, "小灯，一起出发吧\n"))
        self.runner.release.clear()
        started = self.service.start_run("robot", self.code, 1)
        self.service.action({"type": "select", "target": "lamp"})
        self.runner.release.set()
        self.service.worker.join(5)
        self.assertFalse(self.service.worker.is_alive())
        result = self.service.get_run(started["run_id"])
        self.assertTrue(result["stale"])
        self.assertEqual(result["save"]["selected"], "lamp")
