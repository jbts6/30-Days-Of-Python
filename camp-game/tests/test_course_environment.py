"""课程镜像必须匹配本地课例，不能误用缺文件的基础镜像。"""
from pathlib import Path
from subprocess import CompletedProcess
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.course_environment import course_fingerprint
from camp.runner import DockerRunner


class CourseEnvironmentTests(unittest.TestCase):
    def test_fingerprint_changes_with_content_and_ignores_bytecode(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / "Dockerfile").write_text("FROM sample", encoding="utf-8")
            record = root / "record.txt"
            record.write_text("第一份记录", encoding="utf-8")
            first = course_fingerprint(root)
            (root / "cache.pyc").write_bytes(b"temporary")
            self.assertEqual(first, course_fingerprint(root))
            record.write_text("第二份记录", encoding="utf-8")
            self.assertNotEqual(first, course_fingerprint(root))

    def test_old_course_image_requires_explicit_prepare(self):
        runner = DockerRunner()
        results = [CompletedProcess([], 0, "linux", ""),
                   CompletedProcess([], 0, '{"io.restartcamp.course-version":"old"}', "")]
        with patch.object(runner, "_docker", side_effect=results) as docker:
            result = runner.availability()
        self.assertFalse(result["available"])
        self.assertIn("--prepare", result["message"])
        self.assertEqual(docker.call_count, 2)


if __name__ == "__main__":
    unittest.main()
