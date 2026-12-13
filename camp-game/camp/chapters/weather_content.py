"""气象站先读图与数据，再写可以换批次使用的规则。"""
import csv
from ..course_environment import RUNTIME_ROOT

LESSONS = {
    "temperature_mean": {
        "id": "temperature_mean", "name": "温度记录台", "label": "山坡气象站", "chapter": 9, "number": "31",
        "title": "用平均值概括这几天", "description": "一组温度有高有低。平均值把每个记录都考虑进去，不是只拿第一天代表整个时段。",
        "clue": "statistics.mean计算平均值；也可以用总和除以数量。图上每个点都来自当前temperatures输入。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "打印temperatures中全部温度的平均值。可以调用statistics.mean，或自己用总和与数量计算；20和20.0都认可。",
        "syntax": [
            {"code": "statistics.mean", "text": "标准库 statistics 中的函数，接收一组数，给出算术平均值。空数据没有平均值，会引发 StatisticsError。"},
            {"code": "sum 与 len", "text": "sum 汇总数值，len 统计条目个数，包括重复项。普通除法保留小数部分。"}
        ],
        "hints": [
            "数据里每一天对结果都有影响。",
            "相同的读数出现两次，计算时也要分别计入。",
            "如果所有温度都一样，平均值应该等于其中任何一个。"
        ],
        "activate": "启用平均温度表", "done": "平均值有了，但它不会告诉你最热和最冷相差多少。", "concept": "你学会了：用整组数据计算平均值",
        "reference": "Chinese/24_statistics_cn.md", "reference_title": "第 24 天 · 统计",
        "roles": {"temperatures": "连续几天的气温，单位摄氏度"},
        "scenarios": [{"label": "平稳升温", "inputs": {"temperatures": [18, 20, 22]}}, {"label": "冷热变化", "inputs": {"temperatures": [10, 16, 22, 24]}}, {"label": "较冷时段", "inputs": {"temperatures": [-2, 4, 7]}}]
    },
    "temperature_span": {
        "id": "temperature_span", "name": "冷热对照架", "label": "山坡气象站", "chapter": 9, "number": "32",
        "title": "平均值之外，还要看波动", "description": "平均温度相近的两周，冷热变化可能很不同。用最高值减最低值，看看这批记录的范围。",
        "clue": "max和min分别取最高、最低数值。数据顺序不是保证，第一项不一定最低，最后一项也不一定最高。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "打印最高温与最低温之差。当前列表不一定排序，换一批记录仍要成立。",
        "syntax": [
            {"code": "max 与 min", "text": "传入一组可比较的值时，它们分别返回最大值和最小值。两者都不改变原来的排列。"},
            {"code": "索引与极值", "text": "索引只表达位置，不能说明大小。负数也参加比较，只有一个数时两个极值相同。"}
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
        "title": "一行行读完这张表", "description": "CSV的第一行是列名，后面每行是一条记录。DictReader会把每行变成字典，但单元格内容仍是文字。",
        "clue": "读取rainfall列之后，用int转成整数再累加。不要拼接数字文字，也不要把temperature列当作降雨量。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "用 csv 模块读取 data_path 指向的 UTF-8 表格，把每行 rainfall 转成整数并累计，最后只打印总降雨量。",
        "syntax": [
            {"code": "csv.DictReader", "text": "接收打开的文本文件，通常用第一行作为列名。读取 CSV 时可为 open 指定 newline 为空字符串，由 csv 模块识别行尾。"},
            {"code": "行与列", "text": "迭代读取器时每轮得到一行字典，键来自表头，普通单元格的值是 str。int 可以把整数形式的字符串转换成数值。"},
            {"code": "累加器", "text": "循环外定义的变量可跨轮保留值。增强赋值 += 会把加法结果写回原位置。"}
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
        "title": "让数据改变每天的安排", "description": "每天的需水量固定，降雨可以抵掉一部分。雨已经足够时就不再补水，不能出现负数供水。",
        "clue": "逐日计算daily_need减rain，最低是0。数据只决定这批安排，不是对真实未来天气作预测。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "按rainfall顺序逐行打印补水量：每日需求daily_need减当天降雨，结果最低为0。",
        "syntax": [
            {"code": "for 与数值", "text": "在列表上迭代时，每轮拿到一个元素。循环外定义的固定值在各轮都能读取。"},
            {"code": "max · 下限", "text": "max 返回几个候选数中最大的一个。给数值设置下限时，低于下限的结果会被截到边界。"}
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
