"""营地设施与连续温室实验的课程和物件定义。"""
from copy import deepcopy
from .greenhouse_catalog import GREENHOUSE_LESSONS
from .greenhouse import PREREQUISITES

LESSONS = {
    "robot": {
        "id": "robot", "name": "小灯", "label": "旧工作台",
        "title": "先叫醒小灯", "number": "01",
        "description": "工作台上坐着一台小机器人。也许，它知道这座营地发生过什么。",
        "clue": "电源舱是空的。旁边的工具箱里，应该还有一块备用电池。",
        "materials": [{"id": "robot_battery", "name": "备用电池", "detail": "一块还有余电的旧电池", "slot": "电源舱"}],
        "seed": 'print("你好，小灯")',
        "scaffold": "modify",
        "goal": "先运行原来的问候，再把引号里的文字改成你想对小灯说的话。",
        "syntax": [
            {"code": 'print("你好，小灯")', "text": "print() 会把括号里的内容显示出来。文字要放在成对的引号里。"},
            {"code": 'print("一起去看看营地吧")', "text": "只改引号里面的文字。括号和两端引号都要保留。"},
        ],
        "hints": ["先点击运行，看看屏幕上出现了什么。", "把“你好，小灯”改成你自己的问候，其他符号保持原样。", '另一位旅人写了 print("早上好，森林")。照这个样子，换成你想对小灯说的话。'],
        "activate": "按下唤醒键", "done": "小灯醒来了。它想带你去看看路灯和广播。",
        "concept": "你学会了：输出文字", "reference": "Chinese/README.md",
        "reference_title": "第 1 天 · 入门",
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
        "seed": "battery_a = 2\nbattery_b = 3\npower = battery_a\nprint(power)",
        "scaffold": "complete",
        "goal": "两块电池装好了，代码却只算了一块。先运行看看，再补全总电量的计算，让结果等于 5。",
        "syntax": [
            {"code": "apples = 4", "text": "= 把右边的值存到左边的名字里。这个名字就叫变量，像一张可以改写的标签。"},
            {"code": "+", "text": "两个数字变量之间的 + 会把它们的值相加；把计算结果存进一个变量，就能用 print 显示它。"},
        ],
        "hints": ["先运行示例，看看目前算出了几格电量。", "power 现在只记下了第一块电池。用 + 接上另一块电池的变量。", "果篮里有两种水果：\napples = 4\npears = 2\ntotal = apples + pears\nprint(total)\n这里算出的是水果数量。回到路灯，用你的两块电池计算电量。"],
        "activate": "拨亮路灯开关", "done": "暖光落到了小路上。今晚，回营地的路不会再黑了。",
        "concept": "你学会了：变量与加法", "reference": "Chinese/02_variables_builtin_functions.md",
        "reference_title": "第 2 天 · 变量与内置函数",
    },
    "radio": {
        "id": "radio", "name": "广播", "label": "信号小屋",
        "title": "留下一句欢迎", "number": "03",
        "description": "小灯推开广播小屋的门。桌上那本旧记录，停在了一句没写完的欢迎词。",
        "clue": "旧记录：‘用营地的名字，欢迎下一个来到这里的人。’广播缺了一根天线，备用的就在桌边。",
        "materials": [{"id": "antenna", "name": "备用天线", "detail": "桌边那根完好的短天线", "slot": "广播天线接口"}],
        "seed": 'camp_name = "未命名营地"\nprint("欢迎来到")',
        "scaffold": "complete",
        "goal": "给营地起一个名字，再用 + 把 camp_name 接进欢迎词。运行试听，检查广播里有没有你的营地名。",
        "syntax": [
            {"code": 'place = "溪边"', "text": "引号里的文字叫字符串，可以存进变量。使用变量时，变量名本身不加引号。"},
            {"code": '"前面" + "后面"', "text": "字符串之间的 + 会把文字接在一起。变量里存着字符串时，也可以这样拼接。"},
        ],
        "hints": ["先修改营地名字，再听听广播：只改第一行，名字还不会自动出现。", "print 的括号里可以用 + 把文字和 camp_name 连起来，变量名不用再加引号。", '另一块路牌这样显示目的地：\nplace = "溪边"\nprint("下一站：" + place)\n照这个结构，把你的营地名接进欢迎词。'],
        "activate": "按下广播键", "done": "广播里留下了你写的欢迎词。下一个来营地的人，会听到这份心意。",
        "concept": "你学会了：字符串与拼接", "reference": "Chinese/04_strings.md",
        "reference_title": "第 4 天 · 字符串",
    },
}
LESSONS.update(GREENHOUSE_LESSONS)


def public_catalog():
    """提供独立副本，避免请求修改课程常量。"""
    catalog = deepcopy(LESSONS)
    for target, lesson in catalog.items():
        lesson["prerequisites"] = list(PREREQUISITES.get(target, ()))
    return catalog


def material_map():
    """返回物件到所属设施的固定映射。"""
    return {m["id"]: target for target, lesson in LESSONS.items() for m in lesson["materials"]}
