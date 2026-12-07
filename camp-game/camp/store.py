"""使用短连接和事务管理本机 SQLite 存档。"""
from contextlib import closing
from datetime import datetime
import json
import logging
import os
from pathlib import Path
import sqlite3

from .progress import initial_save
from .save_schema import check_relations, check_structure, reconcile, upgrade, validate_save

LOGGER = logging.getLogger(__name__)


class RecoveryRequiredError(ValueError):
    """存档无法自动对齐，应该用只读恢复服务启动。"""


class SaveStore:
    """一个数据库保存一个营地；连接永不跨线程共享。"""

    def __init__(self, path):
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, exist_ok=True)
        if self.path.exists() and self.path.stat().st_size:
            self._preflight_existing()
        with closing(self._connect()) as connection, connection:
            version = connection.execute("PRAGMA user_version").fetchone()[0]
            if version not in (0, 1):
                raise RecoveryRequiredError("存档数据库版本不兼容，请保留原文件并导入有效备份。")
            if version == 0:
                script = Path(__file__).with_name("schema.sql").read_text(encoding="utf-8")
                connection.executescript("BEGIN IMMEDIATE;\n" + script + "\nCOMMIT;")
            connection.execute(
                "INSERT OR IGNORE INTO saves(id, snapshot) VALUES (1, ?)",
                (self._encode(initial_save()),),
            )
        self._reconcile_on_start()
        self.load()

    def _preflight_existing(self):
        """先只读验证现有数据库，坏档进入恢复模式前不触碰原文件。"""
        uri = self.path.resolve().as_uri() + "?mode=ro"
        try:
            with closing(sqlite3.connect(uri, uri=True, timeout=5)) as connection:
                version = connection.execute("PRAGMA user_version").fetchone()[0]
                tables = {row[0] for row in connection.execute(
                    "SELECT name FROM sqlite_master WHERE type = 'table'"
                )}
                if version == 0 and not tables:
                    return
                if version not in (0, 1) or "saves" not in tables:
                    raise ValueError("存档数据库结构或版本不兼容。")
                row = connection.execute("SELECT snapshot FROM saves WHERE id = 1").fetchone()
                if row is None or not isinstance(row[0], str):
                    raise ValueError("存档数据库里没有完整的 JSON 存档。")
                candidate = json.loads(row[0])
            check_structure(candidate)
            candidate = upgrade(candidate)
            candidate, _ = reconcile(candidate)
            check_relations(candidate)
        except (sqlite3.Error, ValueError, TypeError, KeyError, json.JSONDecodeError) as error:
            raise RecoveryRequiredError(
                "存档无法自动修复，原文件保持不变；可导出原始内容并导入有效备份。"
            ) from error

    def _connect(self):
        connection = sqlite3.connect(self.path, timeout=5)
        connection.execute("PRAGMA journal_mode=WAL")
        connection.execute("PRAGMA synchronous=FULL")
        return connection

    @staticmethod
    def _encode(save):
        check_structure(save)
        check_relations(save)
        return json.dumps(save, ensure_ascii=False, separators=(",", ":"))

    def _reconcile_on_start(self):
        with closing(self._connect()) as connection:
            row = connection.execute("SELECT snapshot FROM saves WHERE id = 1").fetchone()
        if row is None:
            raise ValueError("没有找到完整存档，请先保留文件再恢复备份。")
        raw = row[0]
        try:
            original = json.loads(raw)
            check_structure(original)
            current = upgrade(original)
            current, notes = reconcile(current)
            check_relations(current)
            encoded = self._encode(current)
        except (json.JSONDecodeError, TypeError, KeyError) as error:
            raise ValueError("存档无法自动修复，请先导出原始内容，再导入有效备份。") from error
        if current == original:
            return
        destination = self._next_content_backup()
        self.backup(destination)
        with closing(self._connect()) as connection, connection:
            connection.execute("BEGIN IMMEDIATE")
            latest = connection.execute("SELECT snapshot FROM saves WHERE id = 1").fetchone()
            if latest is None or latest[0] != raw:
                raise RuntimeError("存档在自动修复期间发生变化；原存档和备份均已保留，请重新启动。")
            connection.execute("UPDATE saves SET snapshot = ? WHERE id = 1", (encoded,))
        if notes:
            LOGGER.info("已对齐课程内容并保留玩家进度：%s", "；".join(notes))

    def _next_content_backup(self):
        stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
        base = self.path.parent / f"backup-content-{stamp}"
        destination = base.with_suffix(".sqlite3")
        suffix = 1
        while destination.exists():
            destination = Path(f"{base}-{suffix}.sqlite3")
            suffix += 1
        return destination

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
