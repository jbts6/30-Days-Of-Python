"""显式准备真实项目实验依赖与本地数据库镜像。"""
from pathlib import Path
import subprocess

LAB_IMAGE = 'restart-camp-lab:2026-12-09'
MONGO_IMAGE = 'mongo@sha256:9441accde1ef1963cd2c03f8b375d0e68fd0eec1ee087fb5735a4a688023e4f4'


def prepare_lab():
    """构建锁定依赖的项目镜像并取得固定数据库镜像；只在显式请求时联网。"""
    root = Path(__file__).resolve().parent / 'runtime-lab'
    commands = [
        ['docker', 'build', '--pull=false', '--tag', LAB_IMAGE, str(root)],
        ['docker', 'pull', MONGO_IMAGE],
    ]
    print('正在准备项目实验室。首次下载科学计算依赖需要一些时间。', flush=True)
    try:
        for command in commands:
            result = subprocess.run(command, timeout=1200,
                                    creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0))
            if result.returncode:
                raise SystemExit('项目实验室准备未完成，请检查上方日志后重试 --prepare-lab。')
    except (OSError, subprocess.TimeoutExpired) as error:
        raise SystemExit('项目实验室准备中断，已保留原课程与存档。') from error
    print('项目实验室已准备好，学习时不需要连接公共包仓库或云数据库。')


if __name__ == '__main__':
    prepare_lab()
