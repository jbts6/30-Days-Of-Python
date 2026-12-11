"""固定时钟下的日期、解析和时间段运算。"""
from .d15_support import group, lesson

CLOCK = lesson("clock_components", "可复算的营地时钟", "d16.datetime_now_timestamp d16.strftime",
    "将stamp解析为固定UTC时刻，用它计算时间戳和格式；另连续调用三次标准datetime.now(timezone.utc)，验证中间值为datetime、时区为UTC且处于前后两次读取之间。输出 [年月日时分秒列表, 整数timestamp, YYYY/MM/DD, HH:MM:SS, 真实时钟检查布尔值]。",
    "datetime.now(timezone.utc)读取当前UTC时刻，普通datetime.now()则通常是本地时刻。Unix时间戳从1970-01-01 00:00:00 UTC起计秒，不能把无时区时间误当UTC。固定stamp用于可复算的日期运算；真实now调用只验证类型、时区和读取时间窗，避免把不断变化的当前时刻写成固定答案。strftime按格式输出，%m/%d/%H/%M/%S保留前导零。",
    "from datetime import datetime, timezone\npoint = datetime(1970, 1, 1, 0, 1, tzinfo=timezone.utc)\nprint(int(point.timestamp()))  # 60\nprint(point.strftime('%H:%M:%S'))  # 00:01:00",
    ["用datetime.fromisoformat(stamp)解析固定输入；真实当前时间用标准datetime.now(timezone.utc)。", "组件按year、month、day、hour、minute、second读取；连续读取before、current、after。", "检查isinstance(current,datetime)、current.tzinfo==timezone.utc及before<=current<=after；另将timestamp转int并strftime。"],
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
    "使用strptime(text,pattern)，成功输出ISO日期时间；格式或日期不合法输出'格式错误'。",
    "strptime把字符串按指定格式解释为datetime，strftime做相反方向的转换。日/月顺序必须来自数据约定，不能凭猜测混用。本关输入两种非ISO格式：%d/%m/%Y %H:%M和%Y年%m月%d日。不存在的日期、分隔符不符都捕获ValueError并给明确信息。",
    "from datetime import datetime\nprint(datetime.strptime('30/11/2024', '%d/%m/%Y').isoformat())  # 2024-11-30T00:00:00",
    ["导入datetime类，不是只导入同名模块。", "try里调用strptime，except ValueError输出指定文字。", "成功时调用isoformat，不手工拆分字符串。"],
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
    "date只表示年月日，time只表示一天里的时分秒和微秒，datetime组合两者；time()默认午夜，各字段可用关键字指定。标准date.today()读取机器本地当天；用前后datetime.now().date()形成时间窗，既验证真实API也兼容跨午夜，不把当前日期写死。微秒范围0到999999；选择正确类型可以避免把‘生日’误当成某个时区里的瞬间。",
    "from datetime import date, time, datetime\nd = date(2025, 6, 8)\nt = time(hour=9, microsecond=12)\nprint(datetime.combine(d,t).isoformat())  # 2025-06-08T09:00:00.000012",
    ["date(*ymd)把三元素列表展开为年月日。", "time(hour=hour,microsecond=micro)保留minute和second默认值。", "读取before=datetime.now().date()、current=date.today()、after=datetime.now().date()并检查类型与范围；用combine连接固定d和t。"],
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
    "解析start和end；构造timedelta(weeks=weeks,days=days,hours=hours,minutes=minutes,seconds=seconds)。输出 [end-start总秒数, start+时间段的ISO文本, 时间段.days, 时间段.seconds]。",
    "两个datetime相减得到timedelta。它内部把单位归一化成天、秒和微秒，seconds只是去掉整天后剩余秒数，并非总时长；total_seconds才含整天。构造时可混用weeks/days/hours/minutes/seconds，负时间段也会归一化，例如-1秒表示days=-1、seconds=86399。",
    "from datetime import timedelta\ndelta = timedelta(hours=25, minutes=2)\nprint(delta.days, delta.seconds)  # 1 3720\nprint(delta.total_seconds())  # 90120.0",
    ["用datetime.fromisoformat读取两端时刻。", "使用timedelta的全部指定关键字，即使某些输入为0。", "第一项int((end-start).total_seconds())，后两项来自构造出的时间段。"],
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
