"""用于识别旧存档中从未改动的练习代码。"""

HANDWRITTEN_STARTERS = {
    "robot": "print(\"你好，小灯\")",
    "lamp": "battery_a = 2\nbattery_b = 3\npower = battery_a\nprint(power)",
    "radio": "camp_name = \"未命名营地\"\nprint(\"欢迎来到\")",
    "water": "print(water_level < 50)",
    "irrigation": "if water_level <= 50:\n    print(\"浇水\")",
    "shade": "if temperature > 30:\n    print(\"展开\")\n# 不高于 30 时，帘子应该收起",
    "route": "print(checkpoints[0])",
    "patrol": "for checkpoint in checkpoints:\n    print(\"待检查\")",
    "gates": "for gate in range(1, gate_count):\n    print(gate)",
    "reservoir": "water = initial_water\n# 在下面写出持续注水的规则",
    "parcel_label": "print(\"给\" + visitor_name + \"的补给\")",
    "stockroom": "print(stock[\"干粮\"])",
    "packing": "# 在打印前，把装包后的余量写回 stock\nprint(stock[requested_item])",
    "handover": "# 按 manifest 的顺序逐项核对：每行显示用品名称和份数",
    "routine": "def inspect_device():\n    print(device_name + \"：检查完成\")\n\n# 在函数外使用这个工具，完成两次检查",
    "calibration": "def calibrate(part):\n    print(\"齿轮：校准完成\")\n\ncalibrate(part_name)\ncalibrate(spare_name)",
    "parts_cost": "def parts_needed(count):\n    return 0\n\nprint(parts_needed(damaged) + reserve)",
    "measuring": "import math\n\nprint(length / segment)",
    "repair_syntax": "# total = quantity × price\n# note = '维修完成",
}


BATTLE_SEED = '''class Guardian:
    def __init__(self):
        self.shield = 0
        self.barrier = barrier

    def guard(self):
        self.shield += guard_gain
        print("防御", self.shield, self.barrier)

    def strike(self):
        # 补全攻击对障碍值和护盾的改变
        print("攻击", self.shield, self.barrier)

partner = Guardian()
for action in actions:
    if action == "防御":
        partner.guard()
    else:
        partner.strike()
if partner.barrier == 0 and partner.shield >= 0:
    print("通路打开")
else:
    print("再试一次")'''

GUIDE_SEED = '''import json
import camp_web

def app(environ, start_response):
    path = environ["PATH_INFO"]
    if path == "/guide":
        data = {"camp": camp_name, "theme": theme}
        status = "200 OK"
        body = json.dumps(data, ensure_ascii=False)
        content_type = "application/json; charset=utf-8"
    elif path == "/health":
        status = "200 OK"
        body = json.dumps({"ready": False})
        content_type = "application/json; charset=utf-8"
    else:
        status = "200 OK"
        body = "没有这个入口"
        content_type = "text/plain; charset=utf-8"
    start_response(status, [("Content-Type", content_type)])
    return [body.encode("utf-8")]

for path in request_paths:
    response = camp_web.request(app, path)
    print(response.status_code, response.text)'''

VALUES_STARTER = '# 现场输入已提供。按目标构造结果，再用 print(repr(result)) 输出。\nresult = None\nprint(repr(result))'

RESULT_STARTER = '# 现场输入已提供。完成处理后输出 result。\nresult = None\nprint(repr(result))\n'

