"""独立重建浏览器模块，核对发布文件与本机服务的模块清单。"""
from pathlib import Path, PurePosixPath
import posixpath
import re
import subprocess
import sys
import tempfile

GAME = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(GAME))
from camp.http_server import STATIC_TYPES

IMPORT = re.compile(r"""(?:\bfrom\s*|\bimport\s*\(?\s*)["'](\.[^"']+\.js)["']""")


def modules(folder):
    """返回相对于发布目录的模块路径。"""
    return {path.relative_to(folder).as_posix() for path in folder.rglob("*.js")}


def verify(output):
    """报告缺失、多余、过期或无法从服务载入的模块。"""
    published = GAME / "web"
    expected, actual = modules(output), modules(published)
    problems = [f"模块清单不一致 {name}" for name in sorted(expected ^ actual)]
    for name in sorted(expected & actual):
        compiled = (output / name).read_text(encoding="utf-8")
        if compiled != (published / name).read_text(encoding="utf-8"):
            problems.append(f"需要重新构建 {name}")
        for specifier in IMPORT.findall(compiled):
            target = posixpath.normpath(str(PurePosixPath(name).parent / specifier))
            if target not in STATIC_TYPES or target not in expected:
                problems.append(f"{name} 无法加载 {target}")
    if "app.js" not in STATIC_TYPES:
        problems.append("本机服务缺少应用入口 app.js")
    if problems:
        raise SystemExit("\n".join(problems))
    print(f"{len(expected)} 个模块与独立编译结果一致，运行时依赖已登记。")


if __name__ == "__main__":
    with tempfile.TemporaryDirectory(prefix="camp-typescript-") as folder:
        subprocess.run(["node", "node_modules/typescript/bin/tsc", "-p", "tsconfig.json",
                        "--outDir", folder], cwd=GAME, check=True)
        verify(Path(folder))
