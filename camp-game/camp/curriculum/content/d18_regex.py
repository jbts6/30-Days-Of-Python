"""正则定位、边界与清理流水线。"""
from .d15_support import group, lesson

LOCATE = lesson("regex_signal_locations", "信号位置与全部命中", "d18.regex_match d18.regex_search d18.regex_findall",
    "使用原始模式r'camp'和re.I，分别match、search、findall。前两项有命中返回[匹配原文,start,end]，无命中返回None；输出 [match结果,search结果,全部原文列表,匹配数]。",
    "match只从文本开头尝试，search寻找任意位置的第一处，findall返回全部匹配的列表。Match对象的group取原文，span返回左闭右开区间；没命中返回None，不能直接调用group。re.I忽略大小写但保留实际匹配文字。原始字符串r'...'减少反斜杠双重转义，尤其适用于后续的\\d等模式。",
    "import re\nhit=re.search(r'cat','a CAT!',re.I)\nprint(hit.group(),hit.span())  # CAT (2,5)",
    ["写一个pack(hit)函数，None直接返回None，命中返回group和span。", "三个调用传同一模式、text和re.I。", "findall的结果保持出现顺序，len得到计数。"],
    r"""import re
def pack(hit):
    return [hit.group(),*hit.span()] if hit else None
all_hits = re.findall(r'camp',text,re.I)
result = [pack(re.match(r'camp',text,re.I)),pack(re.search(r'camp',text,re.I)),all_hits,len(all_hits)]
print(repr(result))""",
    [("开头与重复",{"text":"Camp camp"},[['Camp',0,4],['Camp',0,4],['Camp','camp'],2]),
     ("只在中间",{"text":"a CAMP!"},[None,['CAMP',2,6],['CAMP'],1]),("无结果",{"text":"山路"},[None,None,[],0]),
     ("空文本",{"text":""},[None,None,[],0])], "call:match call:search call:findall")

PATTERNS = lesson("regex_pattern_boundaries", "字符、重复与整串校验", "d18.character_classes_escapes d18.quantifiers d18.anchors_alternation_groups d18.identifier_validation",
    "输出 [标识符是否合法,序号分组或None,六种重复模式布尔列表,数字列表,否定集合命中列表,通配点命中列表,非数字字符列表,字面点命中列表]。标识符用^[A-Za-z_][A-Za-z0-9_]*$；序号为(CAT|DOG)-两到三位数字；重复模式依次a+、a*、a?、a{2}、a{2,}、a{2,3}；后三种字符模式为a.b、\\D、a\\.b。",
    "[]表示一个字符的可选范围，[^...]表示否定集合；\\d是数字，\\D是非数字，点号默认匹配除换行外任意单字符。+至少一次，*可零次，?零或一次，花括号规定次数。^/$或fullmatch约束整串，()捕获分组，|在完整分支之间择一。本课变量名仅教ASCII形状，不等同Python全部Unicode规则，也不检查关键字。",
    "import re\nprint(bool(re.fullmatch(r'(RED|BLUE)-[0-9]{2,3}','RED-28')))  # True\nprint(re.findall(r'\\d+','x12y3'))  # ['12','3']",
    ["标识符和序号用fullmatch；序号命中时list(hit.groups())。", "对六个指定a模式逐一fullmatch(repeat)，覆盖0次和上下界。", "使用findall(r'\\d+',text)、findall(r'[^A-Za-z0-9_]',text)、findall(r'a.b',text)。"],
    r"""import re
hit = re.fullmatch(r'(CAT|DOG)-([0-9]{2,3})',code)
flags = [bool(re.fullmatch(pattern,repeat)) for pattern in [r'a+',r'a*',r'a?',r'a{2}',r'a{2,}',r'a{2,3}']]
result = [bool(re.fullmatch(r'^[A-Za-z_][A-Za-z0-9_]*$',identifier)),list(hit.groups()) if hit else None,flags,re.findall(r'\d+',text),re.findall(r'[^A-Za-z0-9_]',text),re.findall(r'a.b',text),re.findall(r'\D',text),re.findall(r'a\.b',text)]
print(repr(result))""",
    [("零次",dict(identifier='_x2',code='CAT-12',repeat='',text='a.b 12!'),[True,['CAT','12'],[False,True,True,False,False,False],['12'],['.',' ','!'],['a.b'],['a','.','b',' ','!'],['a.b']]),
     ("一次",dict(identifier='2x',code='DOG-1234',repeat='a',text='a-b9'),[False,None,[True,True,True,False,False,False],['9'],['-'],['a-b'],['a','-','b'],[]]),
     ("两次",dict(identifier='good',code='DOG-007',repeat='aa',text='ab\na b'),[True,['DOG','007'],[True,True,False,True,True,True],[],['\n',' '],['a b'],['a','b','\n','a',' ','b'],[]]),
     ("超过上限",dict(identifier='bad-name',code='XCAT-12',repeat='aaaa',text=''),[False,None,[True,True,False,False,True,False],[],[],[],[],[]])], "call:fullmatch call:findall")

