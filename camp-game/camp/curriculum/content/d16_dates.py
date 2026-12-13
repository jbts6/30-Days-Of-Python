"""固定时钟下的日期、解析和时间段运算。"""
from .d15_support import group, lesson

CLOCK = lesson("clock_components", "可复算的营地时钟", "d16.datetime_now_timestamp d16.strftime",
    "将stamp解析为固定UTC时刻，用它计算时间戳和格式；另连续调用三次标准datetime.now(timezone.utc)，验证中间值为datetime、时区为UTC且处于前后两次读取之间。输出 [年月日时分秒列表, 整数timestamp, YYYY/MM/DD, HH:MM:SS, 真实时钟检查布尔值]。",
    "datetime 有 year、month、day、hour、minute、second 和 tzinfo 等属性。now 可接收时区，timezone.utc 表示协调世界时。timestamp 方法返回相对于 Unix 纪元的秒数，strftime 按格式生成字符串。两次读取系统时钟可能得到同一时刻。",
    "datetime · 时区、时间戳与格式化",
    ["题目提供的时刻与机器此刻的读数各自负责哪部分？", "比较时间之前，检查时区信息是否一致。", "验证真实时钟时，考虑相邻两次读取可能刚好相同。"],
    """from datetime import datetime, timezone
point = datetime.fromisoformat(stamp)
before = datetime.now(timezone.utc)
current = datetime.now(timezone.utc)
after = datetime.now(timezone.utc)
clock_ok = isinstance(current, datetime) and current.tzinfo == timezone.utc and before <= current <= after
result = [[point.year, point.month, point.day, point.hour, point.minute, point.second], int(point.timestamp()), point.strftime('%Y/%m/%d'), point.strftime('%H:%M:%S'), clock_ok]
print(repr(result))""",
    [("UTC纪元", {"stamp": "1970-01-01T00:00:00+00:00"}, [[1970,1,1,0,0,0],0,'1970/01/01','00:00:00',True]),
     ("前导零", {"stamp": "1970-01-02T03:04:05+00:00"}, [[1970,1,2,3,4,5],97445,'1970/01/02','03:04:05',True]),
     ("纪元之前", {"stamp": "1969-12-31T23:59:59+00:00"}, [[1969,12,31,23,59,59],-1,'1969/12/31','23:59:59',True]),
     ("跨月", {"stamp": "1970-02-01T00:00:00+00:00"}, [[1970,2,1,0,0,0],2678400,'1970/02/01','00:00:00',True])], "call:now call:timestamp call:strftime")

PARSE = lesson("parse_schedule", "按约定读时间", "d16.strptime",
    "用 datetime 的 strptime 按 pattern 解析 text。成功输出 ISO 日期时间字符串，格式不符或日期无效时输出“格式错误”。两种结果都按字符串的 repr 形式打印。",
    "datetime.strptime 接收文本和格式字符串，返回 datetime 对象。%Y、%m、%d 分别匹配年、月、日，%H、%M 匹配小时和分钟，其他分隔符须与原文一致。格式不符或日期不存在会引发 ValueError。isoformat 方法生成标准文本。",
    "datetime.strptime 与 isoformat",
    ["先核对输入中年、月、日的顺序和分隔符。", "格式看起来正确的日期也可能不存在。", "成功分支需要日期时间对象的标准文本，错误分支还要按单个字符串的输出约定显示。"],
    """from datetime import datetime
try:
    result = datetime.strptime(text, pattern).isoformat()
except ValueError:
    result = '格式错误'
print(repr(result))""",
    [("日月格式", {"text":"29/02/2024 06:07","pattern":"%d/%m/%Y %H:%M"},'2024-02-29T06:07:00'),
     ("中文格式", {"text":"2025年01月02日","pattern":"%Y年%m月%d日"},'2025-01-02T00:00:00'),
     ("不存在的日期", {"text":"29/02/2023 06:07","pattern":"%d/%m/%Y %H:%M"},'格式错误'),
     ("分隔符错误", {"text":"2024-01-01","pattern":"%d/%m/%Y %H:%M"},'格式错误')], "call:strptime node:Try")

