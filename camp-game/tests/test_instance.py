"""同一存档目录不能被两个服务同时使用。"""
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.instance import InstanceLock


class InstanceTests(unittest.TestCase):
    def test_same_save_cannot_be_opened_by_two_servers(self):
        with tempfile.TemporaryDirectory() as directory:
            with InstanceLock(Path(directory)):
                with self.assertRaises(RuntimeError):
                    with InstanceLock(Path(directory)):
                        self.fail("第二个服务不应该获得存档目录")
            with InstanceLock(Path(directory)):
                pass
