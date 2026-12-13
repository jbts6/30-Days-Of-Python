"""项目课程的空白起始文件与运行时夹具处理。"""
from copy import deepcopy


def player_starter_files(files):
    """清空供玩家编辑的文件，同时保留运行环境提供的夹具。"""
    return {
        name: code if name.startswith("fixtures/") else ""
        for name, code in deepcopy(files).items()
    }
