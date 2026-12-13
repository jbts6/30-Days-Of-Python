"""集合函数的输入验证与输出契约。"""
from .d01_support import group, lesson

LESSONS = [
    lesson("collection_function_contract", "列表函数输入契约", "d11.collection_functions",
        "定义inspect_list：非list返回None；列表返回 (是否为空,是否无重复,元素是否同一精确类型,逆序列表,全为字符串时的大写列表否则None)。空列表同类型、无重复、全字符串均按True处理。",
        "isinstance 会考虑子类关系，type 则返回对象的精确类型。all 检查所有元素的真值，空输入时返回 True。集合可以用来比较种类数与总数，但它的成员必须可哈希。upper 是字符串方法，返回新的大写字符串。",
        "类型检查、all 与集合去重",
        ["先判断收到的对象是否属于要求的容器类型。", "元素类型相同和元素都属于字符串是两个不同条件。", "空列表中找不到反例，想想 all 此时返回什么。"],
        "def inspect_list(items):\n    if not isinstance(items, list):\n        return None\n    same_type = not items or all(type(x) is type(items[0]) for x in items)\n    uppercase = [x.upper() for x in items] if all(isinstance(x, str) for x in items) else None\n    return (not items, len(set(items)) == len(items), same_type, items[::-1], uppercase)\nprint(repr(inspect_list(values)))",
        [("空", {"values": []}, (True, True, True, [], [])),
         ("文字重复", {"values": ["a", "b", "a"]}, (False, False, True, ["a", "b", "a"], ["A", "B", "A"])),
         ("混合类型", {"values": [1, "a"]}, (False, True, False, ["a", 1], None)), ("错误输入", {"values": "ab"}, None)],
        "node:FunctionDef node:Return call:isinstance call:all call:upper", {"values": "待检查的输入"}),
    lesson("collection_edit_function", "纯函数式增删", "d11.collection_functions",
        "定义edit(items,added,removed)：创建副本，追加added，仅当removed存在时删除第一次出现，返回副本；输出 (返回列表,原列表)。",
        "把增删行为封装进函数时，要先决定是否修改调用者的列表。本题承诺不修改，因此入口处copy。remove按值删第一次出现，不按下标删；缺失会ValueError，先检查成员可守护。return把新列表返回，调用者可继续使用。",
        "函数参数与列表副本",
        ["调用方在操作之后还要使用哪一份列表？", "删除时只应影响第一个匹配项。", "把待添加和待删除的值设成相同，核对操作顺序。"],
        "def edit(items, added, removed):\n    result = items.copy()\n    result.append(added)\n    if removed in result:\n        result.remove(removed)\n    return result\nprint((edit(values, added, removed), values))",
        [("空", {"values": [], "added": 1, "removed": 9}, ([1], [])),
         ("增删同值", {"values": [], "added": 2, "removed": 2}, ([], [])),
         ("只删一次", {"values": [1, 1], "added": 3, "removed": 1}, ([1, 3], [1, 1])),
         ("缺失", {"values": [4], "added": 5, "removed": 0}, ([4, 5], [4]))],
        "node:FunctionDef node:Return call:copy call:append call:remove", {"values": "原列表", "added": "新增元素", "removed": "移除元素"}),
]
GROUPS = [group("collection_function_design", "集合函数的边界", LESSONS, "function_kwargs")]
