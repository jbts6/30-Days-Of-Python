"""固定基础镜像和课例内容，显式准备可核验的课程环境。"""
import hashlib
from pathlib import Path

RUNTIME_ROOT = Path(__file__).resolve().parents[1] / "runtime"
COURSE_LABEL = "io.restartcamp.course-version"


def course_fingerprint(root=RUNTIME_ROOT):
    """按相对路径和内容计算课例版本，忽略运行生成的字节码。"""
    digest = hashlib.sha256()
    for path in sorted(root.rglob("*")):
        if not path.is_file() or path.suffix == ".pyc" or "__pycache__" in path.parts:
            continue
        digest.update(path.relative_to(root).as_posix().encode("utf-8") + b"\0")
        digest.update(path.read_bytes() + b"\0")
    return digest.hexdigest()
