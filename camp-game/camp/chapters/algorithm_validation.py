"""只解析真实打印的有界整数轨迹，不执行玩家输出。"""
import ast


def _integer_list(line):
    value = ast.literal_eval(line)
    if type(value) is not list or len(value) > 32 or any(type(x) is not int for x in value):
        raise ValueError("轨迹须为整数列表。")
    return value


def _states(output):
    if not isinstance(output, str) or not output or len(output) > 12000:
        raise ValueError("轨迹文本不完整。")
    lines = output.splitlines()
    if len(lines) > 64:
        raise ValueError("轨迹行数超出本课范围。")
    states = [_integer_list(line) for line in lines]
    while len(states) > 1 and states[-1] == states[-2]:
        states.pop()
    return states


def sort_output_matches(actual, expected):
    """仅归并末尾相同状态，接受冒泡提前结束而不跳过中间趟。"""
    try:
        return _states(actual) == _states(expected)
    except (ValueError, TypeError, SyntaxError, RecursionError, MemoryError):
        return False


def _int_line(line):
    if not line or line.strip() != line or line.lstrip("-").isdigit() is False:
        raise ValueError("下标和次数应为整数。")
    return int(line)


def binary_output_matches(actual, values, cost=False):
    """核对闭区间的真实收缩路径，并接受实际访问到的任一相等位置。"""
    if not isinstance(actual, str) or len(actual) > 12000:
        return False
    try:
        lines = actual.splitlines()
        if not lines or len(lines) > 64:
            return False
        counts = None
        if cost:
            counts = [_int_line(x) for x in lines[-2:]]
            lines = lines[:-2]
        result = _int_line(lines[-1])
        trace = [tuple(_int_line(x) for x in line.split()) for line in lines[:-1]]
        items, wanted = values["items"], values["wanted"]
        left, right, matched = 0, len(items) - 1, set()
        for index, step in enumerate(trace):
            if left > right or step != (left, (left + right) // 2, right):
                return False
            mid = step[1]
            if items[mid] < wanted:
                left = mid + 1
            elif items[mid] > wanted:
                right = mid - 1
            else:
                matched.add(mid)
                if index + 1 < len(trace):
                    following = trace[index + 1]
                    if len(following) != 3:
                        return False
                    bounds = (following[0], following[2])
                    if bounds not in ((left, mid - 1), (mid + 1, right)):
                        return False
                    left, right = bounds
        valid = result in matched if matched else result == -1 and left > right
        if counts is not None:
            position = next((i for i, value in enumerate(items) if value == wanted), -1)
            linear_steps = position + 1 if position >= 0 else len(items)
            valid = valid and counts == [linear_steps, len(trace)]
        return valid
    except (ValueError, TypeError, IndexError, KeyError):
        return False
