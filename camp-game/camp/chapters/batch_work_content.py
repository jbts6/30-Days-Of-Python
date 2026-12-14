"""工坊回访：从逐项处理走到列表推导式和匿名函数。"""

from .progression_content import build_lessons


ENTRIES = [
    {
        "id": "convert_readings", "name": "换算台", "title": "把米换成厘米",
        "label": "维修工坊 · 回访",
        "description": "巡查员量绳子用的是米，工坊的尺子上标的是厘米。把每根绳子的长度换算好，别打乱顺序。",
        "clue": "每根绳长都采用同一种换算规则，清单长短可以变化。",
        "seed": "",
        "goal": "用列表推导式把 lengths 中每个长度从米换算成厘米，保持清单顺序，打印新列表。",
        "syntax": [
            {"code": "列表推导式", "text": "方括号内先写每项的结果表达式，再用 for 和 in 声明迭代变量与来源。执行时先取一项，再计算表达式。"},
            {"code": "结果类型", "text": "推导式产生新列表。没有可迭代的元素时，结果为空列表，原来的顺序和重复次数都能保留。"}
        ],
        "hints": [
            "先想清楚一根绳长换算后是什么数。",
            "推导式的一部分决定从哪里取值，另一部分决定每个结果怎么算。",
            "用零、重复长度和空清单检查，换单位不会改变绳子的数量。"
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
        "id": "filter_readings", "name": "读数筛选盘", "title": "哪些水箱到了报警线？",
        "label": "维修工坊 · 回访",
        "description": "每个读数都和报警线比一比，刚好到线的也要留下。照原来的顺序抄，巡查员才知道先去哪儿。",
        "clue": "把条件放在 for 后面。先决定要不要这一项，再决定把什么放入新列表。",
        "seed": "",
        "scaffold": "write",
        "goal": "在列表推导式末尾加筛选条件。按原顺序打印 readings 中大于或等于 limit 的所有读数。",
        "syntax": [
            {"code": "推导式的 if 子句", "text": "放在 for 子句后的 if 决定当前项是否进入结果。未通过的项不会产生任何占位值。"},
            {"code": "比较边界", "text": "大于和大于等于的区别只出现在相等时。筛选依据与保留下来的值可以是两种不同的表达式。"}
        ],
        "hints": [
            "找一组刚好等于报警线的读数。",
            "判断条件决定保留哪些项，不能让判断的真假值替代原始读数。",
            "如果所有读数都不达标，最终仍应得到一个列表。"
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
        "id": "flatten_batches", "name": "批次登记架", "title": "把几批记录合成一张单子",
        "label": "维修工坊 · 回访",
        "description": "每批记录各占一张纸。把它们按收到的顺序接起来，同一批里的号码也别调换。",
        "clue": "推导式里的多个 for 与嵌套循环同序。先取一整批，再从这批里逐项取编号。",
        "seed": "",
        "scaffold": "write",
        "goal": "把 first_batch、second_batch 和 third_batch 按顺序组成嵌套列表。用一个含两层 for 的列表推导式展开编号并打印，保留顺序和重复项，跳过空批次。",
        "syntax": [
            {"code": "嵌套列表", "text": "外层中的一个元素本身也可以是一份列表。一次遍历只进入一层，空的子列表不含可供读取的项目。"},
            {"code": "多个 for 子句", "text": "推导式中的迭代子句从左向右展开，后面的子句可以引用前面绑定的名字。最前面的表达式决定每个输出元素的类型。"}
        ],
        "hints": [
            "三份批次各自都是列表，最终列表中的每个元素又是什么？",
            "比较先读整批再读批内编号与反过来的区别。",
            "中间一批为空时，后面的批次仍应保留，重复编号也要留下。"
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
        "id": "order_labels", "name": "短签整理台", "title": "先拿最短的标签",
        "label": "维修工坊 · 回访",
        "description": "标签两头有空格，量长短时先不算它们。排完还得把原文交回档案室，别把空格真的删掉。",
        "clue": "排序只需要一个用来比较的值。lambda 临时定义一个函数，把这件事交给 sorted。",
        "seed": "",
        "scaffold": "write",
        "goal": "用 sorted 和 lambda 按标签去除首尾空白后的长度从短到长排序。打印排好的原始标签，长度相同时保持登记顺序。",
        "syntax": [
            {"code": "sorted(labels, key=len) · 内置函数", "text": "这个例子把函数 len 交给 sorted，按每张标签的原始长度排序。长度相同就保留原顺序。这关还要先忽略首尾的空白。"},
            {"code": "label.strip() 和 len(label)", "text": "strip 是字符串方法，用点号调用，返回去掉首尾空白的新字符串。len 是内置函数，接收字符串并数出字符个数。用 lambda 把两步合起来，冒号后写计算长度的表达式。"}
        ],
        "hints": [
            "比较说明标签原文和用来排名的数字。",
            "去掉首尾空白只发生在比较过程中，想想哪个对象需要保留原样。",
            "用两个去掉空白后同样长的标签，核对顺序是否仍与登记时相同。"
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
