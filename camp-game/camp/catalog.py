"""营地设施与连续温室实验的课程和物件定义。"""
from copy import deepcopy
from .greenhouse_catalog import GREENHOUSE_LESSONS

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
        "description": "小灯指了指路口：‘天要黑了。我们把这条小路照亮，好吗？’",
        "clue": "灯罩上的旧标签写着：需要 5 格电量。灯柱旁有两块电池，标签分别是 2 格和 3 格。",
        "materials": [
            {"id": "cell_a", "name": "2 格电池", "detail": "标签：2 格电量", "slot": "左侧电池槽"},
            {"id": "cell_b", "name": "3 格电池", "detail": "标签：3 格电量", "slot": "右侧电池槽"},
        ],
        "seed": "battery_a = 2\nbattery_b = 1\npower = battery_a + battery_b\nprint(power)",
        "goal": "两块电池装好了。把代码里的电量改成标签上的数值，让检测结果等于 5。",
        "syntax": [
            {"code": "battery_a = 2", "text": "= 把右边的值存到左边的名字里。这个名字就叫变量，像一张可以改写的标签。"},
            {"code": "power = battery_a + battery_b", "text": "+ 把两个数字相加。print(power) 会显示计算后的总电量。"},
        ],
        "hints": ["先运行示例，看看目前算出了几格电量。", "第二块电池的标签是 3 格。检查 battery_b 右边的数字。", "把第二行改成 battery_b = 3，其他行先保持原样。"],
        "activate": "拨亮路灯开关", "done": "暖光落到了小路上。今晚，回营地的路不会再黑了。",
        "concept": "你学会了：变量与加法", "reference": "02_Day_Variables_builtin_functions/02_variables_builtin_functions.md",
    },
    "radio": {
        "id": "radio", "name": "广播", "label": "信号小屋",
        "title": "留下一句欢迎", "number": "03",
        "description": "小灯推开广播小屋的门。桌上那本旧记录，停在了一句没写完的欢迎词。",
        "clue": "旧记录：‘用营地的名字，欢迎下一个来到这里的人。’广播缺了一根天线，备用的就在桌边。",
        "materials": [{"id": "antenna", "name": "备用天线", "detail": "桌边那根完好的短天线", "slot": "广播天线接口"}],
        "seed": 'camp_name = "未命名营地"\nprint("欢迎来到" + camp_name + "！")',
        "goal": "给营地起一个名字。修改第一行引号里的“未命名营地”，运行预览自己的欢迎词，再按下广播键。",
        "syntax": [
            {"code": 'camp_name = "松果营地"', "text": "引号里的文字叫字符串。把它存进 camp_name 变量，就有了营地的名字。"},
            {"code": '"欢迎来到" + camp_name + "！"', "text": "字符串之间的 + 会把文字接在一起。先看看设备屏幕里的完整欢迎词。"},
        ],
        "hints": ["先运行示例，观察三段文字是怎样接在一起的。", "把第一行的“未命名营地”改成喜欢的名字，两边引号保留。", '可以试试第一行：camp_name = "松果营地"。第二行不用改。'],
        "activate": "按下广播键", "done": "广播里留下了你写的欢迎词。下一个来营地的人，会听到这份心意。",
        "concept": "你学会了：字符串与拼接", "reference": "04_Day_Strings/04_strings.md",
    },
}
LESSONS.update(GREENHOUSE_LESSONS)


def public_catalog():
    """提供独立副本，避免请求修改课程常量。"""
    return deepcopy(LESSONS)


def material_map():
    """返回物件到所属设施的固定映射。"""
    return {m["id"]: target for target, lesson in LESSONS.items() for m in lesson["materials"]}