PARTS = lesson("date_time_parts", "日期与钟面分工", "d16.date_time_objects",
    "按ymd创建date，按hour与micro创建time（其他参数用默认0），再combine；另在两次datetime.now读取之间调用标准date.today，检查它是date且位于两次读取的本地日期之间。输出 [date.isoformat,time.isoformat,datetime.isoformat, 真实today检查布尔值, [hour,minute,second,microsecond]]。",
    "date 表示日历日期，time 表示钟面时间，datetime.combine 可以组合两者。time 省略的时分秒和微秒均为 0，微秒范围为 0 到 999999。date.today 读取本地日期，datetime 的 date 方法只保留日期部分。",
    "date、time 与 datetime.combine",
    ["把年月日和钟面上的信息分开归类。", "微秒是独立字段，不是秒数后面随意追加的数字。", "比较真实日期时，考虑读取过程中恰好跨过午夜的情形。"],
    """from datetime import date, time, datetime
d = date(*ymd)
t = time(hour=hour, microsecond=micro)
before = datetime.now().date()
current = date.today()
after = datetime.now().date()
today_ok = type(current) is date and before <= current <= after
result = [d.isoformat(), t.isoformat(), datetime.combine(d, t).isoformat(), today_ok, [t.hour,t.minute,t.second,t.microsecond]]
print(repr(result))""",
    [("午夜",{"ymd":[2024,2,29],"hour":0,"micro":0},['2024-02-29','00:00:00','2024-02-29T00:00:00',True,[0,0,0,0]]),
     ("微秒",{"ymd":[2025,1,2],"hour":3,"micro":7},['2025-01-02','03:00:00.000007','2025-01-02T03:00:00.000007',True,[3,0,0,7]]),
     ("最后一小时",{"ymd":[2000,12,31],"hour":23,"micro":999999},['2000-12-31','23:00:00.999999','2000-12-31T23:00:00.999999',True,[23,0,0,999999]]),
     ("正午",{"ymd":[1970,1,1],"hour":12,"micro":0},['1970-01-01','12:00:00','1970-01-01T12:00:00',True,[12,0,0,0]])], "call:date call:time call:combine call:today")

DELTA = lesson("duration_arithmetic", "跨日调度", "d16.timedelta_arithmetic",
    "把 start 和 end 解析为时刻，另用输入的周、天、小时、分、秒构造 timedelta。依次输出两时刻相隔的总秒数、开始时刻向后偏移该时长的 ISO 文本、该时长的整天数和余下秒数。",
    "两个 datetime 相减得到 timedelta。datetime 加减 timedelta 得到新的时刻。时长可按周、天、小时、分、秒构造，内部归一化为 days、seconds 和 microseconds。seconds 的范围是 0 到 86399，total_seconds() 才包含整天和微秒，负时长也遵循这套规则。",
    "timedelta · days、seconds 与 total_seconds",
    ["区分两个时刻本来的间隔和输入另外指定的时长。", "总秒数与扣除整天后剩余的秒数会相等吗？", "试一个负时间段，观察天数和秒数怎样共同表示它。"],
    """from datetime import datetime, timedelta
a, b = datetime.fromisoformat(start), datetime.fromisoformat(end)
delta = timedelta(weeks=weeks, days=days, hours=hours, minutes=minutes, seconds=seconds)
result = [int((b-a).total_seconds()), (a+delta).isoformat(), delta.days, delta.seconds]
print(repr(result))""",
    [("跨午夜",dict(start='2024-01-01T23:00:00',end='2024-01-02T01:00:00',weeks=0,days=0,hours=2,minutes=0,seconds=0),[7200,'2024-01-02T01:00:00',0,7200]),
     ("周加天",dict(start='2024-01-01T00:00:00',end='2024-01-09T00:00:00',weeks=1,days=1,hours=0,minutes=0,seconds=0),[691200,'2024-01-09T00:00:00',8,0]),
     ("负时间段",dict(start='2024-01-01T00:00:00',end='2023-12-31T23:59:59',weeks=0,days=0,hours=0,minutes=0,seconds=-1),[-1,'2023-12-31T23:59:59',-1,86399]),
     ("分钟归一化",dict(start='2024-02-28T23:00:00',end='2024-02-29T00:01:01',weeks=0,days=0,hours=0,minutes=61,seconds=1),[3661,'2024-02-29T00:01:01',0,3661])], "call:timedelta call:total_seconds")

GROUPS = [group("time_workbench", "时钟与跨日计划", [CLOCK, PARSE, PARTS, DELTA], "repair_import_errors", "weather")]
