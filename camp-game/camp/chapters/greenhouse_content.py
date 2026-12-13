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
            {"code": "bool · 布尔值", "text": "比较的结果只有 True 和 False 两种，首字母大写。给它们加上引号就变成了文字。"},
            {"code": "< 与 <=", "text": "前者表示严格小于，后者也接受相等的情况。比较两边相等时，两个运算符给出不同结果。"}
        ],
        "hints": [
            "先看水位读数，再选择 True 或 False。",
            "小于和小于等于是两种比较。想一想两个数相等时，小于是否成立。",
            "把水位想成恰好 50，再读一次“低于”。此时条件应该成立吗？"
        ],
        "activate": "接通水位计", "done": "水位计亮起来了。温室终于能看见自己的水位。",
        "concept": "你学会了：比较与布尔值", "reference": "Chinese/03_operators.md",
        "reference_title": "第 3 天 · 运算符",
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
            {"code": "if · 条件分支", "text": "条件写在 if 后，行末用冒号。只有条件为真时才执行下一行开始的缩进块。"},
            {"code": "<、<=、==", "text": "依次表示小于、小于等于、相等。用恰好等于分界值的数据，能区分前两种规则。"}
        ],
        "hints": [
            "先运行，看看水位 50 的检查与低水位检查有什么不同。",
            "<= 包含相等的情况，< 不包含。哪一种符合只在缺水时浇水？",
            "把 49、50、51 这三个数依次代进条件，只有哪一次需要浇水？"
        ],
        "activate": "启动浇水装置", "done": "细小的水流落进土里。水位够高时，装置会自己停下。",
        "concept": "你学会了：if、冒号与缩进", "reference": "Chinese/09_conditionals.md",
        "reference_title": "第 9 天 · 条件语句",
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
            {"code": "if 与 else", "text": "if 后跟条件，else 处理该条件为假的情况。两者末尾都要写冒号，else 后不再写条件。"},
            {"code": "缩进", "text": "同一组分支的关键字左对齐。各分支的动作再向右缩进一层，通常用四个空格。"}
        ],
        "hints": [
            "先运行，看看没有写出的分支会发生什么。",
            "已经有了条件成立时的动作，接下来需要处理条件不成立的情况。用 else 表达“否则”。",
            "试试恰好 30 度。没有满足高温条件时，程序会走到哪一块缩进里？"
        ],
        "activate": "接通遮阳帘", "done": "遮阳帘开始随温度展开或收起。第一片种植区恢复了，一株新芽钻出了泥土。",
        "concept": "你学会了：if / else 分支", "reference": "Chinese/09_conditionals.md",
        "reference_title": "第 9 天 · 条件语句",
    },
}
