"""项目草稿的保存、导入及取消/编辑竞态证据。"""
from copy import deepcopy
import json
from pathlib import Path
import sys
import tempfile
import threading
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.catalog import LESSONS
from camp.chapters import CHAPTERS
from camp.project_chapter import ProjectChapter
from camp.project_protocol import result_from_cases
from camp.service import GameService
from camp.store import SaveStore

WORKSPACE = {"version": 1, "files": {"main.py": "print(1)", "records.py": "value=1"},
             "commands": "python main.py", "stdin": "营地\n"}


class FixtureChapter(ProjectChapter):
    id, title = "project_service", "项目服务测试"
    prerequisites = {"project_test": ("robot",)}
    lessons = {"project_test": {"name": "测试项目", "seed": json.dumps(WORKSPACE), "materials": [], "hints": [],
                               "project": {"seedFiles": WORKSPACE["files"]},
                               "scenarios": [{"id": f"case-{i}", "inputs": {"value": i}} for i in range(4)]}}
    specs = {"project_test": {"validator": "checks=[]", "expected": lambda values: [{"id": "value", "expected": values["value"]}]}}


class ControlledProjectRunner:
    def __init__(self):
        self.release = threading.Event()
        self.release.set()

    def run_project(self, workspace, cases, profile, cancel):
        if not self.release.wait(5):
            raise RuntimeError("测试没有释放执行器")
        rows = [{"case_id": case["id"], "status": "succeeded", "exit_code": 0, "message": "", "artifacts": [],
                 "stdout": "项目终端\n" * 400,
                 "checks": [{"id": "value", "expected": case["inputs"]["value"], "actual": case["inputs"]["value"], "passed": True}]}
                for case in cases]
        return result_from_cases(rows)


class ProjectServiceTests(unittest.TestCase):
    def setUp(self):
        chapter = FixtureChapter()
        self.chapter_patch = patch.dict(CHAPTERS, {chapter.id: chapter})
        self.lesson_patch = patch.dict(LESSONS, chapter.lessons)
        self.chapter_patch.start()
        self.lesson_patch.start()
        self.directory = tempfile.TemporaryDirectory()
        self.store = SaveStore(Path(self.directory.name) / "save.sqlite3")
        self.store.mutate(lambda save: {**save, "selected": "project_test", "completed": ["robot"],
                                       "inspected": ["robot", "project_test"]})
        self.runner = ControlledProjectRunner()
        self.service = GameService(self.store, self.runner)
        self.code = self.store.load()["drafts"]["project_test"]["code"]

    def tearDown(self):
        self.runner.release.set()
        self.service.shutdown()
        self.directory.cleanup()
        self.lesson_patch.stop()
        self.chapter_patch.stop()

    def run_now(self):
        started = self.service.start_run("project_test", self.code, 0)
        self.service.worker.join(5)
        self.assertFalse(self.service.worker.is_alive())
        return self.service.get_run(started["run_id"])

    def test_result_retains_project_and_only_short_proof_is_saved(self):
        result = self.run_now()
        self.assertEqual(len(result["project"]["cases"]), 4)
        self.assertGreater(len(result["stdout"]), 1000)
        self.assertLess(len(result["save"]["ready"]["project_test"]["output"]), 1000)
        self.assertNotIn("project", result["save"]["ready"]["project_test"])

    def test_editing_any_file_invalidates_old_source_bound_result(self):
        self.runner.release.clear()
        started = self.service.start_run("project_test", self.code, 0)
        edited = deepcopy(WORKSPACE)
        edited["files"]["records.py"] = "value=2"
        self.service.save_draft("project_test", json.dumps(edited), 0)
        self.runner.release.set()
        self.service.worker.join(5)
        result = self.service.get_run(started["run_id"])
        self.assertTrue(result["stale"])
        self.assertEqual(len(result["project"]["cases"]), 4)
        self.assertNotIn("project_test", result["save"]["ready"])

    def test_cancel_or_switch_never_applies_late_project_result(self):
        for action in ("cancel", "switch"):
            with self.subTest(action=action):
                self.service.action({"type": "select", "target": "project_test"})
                self.runner.release.clear()
                started = self.service.start_run("project_test", self.code, 0)
                if action == "cancel":
                    self.service.cancel_run(started["run_id"])
                else:
                    self.service.action({"type": "select", "target": "robot"})
                self.runner.release.set()
                self.service.worker.join(5)
                result = self.service.get_run(started["run_id"])
                self.assertNotIn("project_test", result["save"]["ready"])
                self.assertEqual(len(result["project"]["cases"]), 4)

    def test_workspace_export_import_preserves_all_existing_drafts(self):
        snapshot = self.run_now()["save"]
        old_drafts = {key: value for key, value in snapshot["drafts"].items() if key != "project_test"}
        self.assertGreaterEqual(len(old_drafts), 100)
        imported = self.service.import_save(json.loads(json.dumps(snapshot)))["save"]
        self.assertEqual(imported["drafts"]["project_test"]["code"], self.code)
        self.assertEqual({key: imported["drafts"][key] for key in old_drafts}, old_drafts)
        self.assertIn("project_test", imported["ready"])


if __name__ == "__main__":
    unittest.main()
