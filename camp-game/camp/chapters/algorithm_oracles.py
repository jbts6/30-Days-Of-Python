"""算法课的独立逐步约定；不执行参考解法。"""


def _bubble_pass(work, end):
    for index in range(end):
        if work[index] > work[index + 1]:
            work[index], work[index + 1] = work[index + 1], work[index]


def _selection_place(work, start):
    index = min(range(start, len(work)), key=work.__getitem__)
    work[start], work[index] = work[index], work[start]


def _insert_position(work, index):
    value = work[index]
    left = index
    while left > 0 and work[left - 1] > value:
        work[left] = work[left - 1]
        left -= 1
    work[left] = value


def sort_states(kind, items):
    """返回每一趟与最终状态；零趟仍保留最终列表。"""
    work, states = list(items), []
    if kind.startswith("bubble"):
        for end in range(len(work) - 1, 0, -1):
            _bubble_pass(work, end)
            states.append(repr(work))
    elif kind == "selection_rounds":
        for start in range(len(work) - 1):
            _selection_place(work, start)
            states.append(repr(work))
    else:
        for index in range(1, len(work)):
            _insert_position(work, index)
            states.append(repr(work))
    states.append(repr(work))
    return "\n".join(states)


def binary_trace(items, wanted):
    """生成闭区间中点检查的标准示范轨迹和结果。"""
    left, right, trace = 0, len(items) - 1, []
    while left <= right:
        mid = (left + right) // 2
        trace.append(f"{left} {mid} {right}")
        if items[mid] == wanted:
            return trace, mid
        if items[mid] < wanted:
            left = mid + 1
        else:
            right = mid - 1
    return trace, -1


def _search_output(kind, values):
    items, wanted = values["items"], values.get("wanted", 0)
    index = next((i for i, item in enumerate(items) if item == wanted), -1)
    if kind == "compare_first":
        return str(bool(items) and items[0] == wanted)
    if kind == "linear_position":
        return str(index)
    steps = index + 1 if index >= 0 else len(items)
    if kind == "linear_cost":
        return f"{index}\n{steps}"
    if kind == "middle_window":
        return f"0 {(len(items) - 1) // 2} {len(items) - 1}" if items else "空区间"
    if kind == "halve_window":
        left, right = 0, len(items) - 1
        if items:
            mid = (left + right) // 2
            if items[mid] < wanted:
                left = mid + 1
            elif items[mid] > wanted:
                right = mid - 1
        return f"{left} {right}"
    trace, position = binary_trace(items, wanted)
    result = [*trace, str(position)]
    if kind == "binary_cost":
        result.extend((str(steps), str(len(trace))))
    return "\n".join(result)


def expected_algorithm(kind, values):
    """把局部操作、逐趟排序与查找分开计算。"""
    if "wanted" in values or kind == "middle_window":
        return _search_output(kind, values)
    work = list(values["items"])
    if kind == "sorted_gate":
        return str(all(a <= b for a, b in zip(work, work[1:])))
    if kind == "minimum_position":
        return str(min(range(len(work)), key=work.__getitem__) if work else -1)
    if kind == "adjacent_swap":
        if len(work) > 1:
            _bubble_pass(work, 1)
    elif kind in ("bubble_pass", "bubble_peak"):
        _bubble_pass(work, len(work) - 1)
        if kind == "bubble_peak":
            return repr(work) + "\n" + str(work[-1] if work else None)
    elif kind == "selection_place":
        if work:
            _selection_place(work, 0)
    elif kind in ("prefix_insert", "shift_gap"):
        if len(work) > 1:
            _insert_position(work, 1 if kind == "prefix_insert" else len(work) - 1)
    else:
        result = sort_states(kind, work)
        if kind == "bubble_count":
            result += "\n" + str(len(work) * (len(work) - 1) // 2)
        return result
    return repr(work)
