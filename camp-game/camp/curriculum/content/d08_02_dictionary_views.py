"""动态视图、解包遍历与浅复制。"""
from .d01_support import group, lesson

LESSONS = [
    lesson("dictionary_views", "视图与快照", "d08.items d08.keys_values d10.dict_items",
        "复制 record，保存键与值的视图和键列表快照，再写入 key 与 value。用 for 遍历 items 生成“键=值”文本。依次输出旧键快照、新键列表、新值列表、键值元组列表、格式化条目列表。",
        "keys、values、items 返回动态视图，不是列表；字典之后的修改可反映在视图中。list(view) 固化当时顺序。items 的每项是键值元组，可直接解包遍历，避免每次按键二次查询。遍历期间不要增删字典键。",
        "dict · 动态视图与快照",
        ["记录视图和列表各自在什么时候创建。", "字典后来新增一个键，哪些既有对象会看到它？", "核对遍历键值对的顺序和修改前留下的记录。"],
        "data = dict(record)\nkeys_view = data.keys()\nvalues_view = data.values()\nbefore = list(keys_view)\ndata[key] = value\nlines = []\nfor k, v in data.items():\n    lines.append(f'{k}={v}')\nprint((before, list(keys_view), list(values_view), list(data.items()), lines))",
        [("从空新增", {"record": {}, "key": "a", "value": 1}, ([], ["a"], [1], [("a", 1)], ["a=1"])),
         ("追加", {"record": {"a": 1}, "key": "b", "value": 2}, (["a"], ["a", "b"], [1, 2], [("a", 1), ("b", 2)], ["a=1", "b=2"])),
         ("覆盖", {"record": {"x": 1}, "key": "x", "value": 0}, (["x"], ["x"], [0], [("x", 0)], ["x=0"])),
         ("顺序", {"record": {"z": 9, "a": 2}, "key": "z", "value": 3}, (["z", "a"], ["z", "a"], [3, 2], [("z", 3), ("a", 2)], ["z=3", "a=2"]))],
        "call:items call:keys call:values node:For", {"record": "原字典", "key": "新增或覆盖的键", "value": "新值"}),
    lesson("dictionary_shallow_copy", "字典副本的两层", "d08.copy",
        "建字典，items 存 values 的列表副本，count 初值为 0。给它起别名并用 copy 建浅副本。把副本的 count 改为 1，向副本的 items 追加 item。输出原字典、副本、原字典与别名是否同一对象、原字典与副本是否同一对象。",
        "字典copy也只复制外层。副本的标量键赋新值不影响原字典，但共享列表值仍指向同一对象，修改其内容会在两边出现。赋值别名不复制任何层。要独立复制嵌套对象，需要明确复制内层，本题刻意观察浅复制。",
        "dict.copy · 共享的嵌套值",
        ["先看哪些名字指向同一个外层对象。", "替换一个键的值，和修改这个键指向的列表，是两种操作。", "检查副本的数量和内层内容分别影响了哪些对象。"],
        "original = {'items': list(values), 'count': 0}\nalias = original\ncopied = original.copy()\ncopied['count'] = 1\ncopied['items'].append(item)\nprint((original, copied, original is alias, original is copied))",
        [("空列表", {"values": [], "item": 1}, ({"items": [1], "count": 0}, {"items": [1], "count": 1}, True, False)),
         ("追加", {"values": [2], "item": 3}, ({"items": [2, 3], "count": 0}, {"items": [2, 3], "count": 1}, True, False)),
         ("重复", {"values": [0], "item": 0}, ({"items": [0, 0], "count": 0}, {"items": [0, 0], "count": 1}, True, False)),
         ("负值", {"values": [-1], "item": -2}, ({"items": [-1, -2], "count": 0}, {"items": [-1, -2], "count": 1}, True, False))],
        "call:copy call:append node:Is", {"values": "共享列表初值", "item": "追加值"}),
]
GROUPS = [group("dictionary_views_copy", "视图和副本", LESSONS, "dictionary_popitem_clear")]
