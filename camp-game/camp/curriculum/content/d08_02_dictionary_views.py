"""动态视图、解包遍历与浅复制。"""
from .d01_support import group, lesson

LESSONS = [
    lesson("dictionary_views", "视图与快照", "d08.items d08.keys_values d10.dict_items",
        "复制record；先保存keys/values视图及keys列表快照，再添加key:value。用for key,value in items()构建'键=值'列表。输出 (旧键快照,新键列表,新值列表,items元组列表,格式化条目)。",
        "keys、values、items 返回动态视图，不是列表；字典之后的修改可反映在视图中。list(view) 固化当时顺序。items 的每项是键值元组，可直接解包遍历，避免每次按键二次查询。遍历期间不要增删字典键。",
        "data = {'a': 1}\nview = data.keys()\nsnapshot = list(view)\ndata['b'] = 2\nprint(snapshot, list(view))  # ['a'] ['a', 'b']",
        ["保存views后马上list(keys_view)得到旧快照。", "添加新键，再读取视图；更新已有键也要观察顺序。", "用for k,v in data.items()追加f'{k}={v}'。"],
        "data = dict(record)\nkeys_view = data.keys()\nvalues_view = data.values()\nbefore = list(keys_view)\ndata[key] = value\nlines = []\nfor k, v in data.items():\n    lines.append(f'{k}={v}')\nprint((before, list(keys_view), list(values_view), list(data.items()), lines))",
        [("从空新增", {"record": {}, "key": "a", "value": 1}, ([], ["a"], [1], [("a", 1)], ["a=1"])),
         ("追加", {"record": {"a": 1}, "key": "b", "value": 2}, (["a"], ["a", "b"], [1, 2], [("a", 1), ("b", 2)], ["a=1", "b=2"])),
         ("覆盖", {"record": {"x": 1}, "key": "x", "value": 0}, (["x"], ["x"], [0], [("x", 0)], ["x=0"])),
         ("顺序", {"record": {"z": 9, "a": 2}, "key": "z", "value": 3}, (["z", "a"], ["z", "a"], [3, 2], [("z", 3), ("a", 2)], ["z=3", "a=2"]))],
        "call:items call:keys call:values node:For", {"record": "原字典", "key": "新增或覆盖的键", "value": "新值"}),
    lesson("dictionary_shallow_copy", "字典副本的两层", "d08.copy",
        "构造original={'items':list(values),'count':0}，alias=original，copied=original.copy()；copied的count改1，并向copied['items']追加item。输出 (original,copied,original is alias,original is copied)。",
        "字典copy也只复制外层。副本的标量键赋新值不影响原字典，但共享列表值仍指向同一对象，修改其内容会在两边出现。赋值别名不复制任何层。要独立复制嵌套对象，需要明确复制内层，本题刻意观察浅复制。",
        "a = {'tags': []}\nb = a.copy()\nb['tags'].append('A')\nprint(a)  # {'tags': ['A']}",
        ["先构造两键字典，保持键插入顺序。", "copied=original.copy()后分别改count和items。", "输出两个字典及身份比较；别把整个嵌套结构重新复制。"],
        "original = {'items': list(values), 'count': 0}\nalias = original\ncopied = original.copy()\ncopied['count'] = 1\ncopied['items'].append(item)\nprint((original, copied, original is alias, original is copied))",
        [("空列表", {"values": [], "item": 1}, ({"items": [1], "count": 0}, {"items": [1], "count": 1}, True, False)),
         ("追加", {"values": [2], "item": 3}, ({"items": [2, 3], "count": 0}, {"items": [2, 3], "count": 1}, True, False)),
         ("重复", {"values": [0], "item": 0}, ({"items": [0, 0], "count": 0}, {"items": [0, 0], "count": 1}, True, False)),
         ("负值", {"values": [-1], "item": -2}, ({"items": [-1, -2], "count": 0}, {"items": [-1, -2], "count": 1}, True, False))],
        "call:copy call:append node:Is", {"values": "共享列表初值", "item": "追加值"}),
]
GROUPS = [group("dictionary_views_copy", "视图和副本", LESSONS, "dictionary_popitem_clear")]
