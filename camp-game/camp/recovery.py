"""存档不可自动读取时的只读恢复与显式导入。"""
from contextlib import closing
from copy import deepcopy
from datetime import datetime
import json
import os
from pathlib import Path
import shutil
import sqlite3
import uuid

from .service import GameService
from .save_schema import validate_save
from .store import SaveStore


class RecoveryStore:
    """只读访问损坏快照；仅在玩家明确导入后替换数据库。"""

    def __init__(self, path, message):
        self.path = Path(path)
        self.message = str(message)

    def backups(self):
        """列出同一存档目录中的 SQLite 备份文件名。"""
        return sorted((path.name for path in self.path.parent.glob("backup-*.sqlite3")), reverse=True)

    def raw_snapshot(self):
        """只读返回数据库原始 JSON 文本，不解析或重新序列化。"""
        uri = self.path.resolve().as_uri() + "?mode=ro"
        try:
            with closing(sqlite3.connect(uri, uri=True, timeout=5)) as connection:
                row = connection.execute("SELECT snapshot FROM saves WHERE id = 1").fetchone()
        except sqlite3.Error as error:
            raise ValueError("无法从原数据库读取 JSON；原文件仍保留，请通过备份恢复。") from error
        if row is None or not isinstance(row[0], str):
            raise ValueError("原数据库中没有可导出的 JSON 字符串；原文件仍然保留。")
        return row[0]

    def export_raw(self):
        return {"raw_snapshot": self.raw_snapshot(), "filename": "重启营地-损坏存档原文.json"}

    def import_snapshot(self, snapshot):
        """先备份旧数据库，再将经校验的快照原子替换到正式路径。"""
        candidate = validate_save(deepcopy(snapshot))
        candidate["generation"] = uuid.uuid4().hex
        backup = self._backup_original()
        temporary = self.path.with_name(f".{self.path.stem}.recovery-{uuid.uuid4().hex}.sqlite3")
        try:
            replacement = SaveStore(temporary)
            replacement.mutate(lambda _: candidate)
            self._remove_sidecars(temporary)
            self._remove_sidecars(self.path)
            os.replace(temporary, self.path)
        except Exception:
            self._remove_sidecars(temporary)
            if temporary.exists():
                temporary.unlink()
            raise
        return {"save": candidate, "backup": backup.name}

    def _backup_original(self):
        stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
        base = self.path.parent / f"backup-recovery-{stamp}"
        destination = base.with_suffix(".sqlite3")
        suffix = 1
        while destination.exists():
            destination = Path(f"{base}-{suffix}.sqlite3")
            suffix += 1
        uri = self.path.resolve().as_uri() + "?mode=ro"
        try:
            with closing(sqlite3.connect(uri, uri=True, timeout=5)) as source:
                with closing(sqlite3.connect(destination)) as target:
                    source.backup(target)
        except sqlite3.Error:
            shutil.copy2(self.path, destination)
        return destination

    @staticmethod
    def _remove_sidecars(path):
        for suffix in ("-wal", "-shm"):
            sidecar = Path(str(path) + suffix)
            if sidecar.exists():
                sidecar.unlink()


class RecoveryService:
    """启动恢复页面，并在显式导入成功后接管为正常游戏服务。"""

    def __init__(self, store, runner):
        self.store = store
        self.runner = runner
        self.delegate = None

    @property
    def recovery_mode(self):
        return self.delegate is None

    def bootstrap(self, *, compact=False):
        if self.delegate:
            return self.delegate.bootstrap(compact=compact)
        return {"recovery": {"message": self.store.message, "backups": self.store.backups()}}

    def export_raw(self):
        if not self.recovery_mode:
            return {"save": self.store.load()}
        return self.store.export_raw()

    def import_save(self, snapshot):
        if not self.recovery_mode:
            return self.delegate.import_save(snapshot)
        result = self.store.import_snapshot(snapshot)
        self.store = SaveStore(self.store.path)
        self.delegate = GameService(self.store, self.runner)
        return result

    def __getattr__(self, name):
        delegate = self.__dict__.get("delegate")
        if delegate is None:
            raise AttributeError(name)
        return getattr(delegate, name)
