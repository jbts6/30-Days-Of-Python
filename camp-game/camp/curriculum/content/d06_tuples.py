"""元组方法、变更转换与名称生命期。"""
from .d01_support import group, lesson

LESSONS = [
    lesson("tuple_methods", "元组查询与改版", "d06.count_index d06.convert",
        "把values转tuple，输出其中target次数与首位置（缺失None）；转list追加item后再转tuple，输出 (次数,位置,原元组,新版元组)。",
        "假设你把元组叫作 items。和列表一样，元组也有 count 和 index 方法。没找到时，count 得到 0，index 会引发 ValueError。元组不能直接追加元素，可以用 list(items) 转成列表，改好后再用 tuple 转回去，原元组不会变。",
        "items.count(target) 和 items.index(target)",
        ["哪些操作只读，哪些操作需要可修改的容器？", "缺失和第一次出现在下标零是不同情况。", "最后检查新增后的记录类型，以及旧记录有没有改变。"],
        "original = tuple(values)\ncount = original.count(target)\nposition = original.index(target) if target in original else None\nchanged = list(original)\nchanged.append(item)\nprint((count, position, original, tuple(changed)))",
        [("空", {"values": [], "target": 1, "item": 2}, (0, None, (), (2,))),
         ("重复", {"values": [1, 2, 1], "target": 1, "item": 3}, (2, 0, (1, 2, 1), (1, 2, 1, 3))),
         ("缺失", {"values": [0], "target": 9, "item": -1}, (0, None, (0,), (0, -1))),
         ("后项", {"values": [3, 4], "target": 4, "item": 5}, (1, 1, (3, 4), (3, 4, 5)))],
        "call:tuple call:list call:count call:index", {"values": "元组初始元素", "target": "查询值", "item": "新版追加值"}),
    lesson("tuple_unpack_delete", "元组分组与删除名字", "d06.unpack d06.delete",
        "values至少两项；转元组后分别解包 first,*rest 与 *front,last。保留副本引用后del原名字并捕获NameError。输出 (first,rest,front,last,保留元组,异常名)。",
        "元组也支持星号解包，星号目标得到列表。del 原名称不修改元组内容，只让这个名字无法再使用；已有其他引用仍然能访问元组。它与‘删除元组中的一项’不同，后者不被允许。",
        "元组解包、del 与 NameError",
        ["观察星号在开头和末尾时分别接收什么。", "另一个名字仍然引用同一对象时，删除原名字会发生什么？", "只有访问已经删除的名字才应触发名称错误。"],
        "record = tuple(values)\nfirst, *rest = record\n*front, last = record\nkeep = record\ndel record\ntry:\n    record\nexcept NameError:\n    error = 'NameError'\nprint((first, rest, front, last, keep, error))",
        [("最短", {"values": [1, 2]}, (1, [2], [1], 2, (1, 2), "NameError")),
         ("三项", {"values": [3, 4, 5]}, (3, [4, 5], [3, 4], 5, (3, 4, 5), "NameError")),
         ("重复", {"values": [0, 0]}, (0, [0], [0], 0, (0, 0), "NameError")),
         ("负数", {"values": [-1, -2, -3, -4]}, (-1, [-2, -3, -4], [-1, -2, -3], -4, (-1, -2, -3, -4), "NameError"))],
        "node:Starred node:Delete", {"values": "至少两项的元组数据"}),
]
GROUPS = [group("tuple_operations", "元组改版与分组", LESSONS, "median_partition")]
