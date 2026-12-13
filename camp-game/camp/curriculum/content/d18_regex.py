"""正则定位、边界与清理流水线。"""
from .d15_support import group, lesson

LOCATE = lesson("regex_signal_locations", "信号位置与全部命中", "d18.regex_match d18.regex_search d18.regex_findall",
    "使用原始模式r'camp'和re.I，分别match、search、findall。前两项有命中返回[匹配原文,start,end]，无命中返回None；输出 [match结果,search结果,全部原文列表,匹配数]。",
    "match只从文本开头尝试，search寻找任意位置的第一处，findall返回全部匹配的列表。Match对象的group取原文，span返回左闭右开区间；没命中返回None，不能直接调用group。re.I忽略大小写但保留实际匹配文字。原始字符串r'...'减少反斜杠双重转义，尤其适用于后续的\\d等模式。",
    "re · match、search 与 findall",
    ["开头不匹配是否意味着整段文字没有命中？", "忽略大小写查找时，需要保留命中原文的写法。", "没有命中时，先辨认返回值，再决定能否读取位置。"],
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
    "用 fullmatch 检查 identifier 是否由 ASCII 字母、数字、下划线组成且不以数字开头。把 code 匹配成 CAT 或 DOG、连字符、两到三位数字，分别捕获前缀和数字。检查 repeat 是否全是 a 且数量分别符合至少一次、任意次、至多一次、恰好两次、至少两次、两到三次。依次输出标识符判断、分组列表或 None、六个重复判断，以及从 text 中找到的五组结果。五组分别是连续数字串、ASCII 字母数字下划线以外的单字符、a 和 b 中间隔任意一个非换行字符的片段、非数字单字符、字面文本 a.b。",
    "[]表示一个字符的可选范围，[^...]表示否定集合；\\d是数字，\\D是非数字，点号默认匹配除换行外任意单字符。+至少一次，*可零次，?零或一次，花括号规定次数。^/$或fullmatch约束整串，()捕获分组，|在完整分支之间择一。本课变量名仅教ASCII形状，不等同Python全部Unicode规则，也不检查关键字。",
    "正则表达式 · 字符类、分组与量词",
    ["把一次允许出现的字符和允许重复的次数分开。", "分别测试空串、刚好到上限和超过上限的字符串。", "点号可以表示通配符，也可以表示字面字符，检查转义。"],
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
    "用正则表达式的 findall 按出现顺序提取带可选正负号的整数并转成数值。输出数值列表和最远两数的距离，没有数字时距离为 0。",
    "正则表达式的方括号定义字符集合，问号允许前面的部分出现零次或一次，加号表示至少一次。数字字符可以连续组成多位数。findall 按出现顺序返回匹配，文本的字典序和整数的数值顺序可能不同。",
    "re.findall · 可选符号与数字序列",
    ["一个整数可能带正号、负号，也可能没有符号。", "多位数应该作为一个整体处理，留意返回的元素类型。", "数值大小和文字顺序不同，空结果也没有极值。"],
    r"""import re
points = [int(value) for value in re.findall(r'[+-]?\d+',text)]
result = [points,max(points)-min(points) if points else 0]
print(repr(result))""",
    [("混合正负",{"text":"西-12 东+7 中0"},[[-12,7,0],19]),("一个点",{"text":"点-5"},[[-5],0]),
     ("无点",{"text":"暂无"},[[],0]),("多位数",{"text":"9 12 -1 +2"},[[9,12,-1,2],13])], "call:findall call:int")

CLEAN = lesson("regex_cleanup_frequency", "受污染文本修复", "d18.regex_sub_split d18.clean_word_frequency",
    "将 text 转为小写，用 re.sub 只保留 ASCII 字母和空白，用 re.split 按连续空白分词并去掉空词。用 Counter 计数，输出清理文本、词列表和前 n 个词及次数。按次数降序，同频按字母序，n 为 0 时排名为空。",
    "清理规则决定统计含义。本题污染符号插在单词内部，所以删除符号；如果符号原本是分词边界，则应该替换为空格。sub做替换，split按模式切分，连续空白可以一次处理。统计阶段在清理之后进行，避免把大小写与标点误算成不同词；前N的并列顺序必须明确。",
    "re.sub、re.split 与词频",
    ["符号夹在单词内部时，删除和换成空格的结果不同。", "检查连续空白和首尾空白是否产生空词。", "同频时仍需稳定地决定顺序，留意最多保留多少项。"],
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
