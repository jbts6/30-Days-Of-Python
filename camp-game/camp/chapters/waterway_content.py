"""水渠的四项循环主线课程。"""
LESSONS = {
    "route": {
        "id": "route", "name": "巡检牌", "label": "山溪水渠", "chapter": 3, "number": "07",
        "title": "从清单里找到下一站",
        "description": "水没有流回温室。先在巡检牌排好取水口、石桥和水车的检查顺序。",
        "clue": "清单告诉你有哪些地点，位置编号告诉你这次读取哪一项。第一项编号为 0，第二项为 1。",
        "materials": [], "scaffold": "modify",
        "seed": "print(checkpoints[0])",
        "goal": "让位置编号决定读取清单中的哪一项，并打印这个地点。checkpoints 保存地点清单，start_index 保存要读的位置编号（从 0 开始）。换编号或路线后，同一段代码仍应有效。",
        "syntax": [
            {"code": "list · 列表", "text": "列表按顺序保存元素。第一个位置的编号为 0，最后一个非负编号比列表长度小 1。"},
            {"code": "[索引]", "text": "方括号接在序列后，整数索引可以来自变量。单个索引越界会引发 IndexError。"}
        ],
        "hints": [
            "先分清两个变量：checkpoints 存整份清单，start_index 存这次要读的位置。初始代码里的 0 是固定编号，改变读取位置时，它会自动跟着变吗？",
            "列表名[索引] 会取出一项。索引可以是数字，也可以是存放整数的变量。想让程序跟随上方的读取位置变化，方括号里应该使用哪个变量？",
            "换一条路线，再换一个位置。能变化的应该是编号，写死的数字不会跟着变。"
        ],
        "activate": "挂好巡检牌", "done": "巡检牌已经能指出任意一站，小灯带着清单走向水渠。",
        "concept": "你学会了：用变量提供的位置编号，从列表取出一项（索引从 0 开始）", "reference": "Chinese/05_lists.md", "reference_title": "第 5 天 · 列表",
    },
    "patrol": {
        "id": "patrol", "name": "巡渠栈道", "label": "山溪水渠", "chapter": 3, "number": "08",
        "title": "沿着清单逐站巡检",
        "description": "三处检查点都要查看。不要重复写三次固定地点，让小灯依次处理清单中的每一项。",
        "clue": "for 每次取出一项，交给循环变量；缩进里的动作会为每一项执行一次。",
        "materials": [], "scaffold": "complete",
        "seed": 'for checkpoint in checkpoints:\n    print("待检查")',
        "goal": "用 for 按 checkpoints 的顺序逐行打印地点。路线变化后仍应按新的顺序巡检。",
        "syntax": [
            {"code": "for … in …", "text": "在 in 前给当前元素起名，在 in 后指定可迭代对象，行末加冒号。每轮这个名字都指向下一个元素。"},
            {"code": "循环体", "text": "缩进内的动作每轮执行一次。回到外层缩进后，动作只在循环结束时执行一次。空列表会跳过整个循环体。"}
        ],
        "hints": [
            "运行当前示例：它重复了三次，但显示的都是同一句话。每一轮当前的地点放在哪里？",
            "循环变量已经接到了当前列表项。print 变量时不加引号，否则打印的是固定文字。",
            "若每一行都是同一个词，检查你显示的是带引号的文字，还是本轮取得的值。"
        ],
        "activate": "开始巡渠", "done": "小灯依次检查了每个地点，发现来水需要逐个打开分水闸。",
        "concept": "你学会了：for 循环逐项处理列表", "reference": "Chinese/10_loops.md", "reference_title": "第 10 天 · 循环",
    },
    "gates": {
        "id": "gates", "name": "分水闸", "label": "山溪水渠", "chapter": 3, "number": "09",
        "title": "把最后一道闸也算进去",
        "description": "闸门从 1 开始编号。现在的程序总漏掉最后一道，水流因此停在半路。",
        "clue": "range 从起点开始，到终点之前结束。用上方的闸门数量决定终点。",
        "materials": [], "scaffold": "modify",
        "seed": "for gate in range(1, gate_count):\n    print(gate)",
        "goal": "用 range 按顺序打印从 1 到 gate_count 的全部闸门编号，包含最后一道；不要把数量写死。",
        "syntax": [
            {"code": "range(start, stop, step)", "text": "生成整数范围，包含起点，不包含终点。省略步长时每次加 1，只给一个参数时它表示终点，起点默认为 0。"},
            {"code": "步长与方向", "text": "步长可以为负，不能为 0。沿指定方向到不了范围内的第一个数时，循环一次也不执行。"}
        ],
        "hints": [
            "先看输出里缺了哪个编号，再比较它与 range 的终点。",
            "想包含最后一个编号，终点应放在它后面的那个整数。",
            "只剩一道闸门时，也应有一行。检查你给的范围是否真的包含第一个编号。"
        ],
        "activate": "开启全部分水闸", "done": "每一道闸都接到了指令。水流穿过石渠，来到下游的蓄水池。",
        "concept": "你学会了：range 的起点与不包含的终点", "reference": "Chinese/10_loops.md", "reference_title": "第 10 天 · 循环",
    },
    "reservoir": {
        "id": "reservoir", "name": "蓄水池", "label": "山溪水渠", "chapter": 3, "number": "10",
        "title": "水够了，就停下来",
        "description": "每轮注入 flow 单位水。只要水量还低于目标，就继续注水；达到或超过目标后停下。",
        "clue": "while 每轮先判断条件。循环里必须改变水量，否则条件会一直成立。",
        "materials": [], "scaffold": "write",
        "seed": "water = initial_water\n# 在下面写出持续注水的规则",
        "goal": "从 initial_water 开始，用 while 在 water < target_water 时每轮增加 flow，并打印增加后的水量；够水时停止。",
        "syntax": [
            {"code": "while · 条件循环", "text": "每轮开始前重新判断条件。条件为假时跳出，第一次就为假时，循环体一次也不执行。"},
            {"code": "更新与输出", "text": "缩进决定哪些动作会重复。变量重新赋值后，后续语句读到新值，先后顺序会影响显示的结果。"}
        ],
        "hints": [
            "先列出三件事：什么时候继续、每轮水量怎样变化、什么时候停止。",
            "while 后写继续注水的条件；缩进里先更新 water，再显示它。只打印、不更新会一直循环。",
            "想象初始水量已经足够，循环体还应该运行吗？再试一次只差一轮的情况。"
        ],
        "activate": "接通水车", "done": "水箱存够了水，水车开始缓缓转动。温室有了稳定的来水，这段水渠重新流动起来。",
        "concept": "你学会了：while 条件循环与结束条件", "reference": "Chinese/10_loops.md", "reference_title": "第 10 天 · 循环",
    },
}
