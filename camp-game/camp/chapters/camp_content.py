"""第一章课程内容。"""
LESSONS = {
    "robot": {
        "id": "robot", "name": "小灯", "label": "旧工作台",
        "title": "先叫醒小灯", "number": "01",
        "description": "小灯没电了。装上工作台那块电池，问问它附近还有谁。",
        "clue": "小灯背后的盖子松着。掀开一看，电池仓里空空的。",
        "materials": [{"id": "robot_battery", "name": "备用电池", "detail": "还有电", "slot": "电池仓"}],
        "seed": 'print("你好，小灯")',
        "scaffold": "modify",
        "goal": "先运行原来的问候，再把引号里的文字改成你想对小灯说的话。",
        "syntax": [
            {"code": "print", "text": "内置输出函数。圆括号里放要显示的内容，每次调用默认在末尾换行。"},
            {"code": "str · 引号", "text": "成对的单引号或双引号划出字符串的范围。引号本身通常不会显示，括号和引号要用英文半角。"}
        ],
        "hints": [
            "先点击运行，看看屏幕上出现了什么。",
            "把“你好，小灯”改成你自己的问候，其他符号保持原样。",
            "试着只换掉引号内的字。句末的标点要出现在问候里，应该放在哪一边？"
        ],
        "activate": "按下唤醒键", "done": "小灯醒来了。它想带你去看看路灯和广播。",
        "concept": "你学会了：输出文字", "reference": "Chinese/README.md",
        "reference_title": "第 1 天 · 入门",
    },
    "lamp": {
        "id": "lamp", "name": "路灯", "label": "营地路口",
        "title": "让小路亮起来", "number": "02",
        "description": "天快黑了。点亮岔路口的灯，让附近的人能找到营地。",
        "clue": "灯罩上刻着“5 格”。灯柱边捆着两块电池，一块 2 格，一块 3 格。",
        "materials": [
            {"id": "cell_a", "name": "2 格电池", "detail": "标签：2 格电量", "slot": "左侧电池槽"},
            {"id": "cell_b", "name": "3 格电池", "detail": "标签：3 格电量", "slot": "右侧电池槽"},
        ],
        "seed": "battery_a = 2\nbattery_b = 3\npower = battery_a\nprint(power)",
        "scaffold": "complete",
        "goal": "两块电池装好了，代码却只算了一块。先运行看看，再补全总电量的计算，让结果等于 5。",
        "syntax": [
            {"code": "int · 整数", "text": "整数可以参与算术运算。加号把两个数字相加，带引号的数字则是文字。"},
            {"code": "= · 赋值", "text": "先算出右侧的值，再把它交给左侧的名字。重复给同一个名字赋值，后一次会替换前一次。"}
        ],
        "hints": [
            "先运行示例，看看目前算出了几格电量。",
            "power 现在只记下了第一块电池。用 + 接上另一块电池的变量。",
            "试着给第二块电池换一个数。如果总数也跟着变，说明计算用到了它。"
        ],
        "activate": "拨亮路灯开关", "done": "暖光落到了小路上。今晚，回营地的路不会再黑了。",
        "concept": "你学会了：变量与加法", "reference": "Chinese/02_variables_builtin_functions.md",
        "reference_title": "第 2 天 · 变量与内置函数",
    },
    "radio": {
        "id": "radio", "name": "广播", "label": "广播小屋",
        "title": "留下一句欢迎", "number": "03",
        "description": "广播还开不了。修好它，让岛上的人知道这个营地已经有人。",
        "clue": "话筒旁贴着一行小字：“先报营地的名字，免得人家找错门。”备用天线就在桌边。",
        "materials": [{"id": "antenna", "name": "备用天线", "detail": "桌边那根完好的短天线", "slot": "广播天线接口"}],
        "seed": 'camp_name = "未命名营地"\nprint("欢迎来到")',
        "scaffold": "complete",
        "goal": "给营地起一个名字，再用 + 把 camp_name 接进欢迎词。运行达标后，看看地图上的木路牌有没有显示你取的营地名和欢迎词。",
        "syntax": [
            {"code": "str · 字符串", "text": "引号内的字符会原样保留。引号外的变量名会取出它当前指向的值。"},
            {"code": "+ · 拼接", "text": "两个字符串相加会产生一个新字符串。它们之间的空格和标点需要自己提供。"}
        ],
        "hints": [
            "先修改营地名字，再听听广播：只改第一行，名字还不会自动出现。",
            "print 的括号里可以用 + 把文字和 camp_name 连起来，变量名不用再加引号。",
            "检查欢迎词的每一段，哪些文字始终一样，哪一段应该随你的命名改变？"
        ],
        "activate": "按下广播键", "done": "温室的阿岚听见了广播。她说水快用完了，请你和小灯过去一趟。",
        "concept": "你学会了：字符串与拼接", "reference": "Chinese/04_strings.md",
        "reference_title": "第 4 天 · 字符串",
    },
}
