"""受控的 Python 语义实验，不运行学习者提交的任意源码。"""
from copy import deepcopy
from io import StringIO
from pathlib import Path
from tempfile import TemporaryDirectory
from .learning_play_content import PILOTS


def _fields(value, names):
    if not isinstance(value, dict) or set(value) != set(names):
        raise ValueError("实验参数不完整。")


def _integer(value, low, high):
    if type(value) is not int or not low <= value <= high:
        raise ValueError("实验数值超出范围。")


def _choice(value, options):
    if not isinstance(value, str) or value not in options:
        raise ValueError("请选择工作台提供的操作。")


def _valve(value):
    _fields(value, ("water", "operator"))
    water, operator = value["water"], value["operator"]
    _integer(water, 45, 55)
    _choice(operator, ("<", "<="))
    opened = water < 50 if operator == "<" else water <= 50
    return ({"water": water, "open": opened, "correct": opened == (water < 50)},
            f"water = {water}\nwater {operator} 50  # {opened}",
            f"水位 {water}，阀门{'打开' if opened else '关闭'}。" +
            ("临界值 50 被 <= 包含，导致多浇水。" if water == 50 and opened else "目标：只在低于 50 时浇水。试试 49、50、51。"))


def _route(value):
    _fields(value, ("start", "stop", "cursor"))
    start, stop, cursor = value["start"], value["stop"], value["cursor"]
    _integer(start, 0, 4)
    _integer(stop, 1, 6)
    _integer(cursor, 0, 6)
    route = list(range(start, stop))
    visited = route[:cursor]
    missing = [gate for gate in range(1, 5) if gate not in visited]
    return ({"route": route, "visited": visited, "missing": missing, "finished": cursor >= len(route)},
            f"list(range({start}, {stop}))  # {route}",
            f"已检查 {visited}；还没覆盖 {missing}。stop={stop} 不在路线里。")


def _handoff(value):
    _fields(value, ("mode", "count"))
    mode, count = value["mode"], value["count"]
    _choice(mode, ("print", "return"))
    _integer(count, 1, 6)

    def parts(number):
        if mode == "return":
            return number * 2
        print(number * 2, file=screen)

    screen = StringIO()
    received = parts(count)
    total, error = None, None
    try:
        total = received + 1
    except TypeError as problem:
        error = type(problem).__name__
    statement = "print(count * 2)" if mode == "print" else "return count * 2"
    return ({"screen": screen.getvalue().strip(), "received": received, "total": total, "error": error},
            f"def parts(count):\n    {statement}\nneeded = parts({count})\ntotal = needed + 1",
            "交接失败：屏幕显示了数量，但下一道工序收到 None。" if error else f"交接成功：收到 {received}，加备用件后共 {total} 件。")


def _alias(value):
    _fields(value, ("operation",))
    operation = value["operation"]
    _choice(operation, ("reset", "inner", "outer", "alias"))
    original = [[1, 2]]
    alias = original
    copied = original.copy()
    statements = {"reset": "# 只建立关系，不修改", "inner": "copied[0].append(3)",
                  "outer": "copied.append([3])", "alias": "alias.append([3])"}
    if operation == "inner":
        copied[0].append(3)
    elif operation == "outer":
        copied.append([3])
    elif operation == "alias":
        alias.append([3])
    return ({"original": original, "alias": alias, "copied": copied,
             "same_outer": original is copied, "same_inner": original[0] is copied[0]},
            "original = [[1, 2]]\nalias = original\ncopied = original.copy()\n" + statements[operation],
            "original 和 alias 指向外层 A；copied 指向外层 B。A、B 的第一个元素仍指向同一内层。比较本次操作改变了哪一层。")


def _detective(value):
    _fields(value, ("source", "probe", "lookup"))
    source, probe, lookup = value["source"], value["probe"], value["lookup"]
    _choice(source, ("list", "dict"))
    _choice(probe, ("inspect", "read"))
    _choice(lookup, ("0", "1", "2") if source == "list" else ("lamp", "灯", "绳子"))
    subject = ["绳子", "灯"] if source == "list" else {"灯": 4, "绳子": 2}
    result, error = None, None
    access = int(lookup) if source == "list" else lookup
    if probe == "read":
        try:
            result = subject[access]
        except (IndexError, KeyError) as problem:
            error = type(problem).__name__
    evidence = "长度 2，有效索引 0、1" if source == "list" else "已有键：'灯'、'绳子'"
    code = f"items = {subject!r}\n" + (f"items[{access!r}]" if probe == "read" else "len(items)" if source == "list" else "list(items.keys())")
    message = f"{error}：{evidence}。只改取值位置再试。" if error else f"现场证据：{evidence}。" if probe == "inspect" else f"成功取到 {result!r}。错误来自查找方式，不是物资消失。"
    return ({"source": subject, "evidence": evidence, "result": result, "error": error}, code, message)


