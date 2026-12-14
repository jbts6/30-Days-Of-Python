"""气象站先读图与数据，再写可以换批次使用的规则。"""
import csv
from ..course_environment import RUNTIME_ROOT

LESSONS = {
    "temperature_mean": {
        "id": "temperature_mean", "name": "温度记录台", "label": "山坡气象站", "chapter": 9, "number": "31",
        "title": "算算这几天的平均气温", "description": "有的日子冷，有的日子热。把每天的温度都算进去，看看这几天平均有多少度。",
        "clue": "temperatures 是一个列表。sum 和 len 是 Python 的内置函数，不是列表的方法。把列表放进函数的括号里就能用。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "打印 temperatures 里所有读数的平均值。可以用内置函数 sum 和 len 自己算，也可以用 statistics 模块里的 mean。输出 20 或 20.0 都算对。",
        "syntax": [
            {"code": "sum(temperatures) · 内置函数", "text": "把列表里的数加起来，不用导入。比如 sum([18, 20, 22]) 得到 60。"},
            {"code": "len(temperatures) · 内置函数", "text": "返回记录的总条数，重复的读数也算。对比一下，temperatures.count(20) 是列表方法，只数有几天是 20 度。"},
            {"code": "statistics.mean(temperatures) · 模块函数", "text": "想直接算出平均值，先写 import statistics。点号前的 statistics 是模块名，后面的 mean 是这个模块里的函数。"}
        ],
        "hints": [
            "假如三天的气温加起来是 60 度，平均每天是多少度？",
            "sum 和 len 都是内置函数，不用在列表名后面加点。像 sum(temperatures) 这样，把列表交给函数。",
            "用总和除以记录条数时，记得用 / 保留小数。也可以先写 import statistics，再调用模块里的 mean。"
        ],
        "activate": "启用平均温度表", "done": "平均值有了，但它不会告诉你最热和最冷相差多少。", "concept": "你学会了：用整组数据计算平均值",
        "reference": "Chinese/24_statistics_cn.md", "reference_title": "第 24 天 · 统计",
        "roles": {"temperatures": "连续几天的气温，单位摄氏度"},
        "scenarios": [{"label": "平稳升温", "inputs": {"temperatures": [18, 20, 22]}}, {"label": "冷热变化", "inputs": {"temperatures": [10, 16, 22, 24]}}, {"label": "较冷时段", "inputs": {"temperatures": [-2, 4, 7]}}]
    },
    "temperature_span": {
        "id": "temperature_span", "name": "冷热对照架", "label": "山坡气象站", "chapter": 9, "number": "32",
        "title": "最冷和最暖差几度？", "description": "两周的平均气温可能一样，一周却比另一周冷得多、热得也多。找出最高温和最低温，算算差了几度。",
        "clue": "和上一关的 sum 一样，max 和 min 也都是内置函数。把整份气温列表交给它们，不用先排序。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "打印最高温与最低温之差。当前列表不一定排序，换一批记录仍要成立。",
        "syntax": [
            {"code": "max(temperatures) · 内置函数", "text": "在整份列表里找最高温。最暖的那天可能在中间，不能只看最后一条。"},
            {"code": "min(temperatures) · 内置函数", "text": "找最低温。比如 min([-2, -5, -1]) 得到 -5。只有一天的记录时，最高温和最低温相同。"}
        ],
        "hints": [
            "最高温可能出现在一周中间。",
            "把同一批记录打乱顺序，跨度会改变吗？",
            "用一组全是负数的记录核对大小关系，再想想只有一项时跨度是多少。"
        ],
        "activate": "接好冷热对照架", "done": "你既能看平均，也能看变化范围。下一步从表格里整理降雨记录。", "concept": "你学会了：用最大值和最小值描述变化范围",
        "reference": "Chinese/24_statistics_cn.md", "reference_title": "第 24 天 · 统计",
        "roles": {"temperatures": "未排序的逐日温度记录"},
        "scenarios": [{"label": "温和一周", "inputs": {"temperatures": [18, 20, 22]}}, {"label": "高低在中间", "inputs": {"temperatures": [18, 26, 12, 20]}}, {"label": "经过冰点", "inputs": {"temperatures": [2, -4, 5, 1]}}]
    },
    "rain_table": {
        "id": "rain_table", "name": "雨量表格柜", "label": "山坡气象站", "chapter": 9, "number": "33",
        "title": "这几天一共下了多少雨？", "description": "雨量表第一行写的是列名。往下每行记了一天的雨量，读出来还是文字，得先转成数字才能相加。",
        "clue": "表格里的 rainfall 读出来是文字。用 int 把它转成整数，再加进总雨量里。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "用 csv 模块读取 data_path 指向的 UTF-8 表格，把每行 rainfall 转成整数并累计，最后只打印总降雨量。",
        "syntax": [
            {"code": "open(data_path, encoding='utf-8', newline='')", "text": "open 是内置函数。用 with 打开文件，在 as 后给它起个名字，比如 source。这里让 csv 模块来处理换行。"},
            {"code": "csv.DictReader(source) · 模块里的类", "text": "先写 import csv。传给 DictReader 的是打开的文件，不是路径。用 for 逐行读取，每行都是字典，键就是表头里的列名。"},
            {"code": "int('12') · 内置类型", "text": "把文字 '12' 转成整数 12，不用导入。每读一行，就用 += 把转换后的雨量加到总数里。"}
        ],
        "hints": [
            "先找表头，确认需要统计哪一列。",
            "读到的单元格看起来像数字，它实际的类型是什么？",
            "如果输出有很多行，检查输出动作与遍历的缩进关系。"
        ],
        "activate": "整理雨量记录", "done": "表格里的降雨都计入了。可以据此安排每日还要补多少水。", "concept": "你学会了：CSV按行读取，文字数值转换后再累计",
        "reference": "Chinese/19_file_handling_cn.md", "reference_title": "第 19 天 · 文件与CSV",
        "roles": {"data_path": "只读CSV路径，列为day、temperature、rainfall"},
        "scenarios": [{"label": "晴天记录", "inputs": {"data_path": "/course/weather/clear.csv"}}, {"label": "雨天记录", "inputs": {"data_path": "/course/weather/rainy.csv"}}, {"label": "晴雨交替", "inputs": {"data_path": "/course/weather/mixed.csv"}}]
    },
    "water_plan": {
        "id": "water_plan", "name": "供水安排板", "label": "山坡气象站", "chapter": 9, "number": "34",
        "title": "列一张每天的浇水单", "description": "下多少雨，就少浇多少水。要是当天的雨已经够了，补水量就记作 0。",
        "clue": "如果雨下得比当天需要的水还多，就不用补水了。想想怎么用 max 让结果最低为 0。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "按 rainfall 的顺序，每天打印一行补水量。用每日需水量 daily_need 减去当天的雨量，够用就打印 0。",
        "syntax": [
            {"code": "for 与数值", "text": "在列表上迭代时，每轮拿到一个元素。循环外定义的固定值在各轮都能读取。"},
            {"code": "max(0, -3) · 内置函数", "text": "除了传入整个列表，也可以直接给 max 两个数。它会选较大的那个，所以这里得到 0。"}
        ],
        "hints": [
            "每天的降雨只影响当天需要补的水。",
            "比较无雨、恰好够用和雨水过量这三种情况。",
            "雨量再大也不能把多出的部分记成负的补水量。核对每一天都有一行。"
        ],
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