NUMBERS = lesson("regex_distance_report", "带符号路标", "d18.signed_numbers_distance",
    "用r'[+-]?\\d+'按顺序提取整数，转int，输出 [数值列表,最大值减最小值]；无数字间距为0。",
    "可选的[+-]?允许显式正号、负号或无符号，\\d+捕获一位以上数字。先提取文本再转换，不能按字符串比较大小：'9'会排在'12'之后。本题整数出现在说明文字中；不处理小数和科学计数法。最远两点距离就是最大值减最小值，只有一点或没有点时规定为0。",
    "import re\npoints=[int(x) for x in re.findall(r'[+-]?\\d+','西-8 东+4')]\nprint(max(points)-min(points))  # 12",
    ["findall保留符号，随后列表推导转成int。", "有数值才调用max和min，避免空序列异常。", "输出列表与极差组成的两项列表。"],
    r"""import re
points = [int(value) for value in re.findall(r'[+-]?\d+',text)]
result = [points,max(points)-min(points) if points else 0]
print(repr(result))""",
    [("混合正负",{"text":"西-12 东+7 中0"},[[-12,7,0],19]),("一个点",{"text":"点-5"},[[-5],0]),
     ("无点",{"text":"暂无"},[[],0]),("多位数",{"text":"9 12 -1 +2"},[[9,12,-1,2],13])], "call:findall call:int")

CLEAN = lesson("regex_cleanup_frequency", "受污染文本修复", "d18.regex_sub_split d18.clean_word_frequency",
    "把text转小写，re.sub将非ASCII字母及空白替为空串；re.split(r'\\s+',...)分词并去空词。输出 [清理文本,词列表,前n个[词,次数]]；词频按次数降序、同次数字母序，n=0返回空。",
    "清理规则决定统计含义。本题污染符号插在单词内部，所以删除符号；如果符号原本是分词边界，则应该替换为空格。sub做替换，split按模式切分，连续空白可以一次处理。统计阶段在清理之后进行，避免把大小写与标点误算成不同词；前N的并列顺序必须明确。",
    "import re\nclean=re.sub(r'[^a-z\\s]','','C#aT  dog!'.lower())\nprint(re.split(r'\\s+',clean.strip()))  # ['cat','dog']",
    ["清理模式r'[^a-z\\s]'；lower先于sub。", "split结果再过滤空字符串，以覆盖空文本。", "Counter后sorted(items,key=lambda pair:(-pair[1],pair[0]))，切片[:n]。"],
    r"""import re
from collections import Counter
clean = re.sub(r'[^a-z\s]','',text.lower())
words = [word for word in re.split(r'\s+',clean.strip()) if word]
ranking = sorted(Counter(words).items(),key=lambda pair:(-pair[1],pair[0]))
result = [clean,words,[[word,count] for word,count in ranking[:n]]]
print(repr(result))""",
    [("词内污染",dict(text='P%ython python! C#at',n=2),['python python cat',['python','python','cat'],[['python',2],['cat',1]]]),
     ("换行与并列",dict(text='DOG\ncat dog CAT',n=5),['dog\ncat dog cat',['dog','cat','dog','cat'],[['cat',2],['dog',2]]]),
     ("空文本",dict(text='!!!',n=3),['',[],[]]),("零项",dict(text='A a b',n=0),['a a b',['a','a','b'],[]])], "call:sub call:split call:Counter")

GROUPS = [group("regex_fieldwork", "文本信号与清理", [LOCATE,PATTERNS,NUMBERS,CLEAN], "keyword_dispatch")]
