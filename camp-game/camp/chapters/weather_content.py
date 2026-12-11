"""气象站先读图与数据，再写可以换批次使用的规则。"""
import csv
from ..course_environment import RUNTIME_ROOT

LESSONS = {
    "temperature_mean": {
        "id": "temperature_mean", "name": "温度记录台", "label": "山坡气象站", "chapter": 9, "number": "31",
        "title": "用平均值概括这几天", "description": "一组温度有高有低。平均值把每个记录都考虑进去，不是只拿第一天代表整个时段。",
        "clue": "statistics.mean计算平均值；也可以用总和除以数量。图上每个点都来自当前temperatures输入。",
        "materials": [], "scaffold": "modify", "seed": 'import statistics\n\nprint(temperatures[0])',
        "goal": "打印temperatures中全部温度的平均值。可以调用statistics.mean，或自己用总和与数量计算；20和20.0都认可。",
        "syntax": [{"code": "statistics.mean(values)", "text": "传入一组数字，返回它们的平均值。"}, {"code": "sum(values) / len(values)", "text": "也可以用总和除以数据个数。"}],
        "hints": ["第一天有时比平均值高，有时更低。这里需要考虑整批数据。", "把整个temperatures列表交给mean，不要只取索引0的那一项。", '另一组步数：\nimport statistics\nsteps = [3000, 5000, 4000]\nprint(statistics.mean(steps))\n平均值来自全部记录。'],
        "activate": "启用平均温度表", "done": "平均值有了，但它不会告诉你最热和最冷相差多少。", "concept": "你学会了：用整组数据计算平均值",
        "reference": "Chinese/24_statistics_cn.md", "reference_title": "第 24 天 · 统计",
        "roles": {"temperatures": "连续几天的气温，单位摄氏度"},
        "scenarios": [{"label": "平稳升温", "inputs": {"temperatures": [18, 20, 22]}}, {"label": "冷热变化", "inputs": {"temperatures": [10, 16, 22, 24]}}, {"label": "较冷时段", "inputs": {"temperatures": [-2, 4, 7]}}]
    },
    "temperature_span": {
        "id": "temperature_span", "name": "冷热对照架", "label": "山坡气象站", "chapter": 9, "number": "32",
        "title": "平均值之外，还要看波动", "description": "平均温度相近的两周，冷热变化可能很不同。用最高值减最低值，看看这批记录的范围。",
        "clue": "max和min分别取最高、最低数值。数据顺序不是保证，第一项不一定最低，最后一项也不一定最高。",
        "materials": [], "scaffold": "modify", "seed": 'print(temperatures[-1] - temperatures[0])',
        "goal": "打印最高温与最低温之差。当前列表不一定排序，换一批记录仍要成立。",
        "syntax": [{"code": "max(values)", "text": "从整组数据找最大值。"}, {"code": "min(values)", "text": "从整组数据找最小值；不受排列顺序影响。"}],
        "hints": ["比较第二组记录：最高温和最低温真的在列表两端吗？", "先找max(temperatures)和min(temperatures)，再求差。", '另一组风速：\nspeeds = [5, 2, 8, 4]\nprint(max(speeds) - min(speeds))\n排列顺序不影响范围。'],
        "activate": "接好冷热对照架", "done": "你既能看平均，也能看变化范围。下一步从表格里整理降雨记录。", "concept": "你学会了：用最大值和最小值描述变化范围",
        "reference": "Chinese/24_statistics_cn.md", "reference_title": "第 24 天 · 统计",
        "roles": {"temperatures": "未排序的逐日温度记录"},
        "scenarios": [{"label": "温和一周", "inputs": {"temperatures": [18, 20, 22]}}, {"label": "高低在中间", "inputs": {"temperatures": [18, 26, 12, 20]}}, {"label": "经过冰点", "inputs": {"temperatures": [2, -4, 5, 1]}}]
    },
    "rain_table": {
        "id": "rain_table", "name": "雨量表格柜", "label": "山坡气象站", "chapter": 9, "number": "33",
        "title": "一行行读完这张表", "description": "CSV的第一行是列名，后面每行是一条记录。DictReader会把每行变成字典，但单元格内容仍是文字。",
        "clue": "读取rainfall列之后，用int转成整数再累加。不要拼接数字文字，也不要把temperature列当作降雨量。",
        "materials": [], "scaffold": "complete", "seed": 'import csv\n\ntotal = 0\nwith open(data_path, encoding="utf-8", newline="") as file:\n    for row in csv.DictReader(file):\n        pass\nprint(total)',
        "goal": "读取公开CSV中每行的rainfall，转换为整数并累计，最后只打印总降雨量。表格原件和曲线都在左侧。",
        "syntax": [{"code": "for row in csv.DictReader(file):", "text": "每轮得到一行字典，键来自表头。"}, {"code": 'count = int(row["count"])', "text": "CSV单元格是文字，数值运算前显式转换。"}],
        "hints": ["total一直是0，因为循环中的pass还没有把这一行加入累计。", "取row[\"rainfall\"]，用int转换，再加到total；最终print应留在循环外。", '另一张库存表：\ntotal = 0\nfor row in csv.DictReader(file):\n    total += int(row["count"])\nprint(total)\n换成这里需要的列名。'],
        "activate": "整理雨量记录", "done": "表格里的降雨都计入了。可以据此安排每日还要补多少水。", "concept": "你学会了：CSV按行读取，文字数值转换后再累计",
        "reference": "Chinese/19_file_handling_cn.md", "reference_title": "第 19 天 · 文件与CSV",
        "roles": {"data_path": "只读CSV路径，列为day、temperature、rainfall"},
        "scenarios": [{"label": "晴天记录", "inputs": {"data_path": "/course/weather/clear.csv"}}, {"label": "雨天记录", "inputs": {"data_path": "/course/weather/rainy.csv"}}, {"label": "晴雨交替", "inputs": {"data_path": "/course/weather/mixed.csv"}}]
    },
    "water_plan": {
        "id": "water_plan", "name": "供水安排板", "label": "山坡气象站", "chapter": 9, "number": "34",
        "title": "让数据改变每天的安排", "description": "每天的需水量固定，降雨可以抵掉一部分。雨已经足够时就不再补水，不能出现负数供水。",
        "clue": "逐日计算daily_need减rain，最低是0。数据只决定这批安排，不是对真实未来天气作预测。",
        "materials": [], "scaffold": "modify", "seed": 'for rain in rainfall:\n    print(daily_need)',
        "goal": "按rainfall顺序逐行打印补水量：每日需求daily_need减当天降雨，结果最低为0。",
        "syntax": [{"code": "max(0, need - supplied)", "text": "把不足量限制为非负数，已经足够时返回0。"}],
        "hints": ["目前每天都补同样的水，等于没有使用降雨数据。", "每一轮用当天rain抵扣daily_need，再把负数限制到0。", '另一处补货：\nfor arrived in deliveries:\n    print(max(0, target - arrived))\n已到货量足够时，不再补货。'],
        "activate": "启用气象供水安排", "done": "岸上供水安排已记下。气象员说船明早能从东岸靠过去，阿岚去广场安排接应。", "concept": "你学会了：把数据、循环和边界条件组合成安排规则",
        "reference": "Chinese/24_statistics_cn.md", "reference_title": "第 24 天 · 数据与判断",
        "roles": {"rainfall": "按天排列的降雨量", "daily_need": "每天需要的水量，与降雨使用同一计量单位"},
        "scenarios": [{"label": "渐渐有雨", "inputs": {"rainfall": [0, 8, 15], "daily_need": 10}}, {"label": "需求较少", "inputs": {"rainfall": [3, 0, 6], "daily_need": 5}}, {"label": "雨水充足", "inputs": {"rainfall": [12, 10, 18], "daily_need": 10}}]
    }
}

for _scenario in LESSONS["rain_table"]["scenarios"]:
    _path = RUNTIME_ROOT / "course" / _scenario["inputs"]["data_path"].removeprefix("/course/")
    _scenario["preview"] = _path.read_text(encoding="utf-8").strip()
    with _path.open(encoding="utf-8", newline="") as _source:
        _scenario["chart"] = [int(_row["rainfall"]) for _row in csv.DictReader(_source)]
