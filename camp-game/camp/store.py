"""使用短连接和事务管理本机 SQLite 存档。"""
from contextlib import closing
import json
from pathlib import Path
import sqlite3

from .progress import initial_save
from .save_schema import validate_save


class SaveStore:
    """一个数据库保存一个营地；连接永不跨线程共享。"""

    def __init__(self, path):
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with closing(self._connect()) as connection, connection:
            version = connection.execute("PRAGMA user_version").fetchone()[0]
            if version not in (0, 1):
                raise ValueError("存档数据库版本不兼容，请保留原文件并使用匹配版本。")
            if version == 0:
                script = Path(__file__).with_name("schema.sql").read_text(encoding="utf-8")
                connection.executescript("BEGIN IMMEDIATE;\n" + script + "\nCOMMIT;")
            connection.execute(
                "INSERT OR IGNORE INTO saves(id, snapshot) VALUES (1, ?)",
                (self._encode(initial_save()),),
            )
        self.load()

    def _connect(self):
        connection = sqlite3.connect(self.path, timeout=5)
        connection.execute("PRAGMA journal_mode=WAL")
        connection.execute("PRAGMA synchronous=FULL")
        return connection

    @staticmethod
    def _encode(save):
        validate_save(save)
        return json.dumps(save, ensure_ascii=False, separators=(",", ":"))

    def load(self):
        """读取并校验完整快照；损坏时明确报错，不覆盖旧存档。"""
        with closing(self._connect()) as connection:
            row = connection.execute("SELECT snapshot FROM saves WHERE id = 1").fetchone()
            if row is None:
                raise ValueError("没有找到完整存档，请先保留文件再恢复备份。")
            return validate_save(json.loads(row[0]))

    def mutate(self, transform):
        """在一次写事务中读取、变换、校验并提交；任何失败均回滚。"""
        with closing(self._connect()) as connection, connection:
            connection.execute("BEGIN IMMEDIATE")
            row = connection.execute("SELECT snapshot FROM saves WHERE id = 1").fetchone()
            current = validate_save(json.loads(row[0]))
            changed = transform(current)
            connection.execute("UPDATE saves SET snapshot = ? WHERE id = 1", (self._encode(changed),))
            return changed

    def backup(self, destination):
        """使用 SQLite 在线备份创建一致副本。"""
        destination = Path(destination)
        if destination.resolve() == self.path.resolve():
            raise ValueError("备份位置不能与当前存档相同。")
        with closing(self._connect()) as source, closing(sqlite3.connect(destination)) as target:
            source.backup(target)
