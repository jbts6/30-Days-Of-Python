"""首章三处设施的课程与物件定义。"""
from copy import deepcopy

LESSONS = {
    "robot": {
        "id": "robot", "name": "小灯", "label": "旧工作台",
        "title": "先叫醒小灯", "number": "01",
        "description": "工作台上坐着一台小机器人。也许，它知道这座营地发生过什么。",
        "clue": "电源舱是空的。旁边的工具箱里，应该还有一块备用电池。",
        "materials": [{"id": "robot_battery", "name": "备用电池", "detail": "一块还有余电的旧电池", "slot": "电源舱"}],
        "seed": 'print("你好，小灯")',
        "goal": "先运行原来的问候，再把引号里的文字改成你想对小灯说的话。",
        "syntax": [
            {"code": 'print("你好，小灯")', "text": "print() 会把括号里的内容显示出来。文字要放在成对的引号里。"},
            {"code": 'print("一起去看看营地吧")', "text": "只改引号里面的文字。括号和两端引号都要保留。"},
        ],
        "hints": ["先点击运行，看看屏幕上出现了什么。", "把“你好，小灯”改成你自己的问候，其他符号保持原样。", '可以试试：print("小灯，我们一起修好这里吧")'],
        "activate": "按下唤醒键", "done": "小灯醒来了。它想带你去看看路灯和广播。",
        "concept": "你学会了：输出文字", "reference": "01_Day_Introduction/01_introduction.md",
    },
    "lamp": {
        "id": "lamp", "name": "路灯", "label": "营地路口",
        "title": "让小路亮起来", "number": "02",
        "description": "沿着小路，有一盏熄灭很久的灯。先让小灯陪你过去。",
        "materials": [], "seed": "", "hints": [],
    },
    "radio": {
        "id": "radio", "name": "广播", "label": "信号小屋",
        "title": "留下一句欢迎", "number": "03",
        "description": "小屋里的广播，还保存着一些旧营地的记录。先叫醒小灯吧。",
        "materials": [], "seed": "", "hints": [],
    },
}


def public_catalog():
    """提供独立副本，避免请求修改课程常量。"""
    return deepcopy(LESSONS)


def material_map():
    """返回物件到所属设施的固定映射。"""
    return {m["id"]: target for target, lesson in LESSONS.items() for m in lesson["materials"]}