def _files(value):
    _fields(value, ("mode", "exists"))
    mode, exists = value["mode"], value["exists"]
    _choice(mode, ("a", "w", "x", "delete"))
    if type(exists) is not bool:
        raise ValueError("请选择文件是否已经存在。")
    error = None
    with TemporaryDirectory(prefix="camp-file-lab-") as temporary:
        note = Path(temporary) / "note.txt"
        if exists:
            note.write_text("旧记录\n", encoding="utf-8")
        try:
            if mode == "delete":
                note.unlink()
            else:
                with note.open(mode, encoding="utf-8") as stream:
                    stream.write("新记录\n")
        except (FileExistsError, FileNotFoundError) as problem:
            error = type(problem).__name__
        present = note.exists()
        content = note.read_text(encoding="utf-8") if present else ""
    code = "Path('note.txt').unlink()" if mode == "delete" else f"with open('note.txt', '{mode}', encoding='utf-8') as f:\n    f.write('新记录\\n')"
    message = f"{error}：文件未被本次操作改变。" if error else "文件已删除。" if not present else "操作完成，请比较下面的前后内容。"
    return ({"before": "旧记录\n" if exists else None, "exists": present, "content": content, "error": error}, code, message)


def _slice_route(value):
    _fields(value, {"variant"})
    _integer(value["variant"], 0, 1)
    stop = 2 + value["variant"]
    stops = ["溪口", "石桥", "渡口", "补给站"]
    return ({"label": "取到的站点", "items": stops[1:stop]},
            f"stops = {stops!r}\nprint(stops[1:{stop}])", f"下标 {stop} 是停止位置，没有被取到。")


def _stop_on_match(value):
    _fields(value, {"variant"})
    _integer(value["variant"], 0, 1)
    first_only = value["variant"] == 1
    flags = ["蓝", "黄", "蓝"]
    printed = []
    for index, flag in enumerate(flags):
        if flag == "蓝":
            printed.append(str(index))
            if first_only:
                break
    else:
        printed.append("-1")
    jump = "break" if first_only else "continue"
    code = f"flags = {flags!r}\nfor i, flag in enumerate(flags):\n    if flag == '蓝':\n        print(i)\n        {jump}\nelse:\n    print(-1)"
    return {"label": "依次输出的下标", "items": printed}, code, ("命中后退出循环。" if first_only else "循环正常结束，随后执行了 else。")


def _shrink_window(value):
    _fields(value, {"variant"})
    skip = value["variant"]
    _integer(skip, 0, 1)
    items = [4, 8, 13, 21]
    left, right, wanted = 0, len(items) - 1, 21
    mid = (left + right) // 2
    if items[mid] < wanted:
        left = mid + skip
    code = f"items = {items!r}\nleft, right = 0, len(items) - 1\nmid = (left + right) // 2\nif items[mid] < {wanted}:\n    left = mid" + (" + 1" if skip else "")
    return ({"label": f"新区间 [{left}, {right}]", "items": [str(item) for item in items[left:right + 1]]}, code,
            "已比较的 8 被移出窗口。" if skip else "已比较的 8 仍在窗口内。")


OPERATORS = {"irrigation": _valve, "gates": _route, "parts_cost": _handoff,
             "list_copy_alias": _alias, "repair_lookup_errors": _detective,
             "file_modes_and_delete": _files, "trail_cut": _slice_route,
             "first_marker": _stop_on_match, "halve_window": _shrink_window}


def operate(target, value, previous=None):
    """每次从说明中的初始状态执行，便于对比单个变量的影响。"""
    if target not in OPERATORS:
        raise ValueError("这课没有对应实验。")
    data, code, message = OPERATORS[target](value)
    return {"kind": PILOTS[target]["kind"], "input": deepcopy(value), "data": data, "code": code, "message": message}


def validate_lab(target, lab):
    """按输入重算实验结果，拒绝导入伪造的操作后果。"""
    if not isinstance(lab, dict) or set(lab) != {"kind", "input", "data", "code", "message"}:
        raise ValueError("实验记录格式不正确。")
    if operate(target, lab["input"]) != lab:
        raise ValueError("实验记录与 Python 的实际结果不一致。")
