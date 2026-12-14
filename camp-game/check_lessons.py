"""在独立容器中核验课程种子与补全代码，不读写玩家存档。"""
import argparse
import threading
import uuid

from camp.catalog import LESSONS
from camp.chapters import CHAPTERS, chapter_of
from camp.progress import judge
from camp.runner import DockerRunner
from camp.retired_starters import GUIDE_SEED
from container_solutions import SOLUTIONS as CONTAINER_SOLUTIONS
from progression_solutions import SOLUTIONS as PROGRESSION_SOLUTIONS

SOLUTIONS = {
    "robot": 'print("小灯，一起出发吧")',
    "lamp": "battery_a = 2\nbattery_b = 3\npower = battery_a + battery_b\nprint(power)",
    "radio": 'camp_name = "微光营地"\nprint("欢迎来到" + camp_name + "！")',
    "water": "print(water_level < 50)",
    "irrigation": 'if water_level < 50:\n    print("浇水")',
    "shade": 'if temperature > 30:\n    print("展开")\nelse:\n    print("收起")',
    "route": "print(checkpoints[start_index])",
    "patrol": "for point in checkpoints:\n    print(point)",
    "gates": "for gate in range(1, gate_count + 1):\n    print(gate)",
    "reservoir": "water = initial_water\nwhile water < target_water:\n    water = water + flow\n    print(water)",
    "parcel_label": 'print("给" + visitor_name.strip() + "的补给")',
    "stockroom": "print(stock[requested_item])",
    "packing": "stock[requested_item] = stock[requested_item] - quantity\nprint(stock[requested_item])",
    "handover": "for item in manifest:\n    print(item, manifest[item])",
    "routine": 'def inspect_device():\n    print(device_name + "：检查完成")\n\ninspect_device()\ninspect_device()',
    "calibration": 'def calibrate(part):\n    print(part + "：校准完成")\n\ncalibrate(part_name)\ncalibrate(spare_name)',
    "parts_cost": 'def parts_needed(count):\n    return count * 2\n\nprint(parts_needed(damaged) + reserve)',
    "measuring": 'import math\n\nprint(math.ceil(length / segment))',
    "logbook": 'with open(record_path, encoding="utf-8") as record:\n    print(record.readline().strip())',
    "station_record": 'import json\nwith open(record_path, encoding="utf-8") as record:\n    data = json.load(record)\nprint(data["station"] + "：" + data["route"])',
    "date_trail": 'from datetime import date\nstart = date.fromisoformat(first_seen)\nend = date.fromisoformat(last_seen)\nprint((end - start).days)',
    "record_repair": 'import json\ntry:\n    data = json.loads(raw_record)\n    print(data["station"])\nexcept json.JSONDecodeError:\n    print("记录损坏")',
    "blueprint": 'class Scout:\n    def __init__(self, name):\n        self.name = name\npartner = Scout(partner_name)\nprint(partner.name)',
    "buddy_battery": 'class Scout:\n    def __init__(self, name, energy):\n        self.name = name\n        self.energy = energy\nlead = Scout(lead_name, lead_energy)\nscout = Scout(scout_name, scout_energy)\nprint(lead.name, lead.energy)\nprint(scout.name, scout.energy)',
    "field_charge": 'class Scout:\n    def __init__(self, energy):\n        self.energy = energy\n    def charge(self, amount):\n        self.energy += amount\npartner = Scout(initial_energy)\npartner.charge(charge_gain)\nprint(partner.energy)',
    "forest_battle": """class Bot:
    def __init__(self, guard, guard_gain, power):
        self.guard = guard
        self.guard_gain = guard_gain
        self.power = power

    def defend(self):
        self.guard += self.guard_gain

    def strike(self, god):
        god.barrier = max(0, god.barrier - self.power)
        self.guard -= god.retaliation


class Guardian:
    def __init__(self, barrier, retaliation):
        self.barrier = barrier
        self.retaliation = retaliation""",
    "signal_status": 'import camp_requests\nresponse = camp_requests.get(node_url, timeout=1)\nprint(response.status_code)',
    "signal_data": 'import camp_requests\nresponse = camp_requests.get(node_url, timeout=1)\nprint(response.json()["temperature"])',
    "signal_retry": 'import camp_requests\ntry:\n    response = camp_requests.get(node_url, timeout=1)\nexcept camp_requests.Timeout:\n    response = camp_requests.get(node_url, timeout=1)\nprint(response.json()["message"])',
    "relay_messages": 'import camp_requests\nfor url in node_urls:\n    response = camp_requests.get(url, timeout=1)\n    data = response.json()\n    print(data["station"] + "：" + data["message"])',
    "temperature_mean": 'import statistics\nprint(statistics.mean(temperatures))',
    "temperature_span": 'print(max(temperatures) - min(temperatures))',
    "rain_table": 'import csv\ntotal = 0\nwith open(data_path, encoding="utf-8", newline="") as file:\n    for row in csv.DictReader(file):\n        total += int(row["rainfall"])\nprint(total)',
    "water_plan": 'for rain in rainfall:\n    print(max(0, daily_need - rain))',
    "guide_data": 'import json\ndata = {"camp": camp_name, "message": welcome}\nprint(json.dumps(data, ensure_ascii=False))',
    "route_desk": 'def route(path):\n    if path == "/":\n        return welcome\n    if path == "/water":\n        return "水渠通畅"\n    return "没有这个入口"\nprint(route(request_path))',
    "wsgi_gate": 'import camp_web\ndef app(environ, start_response):\n    start_response("200 OK", [("Content-Type", "text/plain; charset=utf-8")])\n    return [message.encode("utf-8")]\nresponse = camp_web.request(app, "/")\nprint(response.status_code)\nprint(response.text)',
    "camp_guide": GUIDE_SEED.replace('"theme": theme}', '"theme": theme, "message": guide_message}').replace('"ready": False', '"ready": True').replace('else:\n        status = "200 OK"', 'else:\n        status = "404 Not Found"'),
    "convert_readings": "print([length * 100 for length in lengths])",
    "filter_readings": "print([level for level in readings if level >= limit])",
    "flatten_batches": "batches = [first_batch, second_batch, third_batch]\nprint([number for batch in batches for number in batch])",
    "order_labels": "print(sorted(labels, key=lambda label: len(label.strip())))",
}