PRACTICE_STARTERS = {
    "logbook": 'with open(record_path, encoding="utf-8") as record:\n    first_line = record.readline()\n\nprint(record_path)',
    "station_record": 'import json\n\nwith open(record_path, encoding="utf-8") as record:\n    data = json.load(record)\n\nprint(data["station"])',
    "date_trail": 'from datetime import date\n\nstart = date.fromisoformat(first_seen)\nend = date.fromisoformat(last_seen)\nprint(0)',
    "record_repair": 'import json\n\ntry:\n    data = json.loads(raw_record)\n    print(data["station"])\nexcept json.JSONDecodeError:\n    print("暂时跳过")',
    "blueprint": 'class Scout:\n    def __init__(self, name):\n        self.name = "未命名"\n\npartner = Scout(partner_name)\nprint(partner.name)',
    "buddy_battery": 'class Scout:\n    def __init__(self, name, energy):\n        self.name = name\n        self.energy = 0\n\nlead = Scout(lead_name, lead_energy)\nscout = Scout(scout_name, scout_energy)\nprint(lead.name, lead.energy)\nprint(scout.name, scout.energy)',
    "field_charge": 'class Scout:\n    def __init__(self, energy):\n        self.energy = energy\n\n    def charge(self, amount):\n        pass\n\npartner = Scout(initial_energy)\npartner.charge(charge_gain)\nprint(partner.energy)',
    "forest_battle": BATTLE_SEED,
    "signal_status": 'import camp_requests\n\nresponse = camp_requests.get(node_url, timeout=1)\nprint(response.text)',
    "signal_data": 'import camp_requests\n\nresponse = camp_requests.get(node_url, timeout=1)\ndata = response.json()\nprint(data["station"])',
    "signal_retry": 'import camp_requests\n\ntry:\n    response = camp_requests.get(node_url, timeout=1)\n    print(response.json()["message"])\nexcept camp_requests.Timeout:\n    print("没有收到")',
    "relay_messages": 'import camp_requests\n\nfor url in node_urls:\n    response = camp_requests.get(url, timeout=1)\n    data = response.json()\n    print(data["station"])',
    "temperature_mean": 'import statistics\n\nprint(temperatures[0])',
    "temperature_span": 'print(temperatures[-1] - temperatures[0])',
    "rain_table": 'import csv\n\ntotal = 0\nwith open(data_path, encoding="utf-8", newline="") as file:\n    for row in csv.DictReader(file):\n        pass\nprint(total)',
    "water_plan": 'for rain in rainfall:\n    print(daily_need)',
    "guide_data": 'import json\n\ndata = {"camp": camp_name, "message": welcome}\nprint(data)',
    "route_desk": 'def route(path):\n    if path == "/":\n        return welcome\n    return "没有这个入口"\n\nprint(route(request_path))',
    "wsgi_gate": 'import camp_web\n\ndef app(environ, start_response):\n    start_response("200 OK", [("Content-Type", "text/plain; charset=utf-8")])\n    return ["等待开门".encode("utf-8")]\n\nresponse = camp_web.request(app, "/")\nprint(response.status_code)\nprint(response.text)',
    "camp_guide": GUIDE_SEED,
    "rack_count": 'print(tools)\nprint(needed == tools)',
    "trail_cut": 'print(stops[start])',
    "date_tag": 'print(date_text[4:6])\nprint(date_text[8])',
    "stock_note": 'print(item_name + "：" + quantity + "件")',
    "pack_change": 'print(pack.append(arrived))\npack.remove(used)',
    "light_pick": 'print(weights[:take])\nprint(weights)',
    "waypoint": 'pair = [east, north]\nprint(pair)\nprint(pair[0])',
    "route_check": 'route = stops\nprint(len(route))\nprint(needed in route)\nprint(route[-2:])',
    "route_join": 'route = tuple(stops)\nprint(route + (branch))\nprint(route)',
    "shift_swap": 'lead = first_name\nscout = second_name\nlead = scout\nscout = lead\nprint(lead)\nprint(scout)',
    "draft_route": 'route = tuple(stops)\nroute[change_index] = replacement\nprint(route)\nprint(route)',
    "unique_tags": 'tags = labels\nprint(tags)\nprint(len(tags))\nprint(wanted in tags)',
    "arrival_log": 'tags = set(stock)\ntags.add(single)\ntags.add(batch)\nprint(tags)',
    "checkout_log": 'tags = set(stock)\ntags.remove(sent)\ntags.remove(optional)\nprint(tags)',
    "shared_needs": 'left = set(team_a)\nright = set(team_b)\nprint(left)\nprint(right)',
    "gap_check": 'left = set(needed)\nright = set(available)\nprint(right - left)\nprint(left & right)',
    "expedition_kit": 'stock = set(available)\nneeds = set(required)\nbanned = set(forbidden)\nprint(needs == stock)\nprint(stock == needs)\nprint(stock in banned)\nprint(stock - needs)',
    "type_desk": 'print(value)\nprint(items)',
    "cast_labels": 'print(count_text)\nprint(weight_text)',
    "truth_labels": 'print(count)\nprint(items)',
    "share_measure": 'print(total // people)',
    "crate_divide": 'print(total / size)\nprint(size)',
    "power_check": 'print(base * exponent)\nprint(offset)',
    "charge_update": 'charge += gain\nprint(charge)',
    "daily_total": 'print(len(readings))\nprint(max(readings))',
    "weather_branch": 'if temperature < 20:\n    print("凉爽")\nelse:\n    print("温暖")',
    "gate_logic": 'if ready:\n    print("出发")\nelse:\n    print("等待")',
    "warning_logic": 'if smoke and alarm:\n    print("巡检")\nelse:\n    print("安静")',
    "route_choice": 'print("山路")\nprint(fuel)',
    "index_route": 'for item in items:\n    print(item)',
    "paired_route": 'for name in names:\n    print(name)',
    "skip_stops": 'for stop in stops:\n    print(stop)',
    "first_marker": 'for i in range(len(items)):\n    if items[i] == wanted:\n        print(i)',
    "grid_patrol": 'for row in range(rows):\n    print(row, columns)',
    "swap_posts": 'work = list(items)\nwork[a] = work[b]\nprint(work)\nprint(items)',
    "rescue_return": 'def first_ready(values, limit):\n    for value in values:\n        return -1\n    return -1\nprint(first_ready(items, threshold))',
    "compare_first": 'print(items[0] == wanted)',
    "linear_position": 'def find(values, target):\n    for i in range(len(values)):\n        if values[i] != target:\n            return i\n    return -1\nprint(find(items, wanted))',
    "linear_cost": 'print(-1)\nprint(len(items))',
    "adjacent_swap": 'work = list(items)\nif work[0] > work[1]:\n    work[0] = work[1]\nprint(work)',
    "bubble_pass": 'work = list(items)\nfor i in range(len(work) - 1):\n    if work[i] < work[i + 1]:\n        work[i], work[i + 1] = work[i + 1], work[i]\nprint(work)',
    "bubble_peak": 'print(items)\nprint(items[-1])',
    "bubble_rounds": 'work = list(items)\nfor i in range(len(work) - 1):\n    if work[i] > work[i + 1]:\n        work[i], work[i + 1] = work[i + 1], work[i]\nprint(work)',
    "bubble_stop": 'work = list(items)\nchanged = False\nfor end in range(len(work) - 1, 0, -1):\n    if not changed:\n        break\nprint(work)',
    "bubble_count": 'print(items)\nprint(0)',
    "minimum_position": 'best = 0\nfor i in range(len(items)):\n    if items[i] > items[best]:\n        best = i\nprint(best)',
    "selection_place": 'work = list(items)\nprint(work)',
    "selection_rounds": 'work = list(items)\nprint(work)',
    "prefix_insert": 'work = list(items)\nif len(work) > 1:\n    work[1] = work[0]\nprint(work)',
    "shift_gap": 'work = list(items)\nprint(work)',
    "insertion_rounds": 'work = list(items)\nprint(work)',
    "insertion_transfer": '# 独立写出插入排序和逐趟输出\npass',
    "sorted_gate": 'print(True)',
    "middle_window": 'left = 0\nright = len(items)\nprint(left, (left + right) / 2, right)',
    "halve_window": 'left = 0\nright = len(items) - 1\nprint(left, right)',
    "binary_trace": 'def search(values, target):\n    left = 0\n    right = len(values) - 1\n    while left < right:\n        mid = (left + right) // 2\n        print(left, mid, right)\n        return -1\n    return -1\nprint(search(items, wanted))',
    "binary_edges": '# 自行定义查找函数并打印实际窗口\npass',
    "binary_cost": 'print(-1)\nprint(len(items))\nprint(0)',
    "convert_readings": 'centimeters = []\nfor length in lengths:\n    centimeters.append(length * 100)\nprint(centimeters)',
    "filter_readings": 'alerts = [level for level in readings]\nprint(alerts)',
    "flatten_batches": 'batches = [first_batch, second_batch, third_batch]\nprint([batch for batch in batches])',
    "order_labels": 'print(sorted(labels))',
    "repair_syntax": "# 错误示例：total = quantity × price\n# 错误示例：note = '维修完成\n# 修正后取消注释，并输出目标元组。\nprint(None)",
    **dict.fromkeys((
        "complex_meter", "container_shapes", "coordinate_distance",
        "identifier_gate", "cast_workbench", "minimum_arguments",
        "augmented_arithmetic", "augmented_bits", "comparison_board",
        "identity_and_membership", "formula_models", "string_literals",
        "format_styles", "string_unpack", "string_steps",
        "text_case_methods", "count_and_edges", "find_and_index",
        "tab_columns", "letter_predicates", "numeric_unicode",
        "join_strip_replace", "list_construction", "list_star_and_step",
        "insert_and_pop", "list_delete_clear", "list_copy_alias",
        "list_join_methods", "list_count_index", "list_inplace_order",
        "median_partition", "tuple_methods", "tuple_unpack_delete",
        "set_lifecycle", "set_union_intersection", "set_relations_differences",
        "unique_word_kinds", "dictionary_record", "dictionary_get_membership",
        "dictionary_pop_del", "dictionary_popitem_clear", "dictionary_views",
        "dictionary_shallow_copy", "guarded_collection_update", "while_control_else",
        "for_iterable_shapes", "range_directions", "loop_filter_reverse",
        "function_return_types", "function_argument_binding", "function_varargs",
        "function_kwargs", "collection_function_contract", "collection_edit_function",
        "factorial_prime_functions", "quadratic_function", "statistics_functions",
        "statistics_module", "math_module_tools", "string_character_pools",
        "random_range_contract", "shuffle_sample_contract", "combined_comprehension",
        "comprehension_record_shapes", "nested_unpack_powers", "lambda_multiple_arguments",
        "function_objects", "closure_factories", "decorator_manual_syntax",
        "decorator_order", "decorator_forward_arguments", "map_iterators",
        "filter_predicates", "reduce_accumulator", "functional_pipeline",
        "group_and_rank_records",
    ), VALUES_STARTER),
    "dataset_topn_functions": "countries = [{'name': 'Afghanistan', 'population': 27657145, 'languages': ['Pashto', 'Uzbek', 'Turkmen']}, {'name': 'Åland Islands', 'population': 28875, 'languages': ['Swedish']}, {'name': 'Albania', 'population': 2886026, 'languages': ['Albanian']}, {'name': 'Algeria', 'population': 40400000, 'languages': ['Arabic']}, {'name': 'American Samoa', 'population': 57100, 'languages': ['English', 'Samoan']}, {'name': 'Andorra', 'population': 78014, 'languages': ['Catalan']}, {'name': 'Angola', 'population': 25868000, 'languages': ['Portuguese']}, {'name': 'Anguilla', 'population': 13452, 'languages': ['English']}, {'name': 'Antarctica', 'population': 1000, 'languages': ['English', 'Russian']}, {'name': 'Antigua and Barbuda', 'population': 86295, 'languages': ['English']}, {'name': 'Argentina', 'population': 43590400, 'languages': ['Spanish', 'Guaraní']}, {'name': 'Armenia', 'population': 2994400, 'languages': ['Armenian', 'Russian']}]\n# 实现两个返回报告数据的函数，再使用 n 和 empty。\nprint(None)",
    **dict.fromkeys((
        "repair_syntax_names", "repair_lookup_errors", "repair_value_errors",
        "repair_import_errors", "clock_components", "parse_schedule",
        "date_time_parts", "duration_arithmetic", "exception_type_dispatch",
        "exception_event_flow", "starred_manifest", "keyword_dispatch",
        "regex_signal_locations", "regex_pattern_boundaries", "regex_distance_report",
        "regex_cleanup_frequency", "instance_defaults_isolation", "inheritance_dispatch",
        "statistics_class_report", "person_account_ledger",
    ), RESULT_STARTER),
}
