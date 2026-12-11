"""真实文本与JSON数据的分析流水线。"""
from .d15_support import group, lesson, project, file_evidence

TEXT = project(lesson("text_file_statistics", "文本计数与邮箱登记", "d19.text_file_analysis",
    "把text写report.txt并重读。行数按splitlines；词为ASCII字母连续串（转小写），邮箱按[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}提取并按出现顺序去重。输出[行数,词数,邮箱列表,前n词频]，词频同次数按字母序。",
    "文件分析先确定单位：空文件是0行，末尾单个换行不额外增加一行；本题词只统计ASCII字母串，中文不拆成英文词。邮箱提取是教学模式，不完整覆盖邮件协议。词频统计会包含邮箱中的字母片段，这个口径需要明示，否则同一文件会产生不同答案。所有分析必须来自重读的真实文件。",
    "from pathlib import Path\nPath('report.txt').write_text('Rain rain\\nWind',encoding='utf-8')\nprint(len(Path('report.txt').read_text().splitlines()))  # 2",
    ["写入后with open读取全文，避免直接用输入变量替代文件。", "findall(r'[A-Za-z]+',text.lower())提取词；邮箱用另一模式。", "邮箱list(dict.fromkeys(...))保序去重，Counter排序后取n。"],
    r"""import re
from collections import Counter
Path('report.txt').write_text(data['text'],encoding='utf-8')
with open('report.txt',encoding='utf-8') as f:
    text = f.read()
words = re.findall(r'[A-Za-z]+',text.lower())
emails = list(dict.fromkeys(re.findall(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}',text)))
ranking = sorted(Counter(words).items(),key=lambda item:(-item[1],item[0]))
result = [len(text.splitlines()),len(words),emails,[list(item) for item in ranking[:data['n']]]]""",
    [("多行重复",dict(text='Rain rain\nWind!',n=2),[2,3,[],[['rain',2],['wind',1]]]),
     ("邮箱去重",dict(text='a@b.co a@b.co',n=2),[1,6,['a@b.co'],[['a',2],['b',2]]]),
     ("空文件",dict(text='',n=5),[0,0,[],[]]),("中文边界",dict(text='营地 Python\n\nPYTHON',n=1),[3,2,[],[['python',2]]])], "call:open call:findall call:Counter"))

COUNTRIES = project(lesson("country_json_ranking", "国家记录排序", "d19.json_rank_aggregation",
    "用json.dump将records写countries.json，再load读取。统计每条记录languages中的语言出现次数，按次数降序/语言名升序取前n；按population数值降序/name升序取前n国家。输出[语言排行,国家[name,population]排行]。",
    "JSON中的人口应该是数值，字符串排序会把'90'排在'100'前。本关每国语言列表无内部重复，多国使用同一语言时应累计。先读文件再生成两个独立排行：语言按频次，国家按人口。n=0得到空表，n超过记录数返回全部；同值增加名称排序确保结果可复算。",
    "from collections import Counter\ncounts=Counter(['en','zh','en'])\nprint(counts['en'])  # 2\nprint(sorted([['A',90],['B',100]],key=lambda x:-x[1]))",
    ["dump/load写读真实countries.json。", "Counter(lang for country in records for lang in country['languages'])。", "两个排行分别排序切片[:n]，输出JSON列表而非元组。"],
    """from collections import Counter
with open('countries.json','w',encoding='utf-8') as f:
    json.dump(data['records'],f,ensure_ascii=False)
with open('countries.json',encoding='utf-8') as f:
    records = json.load(f)
counts = Counter(language for record in records for language in record['languages'])
languages = sorted(counts.items(),key=lambda pair:(-pair[1],pair[0]))[:data['n']]
countries = sorted(records,key=lambda row:(-row['population'],row['name']))[:data['n']]
result = [[list(pair) for pair in languages],[[row['name'],row['population']] for row in countries]]""",
    [("共享语言",dict(records=[{'name':'A','population':90,'languages':['en','zh']},{'name':'B','population':100,'languages':['en']}],n=2),[[['en',2],['zh',1]],[['B',100],['A',90]]]),
     ("零项",dict(records=[{'name':'A','population':1,'languages':['x']}],n=0),[[],[]]),
     ("空记录",dict(records=[],n=5),[[],[]]),
     ("同人口",dict(records=[{'name':'Z','population':3,'languages':['b']},{'name':'A','population':3,'languages':['a']}],n=9),[[['a',1],['b',1]],[['A',3],['Z',3]]])], "call:dump call:load call:Counter call:sorted"))

SIMILAR = project(lesson("text_similarity_pipeline", "可解释的文本相似度", "d19.text_similarity_pipeline",
    "将left/right写a.txt/b.txt。重读后转小写，以ASCII字母串分词，删除stop列表中的词。输出[左排序词集合,右排序词集合,左排序词频,右排序词频,Jaccard分数]。分数=交集数/并集数，四舍五入6位；两边都空为1。",
    "相似度需要先说明清理与计分规则。本题使用词集合的Jaccard，重复词不会增加交并集大小，但另输出词频帮助解释重复。停用词移除在分词后进行，不能直接删除文本子串。完全相同集合得1，无交集得0；两边都空按约定得1，避免除零。这是简单词面指标，不能代表语义理解。",
    "a={'rain','wind'}; b={'rain','sun'}\nprint(len(a&b)/len(a|b))  # 1/3\n# 两边空时需明确约定",
    ["两个文件分别读取，findall转词后用stop集合过滤。", "Counter输出按词字母序；集合sorted保证顺序。", "并集为空返回1.0，否则round(len(intersection)/len(union),6)。"],
    r"""import re
from collections import Counter
Path('a.txt').write_text(data['left'],encoding='utf-8')
Path('b.txt').write_text(data['right'],encoding='utf-8')
def tokens(path):
    with open(path,encoding='utf-8') as f:
        words = re.findall(r'[a-z]+',f.read().lower())
    return [word for word in words if word not in set(data['stop'])]
a,b = tokens('a.txt'),tokens('b.txt')
sa,sb = set(a),set(b)
score = round(len(sa&sb)/len(sa|sb),6) if sa|sb else 1.0
result = [sorted(sa),sorted(sb),[list(item) for item in sorted(Counter(a).items())],[list(item) for item in sorted(Counter(b).items())],score]""",
    [("相同词",dict(left='Rain rain!',right='rain',stop=[]),[['rain'],['rain'],[['rain',2]],[['rain',1]],1.0]),
     ("不相交",dict(left='cat',right='dog',stop=[]),[['cat'],['dog'],[['cat',1]],[['dog',1]],0.0]),
     ("都为空",dict(left='the',right='',stop=['the']),[[],[],[],[],1.0]),
     ("停用词",dict(left='the rain wind',right='rain sun',stop=['the']),[['rain','wind'],['rain','sun'],[['rain',1],['wind',1]],[['rain',1],['sun',1]],0.333333])], "call:open call:findall call:Counter call:set"))

file_evidence(TEXT, {'report.txt':'text'})
file_evidence(COUNTRIES, json_files={'countries.json':'records'})
file_evidence(SIMILAR, {'a.txt':'left','b.txt':'right'})
GROUPS = [group("file_analysis_pipeline", "文件分析流水线", [TEXT,COUNTRIES,SIMILAR], "xml_tree_reader")]
