"""元组方法、变更转换与名称生命期。"""
from .d01_support import group, lesson

LESSONS = [
    lesson("tuple_methods", "元组查询与改版", "d06.count_index d06.convert",
        "把values转tuple，输出其中target次数与首位置（缺失None）；转list追加item后再转tuple，输出 (次数,位置,原元组,新版元组)。",
        "元组不可直接修改元素，但可以转列表改好后再创建新元组；这不会改变旧元组。tuple.count/index 与列表方法的查询规则相同，index 仍会在缺失时 ValueError。空元组是 ()，单项元组需尾逗号。",
        "old = (1, 2)\nnew = list(old)\nnew.append(3)\nprint(tuple(new), old)  # (1, 2, 3) (1, 2)",
        ["original=tuple(values)，先完成查询。", "changed=list(original)，append(item)，再tuple(changed)。", "使用 in 防止缺失目标触发 index 异常。"],
        "original = tuple(values)\ncount = original.count(target)\nposition = original.index(target) if target in original else None\nchanged = list(original)\nchanged.append(item)\nprint((count, position, original, tuple(changed)))",
        [("空", {"values": [], "target": 1, "item": 2}, (0, None, (), (2,))),
         ("重复", {"values": [1, 2, 1], "target": 1, "item": 3}, (2, 0, (1, 2, 1), (1, 2, 1, 3))),
         ("缺失", {"values": [0], "target": 9, "item": -1}, (0, None, (0,), (0, -1))),
         ("后项", {"values": [3, 4], "target": 4, "item": 5}, (1, 1, (3, 4), (3, 4, 5)))],
        "call:tuple call:list call:count call:index", {"values": "元组初始元素", "target": "查询值", "item": "新版追加值"}),
    lesson("tuple_unpack_delete", "元组分组与删除名字", "d06.unpack d06.delete",
        "values至少两项；转元组后分别解包 first,*rest 与 *front,last。保留副本引用后del原名字并捕获NameError。输出 (first,rest,front,last,保留元组,异常名)。",
        "元组也支持星号解包，星号目标得到列表。del 原名称不修改元组内容，只让这个名字无法再使用；已有其他引用仍然能访问元组。它与‘删除元组中的一项’不同，后者不被允许。",
        "record = (1, 2, 3)\n*head, tail = record\nprint(head, tail)  # [1, 2] 3",
        ["先tuple(values)，做两次星号解包。", "keep=record 后del record。", "尝试访问record并捕获NameError；keep仍可输出。"],
        "record = tuple(values)\nfirst, *rest = record\n*front, last = record\nkeep = record\ndel record\ntry:\n    record\nexcept NameError:\n    error = 'NameError'\nprint((first, rest, front, last, keep, error))",
        [("最短", {"values": [1, 2]}, (1, [2], [1], 2, (1, 2), "NameError")),
         ("三项", {"values": [3, 4, 5]}, (3, [4, 5], [3, 4], 5, (3, 4, 5), "NameError")),
         ("重复", {"values": [0, 0]}, (0, [0], [0], 0, (0, 0), "NameError")),
         ("负数", {"values": [-1, -2, -3, -4]}, (-1, [-2, -3, -4], [-1, -2, -3], -4, (-1, -2, -3, -4), "NameError"))],
        "node:Starred node:Delete", {"values": "至少两项的元组数据"}),
]
GROUPS = [group("tuple_operations", "元组改版与分组", LESSONS, "median_partition")]
