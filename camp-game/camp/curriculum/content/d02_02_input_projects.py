"""真实标准输入和交互式帮助查询。"""
from .d01_support import group, lesson, observe_project_calls, project_lesson

INPUT = lesson("stdin_geometry", "标准输入计算站", "d02.input d02.input_formula d09.input_branch",
    "在 main.py 用两次 input 读取长与宽，转float，输出 JSON：[面积, 周长, 相等/长边多/宽边多, 差的绝对值]。",
    "input 从标准输入读取一行，去掉行末换行并返回字符串。float 可解析小数形式的文字。JSON 数组对应 Python 列表，json.dumps 把数据编码成字符串。终端按行接收输出。",
    "input · 标准输入与 JSON 输出",
    ["检查两行输入的先后顺序和读取后的类型。", "面积与周长的单位不同，比较长宽时也要考虑相等。", "让宽大于长，核对差值仍为非负数，最后一行能按 JSON 读取。"],
    "", [("零边", {"length": 0, "width": 0}, [0.0, 0.0, "相等", 0.0]),
         ("长边", {"length": 4, "width": 2}, [8.0, 12.0, "长边多", 2.0]),
         ("宽边", {"length": 1.5, "width": 3}, [4.5, 9.0, "宽边多", 1.5]),
         ("正方形", {"length": 2, "width": 2}, [4.0, 8.0, "相等", 0.0])],
    "call:input call:float node:If", {"length": "第一行长度", "width": "第二行宽度"})
project_lesson(INPUT, {"main.py": "import json\n# 用两次 input 读取并计算。\nprint(json.dumps([]))\n"},
    {"main.py": "import json\nprint('输入长度与宽度（各一行）')\nlength = float(input())\nwidth = float(input())\nif length == width:\n    relation = '相等'\nelif length > width:\n    relation = '长边多'\nelse:\n    relation = '宽边多'\nprint(json.dumps([length * width, 2 * (length + width), relation, abs(length - width)], ensure_ascii=False))\n"},
    stdin="4\n2\n", case_stdin=["0\n0\n", "4\n2\n", "1.5\n3\n", "2\n2\n"])

HELP = lesson("builtin_help_lab", "内置帮助检索", "d02.builtin_discovery",
    "用 help 分别查询关键字和字符串类型的帮助，用 dir 检查字符串成员。最后一行输出 JSON 数组，依次说明目标成员是否存在、关键字帮助是否含 return、字符串帮助是否含 split。",
    "dir 返回对象成员名称的列表。help 可以显示类型说明，也可以接收帮助主题名称。help 把文字写到标准输出，返回值为 None。contextlib.redirect_stdout 能把一段操作的输出暂时导向内存文本流。",
    "help、dir 与标准输出",
    ["哪些调用会返回列表，哪些调用会把帮助直接写到屏幕？", "需要搜索已经显示的文字时，可以了解标准输出重定向。", "把帮助中的关键词、成员名和最后一行报告分开核对。"],
    "", [("存在成员", {"member": "upper"}, [True, True, True]), ("不存在成员", {"member": "missing_method"}, [False, True, True]),
         ("空查询", {"member": ""}, [False, True, True]), ("特殊成员", {"member": "__len__"}, [True, True, True])],
    "call:help call:dir", {"member": "待查询的字符串成员名"})
project_lesson(HELP, {"main.py": "import json\nprint(json.dumps([]))\n"},
    {"main.py": "import contextlib\nimport io\nimport json\ndata = json.load(open('input.json', encoding='utf-8'))\nkeys, strings = io.StringIO(), io.StringIO()\nwith contextlib.redirect_stdout(keys):\n    help('keywords')\nwith contextlib.redirect_stdout(strings):\n    help(str)\nprint(json.dumps([data['member'] in dir(str), 'return' in keys.getvalue(), 'split' in strings.getvalue()]))\n"})

observe_project_calls(INPUT, ["input"])
observe_project_calls(HELP, ["help:keywords", "help:str", "dir"])
GROUPS = [group("input_and_help", "真实输入与帮助实验", [INPUT, HELP], "minimum_arguments")]
