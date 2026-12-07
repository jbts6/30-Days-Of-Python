"""档案室课程从看见文件内容走向修复不完整记录。"""
from ..course_environment import RUNTIME_ROOT
LESSONS = {
    "logbook": {
        "id": "logbook", "name": "值班簿", "label": "雨夜档案室", "chapter": 6, "number": "19",
        "title": "从文件里读出线索", "description": "小灯送来的纸箱里有几份值班记录。第一行写着路线，第二行是备注，先读出第一行。",
        "clue": "record_path是文件位置，不是内容。open打开文件，readline读取一行；with结束时会自动关好文件。",
        "materials": [], "scaffold": "modify", "seed": 'with open(record_path, encoding="utf-8") as record:\n    first_line = record.readline()\n\nprint(record_path)',
        "goal": "读取 record_path 指向的UTF-8记录，只打印第一行线索，去掉行末换行。不要打印路径或整份记录。",
        "syntax": [{"code": 'with open("/course/example.txt", encoding="utf-8") as file:', "text": "with管理打开的文件，缩进内可以读取；这里的示例路径不属于当前课例。"}, {"code": "line = file.readline()", "text": "取得一行字符串，通常带有行末换行。"}],
        "hints": ["种子已经读取了第一行。看看最后打印的是文件位置，还是读到的内容。", "first_line保存读取的文字，可以用strip去掉首尾空白，再打印它。", '另一本手册：\nwith open("/course/example.txt", encoding="utf-8") as file:\n    title = file.readline()\nprint(title.strip())\n把这里的变量对应到值班簿。'],
        "activate": "点亮值班簿台灯", "done": "你找到了第一行路线。旁边的站点卡用另一种格式记着更完整的信息。", "concept": "你学会了：文件路径和文件内容不同，读取后才能使用文字",
        "reference": "Chinese/19_file_handling_cn.md", "reference_title": "第 19 天 · 文件处理",
        "roles": {"record_path": "镜像内的只读值班簿路径，第一行是线索"},
        "scenarios": [{"label": "北坡记录", "inputs": {"record_path": "/course/archive/north.txt"}}, {"label": "水渠记录", "inputs": {"record_path": "/course/archive/river.txt"}}, {"label": "山脊记录", "inputs": {"record_path": "/course/archive/ridge.txt"}}]
    },
    "station_record": {
        "id": "station_record", "name": "站点卡盒", "label": "雨夜档案室", "chapter": 6, "number": "20",
        "title": "让记录恢复成有名称的数据", "description": "每张JSON卡都登记了站名和路线。解析之后，它就能像补给站的字典那样按名称读取。",
        "clue": "json.load从文件解析JSON。得到字典后，station和route分别对应站名和路线；JSON文字不是Python字典本身。",
        "materials": [], "scaffold": "modify", "seed": 'import json\n\nwith open(record_path, encoding="utf-8") as record:\n    data = json.load(record)\n\nprint(data["station"])',
        "goal": "解析JSON文件后，打印“站名：路线”，站名取station，路线取route。保留中文冒号，换卡片也能读取。",
        "syntax": [{"code": "import json", "text": "标准库json负责在JSON文字与Python数据之间转换。"}, {"code": 'data = json.loads(\'{"name":"小雨"}\')', "text": "loads解析字符串，load解析打开的文件；得到的数据可以按键读取。"}],
        "hints": ["现在只显示站名。路线已经在同一字典里，找到它对应的键。", "用data里的station和route拼接，中间放中文冒号；不需要重新写死站名。", '另一张人物卡：\nimport json\ncard = json.loads(\'{"name":"小雨","job":"园丁"}\')\nprint(card["name"] + " / " + card["job"])'],
        "activate": "归好站点卡盒", "done": "站点和路线重新对应起来了。时间线还需要确认这些线索相隔了几天。", "concept": "你学会了：解析JSON后像字典一样按键读取结构化记录",
        "reference": "Chinese/19_file_handling_cn.md", "reference_title": "第 19 天 · 文件与JSON",
        "roles": {"record_path": "包含station和route字段的只读JSON卡片"},
        "scenarios": [{"label": "山顶站卡片", "inputs": {"record_path": "/course/archive/station-north.json"}}, {"label": "水渠站卡片", "inputs": {"record_path": "/course/archive/station-river.json"}}, {"label": "山脊站卡片", "inputs": {"record_path": "/course/archive/station-ridge.json"}}]
    },
    "date_trail": {
        "id": "date_trail", "name": "时间线", "label": "雨夜档案室", "chapter": 6, "number": "21",
        "title": "跨过月底，时间仍能算对", "description": "两条记录可能跨月、跨年，甚至经过闰日。只减去日期末尾的数字，遇到月底就会出错。",
        "clue": "date.fromisoformat把年-月-日文字转换成日期。两个日期相减得到时间差，用.days读取天数。",
        "materials": [], "scaffold": "complete", "seed": 'from datetime import date\n\nstart = date.fromisoformat(first_seen)\nend = date.fromisoformat(last_seen)\nprint(0)',
        "goal": "计算从first_seen到last_seen经过的天数。使用解析得到的start和end日期，打印整数天数；覆盖跨年和闰日。",
        "syntax": [{"code": 'date.fromisoformat("2026-05-01")', "text": "把标准格式的文字变成可以计算的日期。"}, {"code": "duration = later - earlier", "text": "日期相减得到时间差；duration.days是间隔天数。"}],
        "hints": ["开始和结束都已解析成日期。想想结束减开始得到什么。", "用end减start得到时间差，再读取days；直接打印时间差会多出英文单位。", '另一段行程：\nfrom datetime import date\nleave = date.fromisoformat("2026-05-30")\narrive = date.fromisoformat("2026-06-02")\nprint((arrive - leave).days)'],
        "activate": "接通档案时间线", "done": "跨月的记录终于能按间隔核对。最后还剩一张被雨水损坏的记录。", "concept": "你学会了：用日期对象处理跨月、跨年与闰日",
        "reference": "Chinese/16_python_datetime.md", "reference_title": "第 16 天 · 日期与时间",
        "roles": {"first_seen": "较早一条记录的日期", "last_seen": "较晚一条记录的日期"},
        "scenarios": [{"label": "普通间隔", "inputs": {"first_seen": "2026-12-01", "last_seen": "2026-12-07"}}, {"label": "跨过年末", "inputs": {"first_seen": "2026-12-31", "last_seen": "2027-01-02"}}, {"label": "经过闰日", "inputs": {"first_seen": "2028-02-28", "last_seen": "2028-03-01"}}]
    },
    "record_repair": {
        "id": "record_repair", "name": "记录修复台", "label": "雨夜档案室", "chapter": 6, "number": "22",
        "title": "读不出来，也要说明原因", "description": "一些JSON记录少了括号。遇到损坏记录时，程序应该说明“记录损坏”，其他记录照常显示站名。",
        "clue": "try放可能出错的操作；对应的except只在这种错误发生时执行。json.JSONDecodeError表示JSON无法解析。",
        "materials": [], "scaffold": "complete", "seed": 'import json\n\ntry:\n    data = json.loads(raw_record)\n    print(data["station"])\nexcept json.JSONDecodeError:\n    print("暂时跳过")',
        "goal": "完整记录打印station站名，损坏JSON打印“记录损坏”。只处理JSON解析错误，不把所有异常都静默跳过。",
        "syntax": [{"code": "try:\n    value = int(text)", "text": "把可能失败的转换放在try内。"}, {"code": 'except ValueError:\n    print("不是整数")', "text": "只捕获预期的错误并说明发生了什么。"}],
        "hints": ["程序已经把正常与损坏记录分开，损坏时的反馈却还不准确。", "JSONDecodeError对应JSON格式损坏；这个分支要给出任务要求的清晰反馈，正常分支继续读取站名。", '另一种输入：\ntry:\n    age = int(text)\n    print(age)\nexcept ValueError:\n    print("年龄格式不正确")\n处理预期错误，保留正常路径。'],
        "activate": "恢复档案室", "done": "记录恢复了，山顶路线清楚了。穿过林间之前，先把旧巡检伙伴修好。", "concept": "你学会了：只捕获预期异常，并给出明确反馈",
        "reference": "Chinese/17_exception_handling_cn.md", "reference_title": "第 17 天 · 异常处理",
        "roles": {"raw_record": "记录原文，可能是完整JSON或损坏文字"},
        "scenarios": [{"label": "完整山顶记录", "inputs": {"raw_record": "{\"station\":\"山顶站\"}"}}, {"label": "被雨水损坏", "inputs": {"raw_record": "{\"station\":"}}, {"label": "完整水渠记录", "inputs": {"raw_record": "{\"station\":\"水渠站\"}"}}]
    }
}

for _target in ("logbook", "station_record"):
    for _scenario in LESSONS[_target]["scenarios"]:
        _path = RUNTIME_ROOT / "course" / _scenario["inputs"]["record_path"].removeprefix("/course/")
        _scenario["preview"] = _path.read_text(encoding="utf-8").strip()
