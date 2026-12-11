"""工坊回访：从逐项处理走到列表推导式和匿名函数。"""

from .progression_content import build_lessons


ENTRIES = [
    {
        "id": "convert_readings", "name": "换算台", "title": "把逐项换算写成列表推导式",
        "label": "维修工坊 · 回访",
        "description": "巡查员交来一批以米记的绳长。原来的循环已经算对，小灯想把整套换算写成一行。",
        "clue": "先运行现有循环，记下结果，再用列表推导式写出同一份换算清单。",
        "seed": "centimeters = []\nfor length in lengths:\n    centimeters.append(length * 100)\nprint(centimeters)",
        "goal": "用列表推导式把 lengths 中每个长度从米换算成厘米，保持清单顺序，打印新列表。",
        "syntax": [
            {"code": "[n + 1 for n in [2, 5]]", "text": "按 for 的顺序取出 2 和 5，每次计算前面的 n + 1，得到 [3, 6]。从 for 开始读，再回到前面看每项怎么算。"},
            {"code": "[n + 1 for n in []]", "text": "空列表没有可取的项，表达式一次也不会计算，结果是 []。"},
        ],
        "hints": [
            "观察每轮 append 的内容。它决定了推导式前面应该算什么。",
            "把 append 括号里的表达式放在方括号开头，接上原来的 for 部分。不要带冒号。",
            "给每个编号加两位：\nplaces = [1, 4]\nprint([n + 2 for n in places])\n会打印 [3, 6]。",
        ],
        "roles": {"lengths": "以米计的绳长列表"},
        "scenarios": [
            {"label": "正常登记", "inputs": {"lengths": [3, 1, 6]}},
            {"label": "零与重复项", "inputs": {"lengths": [0, 5, 5]}},
            {"label": "只有一根绳", "inputs": {"lengths": [9]}},
            {"label": "空登记", "inputs": {"lengths": []}},
        ],
        "reference_title": "第 13 天 · 列表推导式",
        "requires": ["node:ListComp"], "kind": "list", "view": "list",
    },
    {
        "id": "filter_readings", "name": "读数筛选盘", "title": "只留下达到阈值的读数",
        "label": "维修工坊 · 回访",
        "description": "每个水箱的报警线都可以不同。巡查员需要一份达到报警线的读数清单，便于找出要去的地方。",
        "clue": "把条件放在 for 后面。先决定要不要这一项，再决定把什么放入新列表。",
        "seed": "alerts = [level for level in readings]\nprint(alerts)",
        "scaffold": "complete",
        "goal": "在列表推导式末尾加筛选条件。按原顺序打印 readings 中大于或等于 limit 的所有读数。",
        "syntax": [
            {"code": "[n for n in [1, 3, 5] if n > 2]", "text": "末尾的 if 是筛选。1 被跳过，3 和 5 被保留，得到 [3, 5]。"},
            {"code": "n >= 3", "text": "大于或等于会保留刚好碰到阈值的数。换成 > 就会漏掉这一项。"},
        ],
        "hints": [
            "先看第二组的两个边界读数，它们刚好等于报警线。",
            "让 level 与 limit 比较，把 if 条件接在 for 子句之后。",
            "挑出及格分：\nmarks = [55, 60, 75]\nprint([m for m in marks if m >= 60])\n结果是 [60, 75]。",
        ],
        "roles": {"readings": "按采样顺序登记的读数", "limit": "本组报警线"},
        "scenarios": [
            {"label": "高低混合", "inputs": {"readings": [63, 29, 54, 20], "limit": 50}},
            {"label": "恰好触线", "inputs": {"readings": [31, 30, 29, 30], "limit": 30}},
            {"label": "全部低于阈值", "inputs": {"readings": [4, 8], "limit": 9}},
            {"label": "没有读数", "inputs": {"readings": [], "limit": 42}},
        ],
        "reference_title": "第 13 天 · 推导式中的筛选",
        "requires": ["node:ListComp"], "kind": "list", "view": "list",
    },
    {
        "id": "flatten_batches", "name": "批次登记架", "title": "把多批记录摊成一份清单",
        "label": "维修工坊 · 回访",
        "description": "编号按送来的批次分开登记。现在要按批次先后合成一张纸，同一批里的编号也要留在原来的顺序。",
        "clue": "推导式里的多个 for 与嵌套循环同序。先取一整批，再从这批里逐项取编号。",
        "seed": "batches = [first_batch, second_batch, third_batch]\nprint([batch for batch in batches])",
        "scaffold": "complete",
        "goal": "示例开头已将三批编号放入嵌套列表 batches。修改最后一行，用一个含两层 for 的列表推导式把编号摊成一份列表。保留先后顺序和重复项，空批自然跳过。",
        "syntax": [
            {"code": "[n for row in [[1, 2], [], [4]] for n in row]", "text": "先从外层取出一行，再从该行取 n。空行没有可取的编号，结果是 [1, 2, 4]。"},
            {"code": "for row in rows:\n    for n in row:", "text": "把推导式的 for 依次读成这两层循环。外层名字必须先出现，后面的内层才能使用它。"},
        ],
        "hints": [
            "打印原样代码会得到一摞小清单，每个元素仍是列表。本关要打印里面的编号。",
            "第一个 for 从 batches 取出 batch，第二个 for 从 batch 取出一个编号。",
            "按信封顺序摊开车票：\nenvelopes = [[21, 24], [30]]\nprint([ticket for envelope in envelopes for ticket in envelope])\n结果是 [21, 24, 30]。",
        ],
        "roles": {"first_batch": "第一批编号，可以为空", "second_batch": "第二批编号，可以为空", "third_batch": "第三批编号，可以为空"},
        "scenarios": [
            {"label": "三批到货", "inputs": {"first_batch": [9, 2], "second_batch": [6], "third_batch": [4, 1]}},
            {"label": "空批与重号", "inputs": {"first_batch": [7], "second_batch": [], "third_batch": [3, 7]}},
            {"label": "全是空批", "inputs": {"first_batch": [], "second_batch": [], "third_batch": []}},
            {"label": "末批才有记录", "inputs": {"first_batch": [], "second_batch": [], "third_batch": [8, 0]}},
        ],
        "reference_title": "第 13 天 · 嵌套推导式",
        "requires": ["node:ListComp"], "kind": "list", "view": "list",
    },
    {
        "id": "order_labels", "name": "短签整理台", "title": "给排序传入一个小函数",
        "label": "维修工坊 · 回访",
        "description": "待装的标签带着原始空白。小灯要先把短标签取出来，标签原文还得留给档案员核对。",
        "clue": "排序只需要一个用来比较的值。lambda 临时定义一个函数，把这件事交给 sorted。",
        "seed": "print(sorted(labels))",
        "scaffold": "write",
        "goal": "用 sorted 和 lambda 按标签去除首尾空白后的长度从短到长排序。打印排好的原始标签，长度相同时保持登记顺序。",
        "syntax": [
            {"code": "lambda word: len(word)", "text": "word 是参数，冒号后是返回的表达式。小函数没有 def 或 return 语句。"},
            {"code": "sorted([12, -3, 6], key=lambda n: abs(n))", "text": "key 决定拿什么值比较，输出仍包含原来的元素。这里按绝对值排序，得到 [-3, 6, 12]。比较值相同的元素保持先后顺序。"},
        ],
        "hints": [
            "用有空白和同长度的一组试试，字典顺序跟长度顺序有什么区别？",
            "在 sorted 的 key 参数中写一个 lambda。函数接收单个标签，返回先 strip 再 len 得到的长度。",
            "按十位数排序：\ncards = [28, 13, 24]\nprint(sorted(cards, key=lambda card: card // 10))\n结果是 [13, 28, 24]，十位相同的 28 和 24 保持先后顺序。",
        ],
        "roles": {"labels": "要排序的标签原文列表，部分原文含首尾空白"},
        "scenarios": [
            {"label": "不同长度的标签", "inputs": {"labels": ["木工扳手", "灯", "扎带"]}},
            {"label": "边缘留白和同长度", "inputs": {"labels": ["  阀门 ", " 工具箱", "风铃", "   绳"]}},
            {"label": "单张标签", "inputs": {"labels": [" 油灯 "]}},
            {"label": "空标签架", "inputs": {"labels": []}},
        ],
        "reference_title": "第 13 天 · Lambda 函数",
        "requires": ["node:Lambda", "call:sorted"], "kind": "list", "view": "plain",
    },
]

LESSONS, RULES, _ = build_lessons(
    "batch_work", 26, 97, "Chinese/13_list_comprehension.md", ENTRIES
)
