"""用于识别旧存档中从未改动的练习代码。"""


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
}
