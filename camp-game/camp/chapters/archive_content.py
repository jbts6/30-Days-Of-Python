"""档案室课程从看见文件内容走向修复不完整记录。"""
from ..course_environment import RUNTIME_ROOT
LESSONS = {
    "logbook": {
        "id": "logbook", "name": "值班簿", "label": "雨夜档案室", "chapter": 6, "number": "19",
        "title": "找出航行簿上的路线", "description": "记录的第一行写着航线，第二行是值班员的备注。船主只要第一行。",
        "clue": "record_path是文件位置，不是内容。open打开文件，readline读取一行；with结束时会自动关好文件。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "读取 record_path 指向的UTF-8记录，只打印第一行线索，去掉行末换行。不要打印路径或整份记录。",
        "syntax": [
            {"code": "open(record_path, encoding='utf-8') · 内置函数", "text": "把路径传给 open，它会按指定编码打开文件，默认只读。你拿到的是一个文件对象，还没有读出里面的文字。"},
            {"code": "with … as …", "text": "在 as 后给打开的对象起名，行末加冒号。缩进块结束时文件会自动关闭，读到的字符串仍可使用。"},
            {"code": "source.readline() 和 line.rstrip('\\n')", "text": "假设文件叫 source，读出的一行叫 line。readline 是文件的方法，读一行；rstrip 是字符串的方法，这里只去掉末尾的换行符。"}
        ],
        "hints": [
            "先辨认现场给的是文件位置还是文件里的字。",
            "文件有两行，想想哪种读取方式可以在第一行结束时停下。",
            "如果输出多了空行，检查读回的字符串末尾和输出函数各带了几个换行。"
        ],
        "activate": "点亮值班簿台灯", "done": "你找到了第一行路线。旁边的站点卡用另一种格式记着更完整的信息。", "concept": "你学会了：文件路径和文件内容不同，读取后才能使用文字",
        "reference": "Chinese/19_file_handling_cn.md", "reference_title": "第 19 天 · 文件处理",
        "roles": {"record_path": "镜像内的只读值班簿路径，第一行是线索"},
        "scenarios": [{"label": "北坡记录", "inputs": {"record_path": "/course/archive/north.txt"}}, {"label": "水渠记录", "inputs": {"record_path": "/course/archive/river.txt"}}, {"label": "山脊记录", "inputs": {"record_path": "/course/archive/ridge.txt"}}]
    },
    "station_record": {
        "id": "station_record", "name": "站点卡盒", "label": "雨夜档案室", "chapter": 6, "number": "20",
        "title": "从站点卡里找出航线", "description": "每张卡都用 JSON 记着站名和路线。把它读成字典，就能像查补给一样，按名字取出这两项。",
        "clue": "json.load从文件解析JSON。得到字典后，station和route分别对应站名和路线；JSON文字不是Python字典本身。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "读取 record_path 指向的 UTF-8 JSON 文件，解析后取 station 和 route，按“站名：路线”打印一行，中间使用中文冒号。",
        "syntax": [
            {"code": "json · 标准库模块", "text": "在程序开头写 import json，就能用点号访问这个标准库模块的功能。json.load 接收打开的文件对象，json.loads 接收 JSON 文本，路径只是文件的位置。"},
            {"code": "JSON 对象与 dict", "text": "解析后，对象变成字典，数组变成列表，字符串仍是 str。字典用方括号按键取值，文字键需要引号。"},
            {"code": "str · 拼接", "text": "加号连接字符串，不会自动插入间隔。print 接收多个参数时默认用空格分隔，sep 可以改变分隔符。"}
        ],
        "hints": [
            "先用 import json 导入模块，再打开 record_path 指向的文件。这里要交给解析函数的是文件还是路径？",
            "对照卡片原件，哪些键提供文字，哪些只是额外信息？",
            "换张卡片检查两段文字是否都跟着变。若只差标点，注意中文冒号和默认空格。"
        ],
        "activate": "归好站点卡盒", "done": "站点和路线重新对应起来了。时间线还需要确认这些线索相隔了几天。", "concept": "你学会了：解析JSON后像字典一样按键读取结构化记录",
        "reference": "Chinese/19_file_handling_cn.md", "reference_title": "第 19 天 · 文件与JSON",
        "roles": {"record_path": "包含station和route字段的只读JSON卡片"},
        "scenarios": [{"label": "山顶站卡片", "inputs": {"record_path": "/course/archive/station-north.json"}}, {"label": "水渠站卡片", "inputs": {"record_path": "/course/archive/station-river.json"}}, {"label": "山脊站卡片", "inputs": {"record_path": "/course/archive/station-ridge.json"}}]
    },
    "date_trail": {
        "id": "date_trail", "name": "时间线", "label": "雨夜档案室", "chapter": 6, "number": "21",
        "title": "两次巡查隔了几天？", "description": "从 1 月 31 日到 2 月 1 日只隔了一天。要是光拿 1 减 31，结果就不对了。这次把年月日放在一起算。",
        "clue": "日历知道每个月有多少天。看看日期和时间差各自表示什么。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "first_seen 和 last_seen 是 YYYY-MM-DD 格式的日期字符串。把它们解析成日期，计算从前者到后者经过的天数，只打印整数。要能处理跨年和闰日。",
        "syntax": [
            {"code": "datetime 模块 · date 与 datetime", "text": "date 表示日历日期，year、month、day 分别是年、月、日，都是整数。datetime 还记录时、分、秒。两种类型都在 datetime 模块里，可用 from 模块名 import 类型名 导入。"},
            {"code": "date.fromisoformat(text)", "text": "把 ISO 日期字符串解析为 date。这里的 YYYY-MM-DD 依次是四位年、两位月、两位日，例如 2028-02-29。不存在的日期会引发 ValueError。"},
            {"code": "日期运算 · timedelta", "text": "两个日期相减得到时间差 timedelta，先后顺序决定正负，跨年和闰日会自动计入。日期加减时间差得到另一个日期，两个日期不能相加。"},
            {"code": ".day 与 .days", "text": "date 的 .day 表示当月几号。timedelta 的 .days 表示时间差中的整数天数，可以为负。两者都是属性，用点号读取，末尾不用括号。"}
        ],
        "hints": [
            "先看输入的引号。两条记录现在是文字，还是能参与日历计算的值？",
            "试想 12 月 31 日到元旦。数的是跨过了几个午夜，单看日号够用吗？",
            "如果结果带着英文单位，先辨认拿到的对象类型，再查它有哪些整数属性。若正负相反，检查运算方向。"
        ],
        "activate": "接通档案时间线", "done": "跨月的记录终于能按间隔核对。最后还剩一张被雨水损坏的记录。", "concept": "你学会了：用日期对象处理跨月、跨年与闰日",
        "reference": "Chinese/16_python_datetime.md", "reference_title": "第 16 天 · 日期与时间",
        "roles": {"first_seen": "开始日期字符串，格式为 YYYY-MM-DD", "last_seen": "结束日期字符串，格式为 YYYY-MM-DD"},
        "scenarios": [{"label": "普通间隔", "inputs": {"first_seen": "2026-12-01", "last_seen": "2026-12-07"}}, {"label": "跨过年末", "inputs": {"first_seen": "2026-12-31", "last_seen": "2027-01-02"}}, {"label": "经过闰日", "inputs": {"first_seen": "2028-02-28", "last_seen": "2028-03-01"}}]
    },
    "record_repair": {
        "id": "record_repair", "name": "记录修复台", "label": "雨夜档案室", "chapter": 6, "number": "22",
        "title": "碰到读不出的记录怎么办？", "description": "有些记录缺了个括号，读不成 JSON。遇到这种情况就写下“记录损坏”，读得出来的照常报站名。",
        "clue": "try放可能出错的操作；对应的except只在这种错误发生时执行。json.JSONDecodeError表示JSON无法解析。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "解析字符串 raw_record。有效时打印 station 对应的站名，JSON 格式损坏时打印“记录损坏”。只处理 JSON 解析错误。",
        "syntax": [
            {"code": "json.loads(text)", "text": "先用 import json 导入模块。json.loads 把 JSON 字符串还原成 Python 对象。格式不合法时，解析会中断并抛出 json.JSONDecodeError。有效的对象可以按字典键取值。"},
            {"code": "= · 保存结果", "text": "在等号左边写新变量名，右边写要保存的结果。第一次赋值就会创建变量，不用写 var。def 用来定义函数。"},
            {"code": "try 与 except", "text": "try 的缩进块放可能失败的操作。except 后指定异常类型，只处理匹配的错误。两个分支都用冒号引出缩进块。"},
            {"code": "异常类型", "text": "解析失败和字典缺键是两件事。缺键会引发 KeyError，宽泛捕获会掩盖这类问题。"}
        ],
        "hints": [
            "现场提供了 raw_record。先写 import json，再把可能解析失败的那一步放进 try 里。",
            "用 = 把解析结果保存到新变量，无需 var 或 def。再用带引号的键取站名。",
            "只捕获 json.JSONDecodeError。分别用一张完整卡和一张残缺卡，检查两条分支的输出。"
        ],
        "activate": "恢复档案室", "done": "东岸的旧路线找到了。风暴过后还得再核实，先去林里问巡林员怎么到通讯站。", "concept": "你学会了：只捕获预期异常，并给出明确反馈",
        "reference": "Chinese/17_exception_handling_cn.md", "reference_title": "第 17 天 · 异常处理",
        "roles": {"raw_record": "记录原文，可能是完整JSON或损坏文字"},
        "scenarios": [{"label": "完整山顶记录", "inputs": {"raw_record": "{\"station\":\"山顶站\"}"}}, {"label": "被雨水损坏", "inputs": {"raw_record": "{\"station\":"}}, {"label": "完整水渠记录", "inputs": {"raw_record": "{\"station\":\"水渠站\"}"}}]
    }
}

for _target in ("logbook", "station_record"):
    for _scenario in LESSONS[_target]["scenarios"]:
        _path = RUNTIME_ROOT / "course" / _scenario["inputs"]["record_path"].removeprefix("/course/")
        _scenario["preview"] = _path.read_text(encoding="utf-8").strip()