SOLUTIONS.update(CONTAINER_SOLUTIONS)
SOLUTIONS.update(PROGRESSION_SOLUTIONS)
from camp.curriculum import reference_solutions
SOLUTIONS.update(reference_solutions())

def check_program(runner, target, code, require_success=True):
    """返回真实执行后的目标判断和原因。"""
    chapter = chapter_of(target)
    conditions = chapter.initial_state()
    if "prediction" in conditions:
        conditions["prediction"] = conditions["water_level"] < 50
    result, experiment = chapter.run(runner, target, code, conditions, threading.Event())
    passed, reason = chapter.judgement(target, code, result.stdout, experiment)
    allowed = ("succeeded",) if require_success else ("succeeded", "failed")
    assert result.status in allowed, (target, result)
    return passed, reason


def check_lessons(runner, targets=None):
    """逐关确认种子仍需玩家动手，补全后能通过真实 Python 检查。"""
    failures = []
    for target, solution in SOLUTIONS.items():
        if targets and target not in targets:
            continue
        starter = LESSONS[target]["seed"]
        passed, reason = False, "从空白开始编写"
        if starter:
            passed, reason = check_program(runner, target, starter, require_success=False)
        if target != "water" and (passed or not reason):
            failures.append(target + " 的种子不应直接达标，且应说明原因")
        solved, message = check_program(runner, target, solution)
        if not solved:
            failures.append(target + " 补全后仍未达标：" + message)
        print(f"{target}：种子{'达标' if passed else '需修改'}；补全{'通过' if solved else '未通过'}；{reason}")
    assert not failures, "\n".join(failures)


def main():
    """只在显式指定 --docker 时创建本次验收专用容器。"""
    parser = argparse.ArgumentParser(description="营地教学阶梯的真实 Python 验收")
    parser.add_argument("--docker", action="store_true", required=True)
    parser.add_argument("--chapter", choices=tuple(CHAPTERS))
    args = parser.parse_args()
    runner = DockerRunner(scope="lesson-check-" + uuid.uuid4().hex)
    try:
        targets = [key for key in SOLUTIONS if chapter_of(key).id == args.chapter] if args.chapter else None
        check_lessons(runner, targets)
    finally:
        runner.cleanup()


if __name__ == "__main__":
    main()
