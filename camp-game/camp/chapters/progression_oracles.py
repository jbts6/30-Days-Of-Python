"""基础补课的独立输入到结果约定。"""


def _foundation(target, v):
    if target == "type_desk":
        result = (type(v["value"]), type(v["items"]))
    elif target == "cast_labels":
        result = (int(v["count_text"]), float(v["weight_text"]))
    elif target == "truth_labels":
        result = (str(v["count"]), bool(v["items"]))
    elif target == "share_measure":
        result = (round(v["total"] / v["people"], 2),)
    elif target == "crate_divide":
        result = (v["total"] // v["size"], v["total"] % v["size"])
    elif target == "power_check":
        result = (v["base"] ** v["exponent"], abs(v["offset"]))
    elif target == "charge_update":
        result = ((v["charge"] + v["gain"]) * v["multiplier"],)
    elif target == "daily_total":
        result = (sum(v["readings"]), max(v["readings"]) - min(v["readings"]))
    return result


def _decisions(target, v):
    if target == "weather_branch":
        result = ("结冰" if v["temperature"] < 0 else "凉爽" if v["temperature"] < 20 else "温暖",)
    elif target == "gate_logic":
        result = ("出发" if v["ready"] and not v["raining"] else "等待",)
    elif target == "warning_logic":
        result = ("巡检" if v["smoke"] or v["alarm"] else "安静",)
    elif target == "route_choice":
        route = "室内" if v["covered"] else "等待"
        result = (route if v["raining"] else "山路", "够用" if v["fuel"] >= 5 else "补给")
    return result


def _scheduling(target, v):
    if target == "index_route":
        result = tuple(f"{i} {x}" for i, x in enumerate(v["items"]))
    elif target == "paired_route":
        result = tuple(f"{i} {name} {count}" for i, (name, count) in enumerate(zip(v["names"], v["counts"]), 1))
    elif target == "skip_stops":
        result = tuple(x for x in v["stops"] if x > 0)
    elif target == "first_marker":
        result = (next((i for i, x in enumerate(v["items"]) if x == v["wanted"]), -1),)
    elif target == "grid_patrol":
        result = tuple(f"{row}:{column}" for row in range(v["rows"]) for column in range(v["columns"]))
    elif target == "swap_posts":
        work = list(v["items"])
        work[v["a"]], work[v["b"]] = work[v["b"]], work[v["a"]]
        result = (work, v["items"])
    elif target == "rescue_return":
        result = (next((x for x in v["items"] if x >= v["threshold"]), -1),)
    else:
        raise ValueError("未登记的补课预期。")
    return result


def expected_progression(target, values):
    """按补课主题计算预期，不运行玩家代码或参考解法。"""
    if target in {"type_desk", "cast_labels", "truth_labels", "share_measure", "crate_divide", "power_check", "charge_update", "daily_total"}:
        result = _foundation(target, values)
    elif target in {"weather_branch", "gate_logic", "warning_logic", "route_choice"}:
        result = _decisions(target, values)
    else:
        result = _scheduling(target, values)
    return "\n".join(str(value) for value in result)
