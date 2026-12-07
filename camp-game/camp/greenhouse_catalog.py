"""同一座温室的连续实验课程。"""

GREENHOUSE_LESSONS = {
    "water": {
        "id": "water", "name": "水位计", "label": "温室实验台", "chapter": 2,
        "title": "读懂温室的水位", "number": "04",
        "description": "温室的泥土已经干了。先接好传感器，看看水位是不是低于 50。",
        "clue": "实验台边有一个完好的传感器。装好后，可以调整水位，先预测，再运行比较规则。",
        "materials": [{"id": "greenhouse_sensor", "name": "温室传感器", "detail": "同时读取水位和温度", "slot": "温室传感器接口"}],
        "seed": "print(water_level < 50)",
        "scaffold": "modify",
        "goal": "先预测当前水位是否低于 50，再运行。True 表示条件成立，False 表示条件不成立。",
        "syntax": [
            {"code": "print(water_level < 50)", "text": "< 比较左边是否小于右边。比较会得到 True 或 False，这叫布尔值。"},
            {"code": "water_level", "text": "这个变量来自上方只读的传感器。拖动水位滑杆改变输入，只编辑下面的规则。"},
        ],
        "hints": ["先看水位读数，再选择 True 或 False。", "小于和小于等于是两种比较。想一想两个数相等时，小于是否成立。", "另一块电量表用 print(power < 10) 判断是否低于 10；电量正好 10 时是 False。把这个道理用到你的水位读数上。"],
        "activate": "接通水位计", "done": "水位计亮起来了。温室终于能看见自己的水位。",
        "concept": "你学会了：比较与布尔值", "reference": "03_Day_Operators/03_operators.md",
    },
    "irrigation": {
        "id": "irrigation", "name": "浇水装置", "label": "温室实验台", "chapter": 2,
        "title": "让装置按需浇水", "number": "05",
        "description": "水位计已经接通。现在让浇水装置只在缺水时启动。",
        "clue": "继续使用同一个传感器：水位低于 50 时输出“浇水”，水位足够时保持安静。",
        "materials": [], "seed": 'if water_level <= 50:\n    print("浇水")',
        "scaffold": "complete",
        "goal": "这段规则在水位正好 50 时也会浇水。运行观察反例，修正比较符：只有低于 50 时才输出“浇水”。",
        "syntax": [
            {"code": "if water_level < 50:", "text": "if 表示“如果”。条件后面的冒号告诉 Python，接下来是满足条件时要做的事。"},
            {"code": '    print("浇水")', "text": "缩进把这行放进 if 里面。保持四个空格，只有缺水时才会运行。"},
        ],
        "hints": ["先运行，看看水位 50 的检查与低水位检查有什么不同。", "<= 包含相等的情况，< 不包含。哪一种符合只在缺水时浇水？", '另一台设备在电量低于 10 时提醒：if power < 10:，下一行缩进写 print("充电")。把条件换成你的水位规则。'],
        "activate": "启动浇水装置", "done": "细小的水流落进土里。水位够高时，装置会自己停下。",
        "concept": "你学会了：if、冒号与缩进", "reference": "09_Day_Conditionals/09_conditionals.md",
    },
    "shade": {
        "id": "shade", "name": "遮阳帘", "label": "温室实验台", "chapter": 2,
        "title": "给新芽合适的阳光", "number": "06",
        "description": "土壤湿润了。最后让遮阳帘根据温度展开或收起。",
        "clue": "温度高于 30 时输出“展开”，否则输出“收起”。这次两个分支都要有动作。",
        "materials": [], "seed": 'if temperature > 30:\n    print("展开")\n# 不高于 30 时，帘子应该收起',
        "scaffold": "complete",
        "goal": "高温时的展开动作已经写好。补上 else 分支，让温度为 30 或更低时输出“收起”。",
        "syntax": [
            {"code": "if temperature > 30:", "text": "> 判断是否高于 30。只有成立时，才运行下面缩进的展开动作。"},
            {"code": 'else:\n    print("收起")', "text": "else 表示“否则”。它与 if 对齐，下面的动作同样需要缩进。"},
        ],
        "hints": ["先运行，看看没有写出的分支会发生什么。", "else 与 if 对齐，表示条件不成立时要做的事；它下面的 print 也要缩进四个空格。", '保温灯用 if temperature < 15: 时 print("开灯")，else: 时 print("关灯")，两个动作各缩进四个空格。你的帘子要照顾高温与不高温两种情况。'],
        "activate": "接通遮阳帘", "done": "遮阳帘开始随温度展开或收起。第一片种植区恢复了，一株新芽钻出了泥土。",
        "concept": "你学会了：if / else 分支", "reference": "09_Day_Conditionals/09_conditionals.md",
    },
}
