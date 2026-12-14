"""第一章课程内容。"""
LESSONS = {
    "robot": {
        "id": "robot", "name": "小灯", "label": "旧工作台",
        "title": "先叫醒小灯", "number": "01",
        "description": "小灯没电了。装上工作台那块电池，问问它附近还有谁。",
        "clue": "小灯背后的盖子松着。掀开一看，电池仓里空空的。",
        "materials": [{"id": "robot_battery", "name": "备用电池", "detail": "还有电", "slot": "电池仓"}],
        "seed": "",
        "scaffold": "write",
        "goal": "用 print 在一行里显示你想对小灯说的话，写 2–160 个字。",
        "syntax": [
            {"code": "print", "text": "print 是 Python 自带的输出函数。比如 print(\"天亮了\") 会显示“天亮了”。换一句自己的话，试着把整行写出来。"},
            {"code": "str · 引号", "text": "成对的单引号或双引号划出字符串的范围。引号本身通常不会显示，括号和引号要用英文半角。"}
        ],
        "hints": [
            "想一句问候，先在代码框里输入小写的 print。",
            "在 print 后加一对英文圆括号，把问候放在括号里。",
            "用一对英文引号把问候括起来。检查右引号和右括号，再点「运行代码」。"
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
        "seed": "",
        "scaffold": "write",
        "goal": "两块电池分别有 2 格和 3 格电。用两个变量记下电量，把它们相加，用 print 显示总电量。",
        "syntax": [
            {"code": "int · 整数", "text": "整数可以参与算术运算。加号把两个数字相加，带引号的数字则是文字。"},
            {"code": "= · 赋值", "text": "例如 steps = 4，第一次赋值就创建了变量 steps。左边写名字，右边写值，不用 var 或 def。再次赋值会更新这个变量。"}
        ],
        "hints": [
            "给两块电池各起一个变量名，比如 left 和 right。每块电池占一行。",
            "用 = 把电量记在对应的名字下。这里的 2 和 3 是数字，不要加引号。",
            "在 print 的括号里用 + 把两个变量相加。不要直接写答案 5。"
        ],
        "activate": "拨亮路灯开关", "done": "暖光落到了小路上。今晚，回营地的路不会再黑了。",
        "concept": "你学会了：变量与加法", "reference": "Chinese/02_variables_builtin_functions.md",
        "reference_title": "第 2 天 · 变量与内置函数",
    },
    "radio": {
        "id": "radio", "name": "广播", "label": "广播小屋",
        "title": "告诉大家你在哪儿", "number": "03",
        "description": "修好广播，报出营地的名字。岛上要是还有人，就能听见你了。",
        "clue": "话筒旁贴着一行小字：“先报营地的名字，免得人家找错门。”备用天线就在桌边。",
        "materials": [{"id": "antenna", "name": "备用天线", "detail": "桌边那根完好的短天线", "slot": "广播天线接口"}],
        "seed": "",
        "scaffold": "write",
        "goal": "用变量 camp_name 保存你取的营地名（1–24 个字）。用 + 把欢迎词和营地名拼起来，再打印到广播里。",
        "syntax": [
            {"code": "str · 字符串", "text": "引号内的字符会原样保留。引号外的变量名会取出它当前指向的值。"},
            {"code": "+ · 拼接", "text": "两个字符串相加会产生一个新字符串。它们之间的空格和标点需要自己提供。"}
        ],
        "hints": [
            "第一行写变量名 camp_name，再用 = 给它赋值。营地名是文字，要加引号。",
            "print 的括号里可以用 + 把文字和 camp_name 连起来，变量名不用再加引号。",
            "检查欢迎词的每一段，哪些文字始终一样，哪一段应该随你的命名改变？"
        ],
        "activate": "按下广播键", "done": "温室的阿岚听见了广播。她说水快用完了，请你和小灯过去一趟。",
        "concept": "你学会了：字符串与拼接", "reference": "Chinese/04_strings.md",
        "reference_title": "第 4 天 · 字符串",
    },
}
