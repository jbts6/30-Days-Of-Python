"""补课与算法共用内容字段；不包含玩家参考解法。"""
from copy import deepcopy


def build_lessons(chapter, number, start, reference, entries):
    """把逐关教学稿转换为现有课程接口，私有判题元数据另存。"""
    lessons, rules, kinds = {}, {}, {}
    for offset, entry in enumerate(entries):
        target = entry["id"]
        lessons[target] = {
            "id": target, "name": entry["name"], "title": entry["title"],
            "description": entry["description"], "clue": entry["clue"],
            "seed": entry["seed"], "goal": entry["goal"],
            "syntax": deepcopy(entry["syntax"]), "hints": list(entry["hints"]),
            "roles": dict(entry["roles"]), "scenarios": deepcopy(entry["scenarios"]),
            "concept": "你练习了：" + entry["syntax"][0]["code"],
            "done": "这几组的结果都对了。可以换组数据再试试，也可以去下一站。",
            "reading": [], "label": entry["label"], "chapter": number, "number": str(start + offset),
            "trace_view": entry["view"],
            "materials": [], "scaffold": entry.get("scaffold", "write"),
            "activate": "启用" + entry["name"], "reference": reference,
            "reference_title": entry["reference_title"],
        }
        rules[target] = entry["requires"]
        kinds[target] = entry["kind"]
    return lessons, rules, kinds
