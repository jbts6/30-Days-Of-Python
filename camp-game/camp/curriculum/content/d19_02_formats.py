"""CSV、Excel与XML真实解析。"""
from .d15_support import group, lesson, project, file_evidence

CSV = project(lesson("csv_schema_reader", "带引号的表格", "d19.csv_schema_delimiter",
    "将 csv_text 写入 news.csv，用 csv.reader 按 delimiter 读取表头和数据行。按列名定位 title，忽略大小写查找包含 keyword 的标题。输出表头、各数据行、匹配的标题原文和数量。",
    "CSV 的引号内允许出现分隔符，不能只按某个字符切开。csv.reader 的 delimiter 参数指定分隔符，迭代时每行得到一个字符串列表。第一行可以提供列名，列表的 index 方法返回指定值首次出现的位置。",
    "csv.reader · 分隔符、引号与表头",
    ["引号内也可能出现列分隔符。", "表头位置变化时，怎样找到同一列？", "比较时可以忽略大小写，输出时检查原来的标题是否保留。"],
    """import csv
Path('news.csv').write_text(data['csv_text'],encoding='utf-8')
with open('news.csv',encoding='utf-8',newline='') as f:
    reader = csv.reader(f,delimiter=data['delimiter'])
    header = next(reader)
    rows = list(reader)
position = header.index('title')
matches = [row[position] for row in rows if data['keyword'].lower() in row[position].lower()]
result = [header,rows,matches,len(matches)]""",
    [("引号逗号",dict(csv_text='title,n\n"Python, tips",2\nRain,1\n',delimiter=',',keyword='python'),[['title','n'],[['Python, tips','2'],['Rain','1']],['Python, tips'],1]),
     ("列顺序",dict(csv_text='n;title\n1;JAVASCRIPT\n2;Python\n',delimiter=';',keyword='javascript'),[['n','title'],[['1','JAVASCRIPT'],['2','Python']],['JAVASCRIPT'],1]),
     ("空标题",dict(csv_text='title,n\n,1\n',delimiter=',',keyword='python'),[['title','n'],[['','1']],[],0]),
     ("只有表头",dict(csv_text='title\n',delimiter=',',keyword='python'),[['title'],[],[],0])], "call:reader call:index"))

EXCEL = project(lesson("excel_real_workbook", "工作簿与单元格", "d19.excel_workbook",
    "用openpyxl.Workbook创建weather工作表，表头name/value，写入input.rows并保存measurements.xlsx；用load_workbook重开并读取sheetnames、A1、value列总和；若requested后缀不是.xlsx返回'仅支持.xlsx'，否则返回行数。result为[表名列表,A1,数值总和,请求结果]。",
    "Excel工作簿包含多个工作表，工作表由有坐标的单元格组成；A1表示第1列第1行。本课使用真正的.xlsx压缩XML工作簿及openpyxl解析器，不把CSV改扩展名冒充Excel。保存并重新打开后才能验证磁盘格式。扩展名检查属于入口反馈，无法证明文件内容一定有效；真实文件仍需解析器检查。",
    "openpyxl · 工作簿、工作表与单元格",
    ["先区分工作簿与其中的一张表。", "确认表头是否包含在数据行数里。", "保存后重新打开，核对数字单元格有没有变成文本。"],
    """from openpyxl import Workbook, load_workbook
book = Workbook()
sheet = book.active
sheet.title = 'weather'
sheet.append(['name','value'])
for row in data['rows']:
    sheet.append(row)
book.save('measurements.xlsx')
loaded = load_workbook('measurements.xlsx',data_only=True)
values = list(loaded['weather'].iter_rows(min_row=2,values_only=True))
result = [loaded.sheetnames,loaded['weather']['A1'].value,sum(row[1] for row in values),len(values) if data['requested'].endswith('.xlsx') else '仅支持.xlsx']
loaded.close()""",
    [("两行",dict(rows=[['北',2],['南',5]],requested='measurements.xlsx'),[['weather'],'name',7,2]),
     ("空数据",dict(rows=[],requested='measurements.xlsx'),[['weather'],'name',0,0]),
     ("负数",dict(rows=[['西',-3]],requested='measurements.xlsx'),[['weather'],'name',-3,1]),
     ("错误扩展名",dict(rows=[['东',4]],requested='measurements.csv'),[['weather'],'name',4,'仅支持.xlsx'])], "call:Workbook call:save call:load_workbook call:iter_rows"),
    extra_validator="""from openpyxl import load_workbook
book = load_workbook(workspace/'measurements.xlsx',data_only=True)
rows = [list(row) for row in book['weather'].iter_rows(min_row=2,values_only=True)]
checks.append({'id':'real-xlsx','expected':input_data['rows'],'actual':rows,'passed':rows==input_data['rows']})
book.close()
""", extra_expected=lambda d:[{'id':'real-xlsx','expected':d['rows']}])

XML = project(lesson("xml_tree_reader", "带属性的树", "d19.xml_tree",
    "把xml_text写stations.xml，用ElementTree.parse与getroot解析。输出 [根tag,根attrib,每个直接station子节点的[id,去边空白后的全文]]。",
    "XML用嵌套标签表示树结构，属性与文本不同；根节点的tag是标签名，attrib是属性字典。parse读取文件，getroot取得树根，findall('station')只找直接匹配子节点。text只拿当前节点首段文字，itertext能合并嵌套标签里的文字。本题保留属性值为字符串，重复子节点全部保留。",
    "ElementTree · 元素、属性与文本",
    ["分清树根、子节点、属性和文本各自的位置。", "标签内部仍有子标签时，直接读取文本可能漏掉哪些部分？", "检查重复节点和缺失属性，不要让后来的记录覆盖前面的记录。"],
    """import xml.etree.ElementTree as ET
Path('stations.xml').write_text(data['xml_text'],encoding='utf-8')
root = ET.parse('stations.xml').getroot()
result = [root.tag,root.attrib,[[node.get('id',''),''.join(node.itertext()).strip()] for node in root.findall('station')]]""",
    [("两个节点",dict(xml_text='<camp region="north"><station id="1">甲</station><station id="2">乙</station></camp>'),['camp',{'region':'north'},[['1','甲'],['2','乙']]]),
     ("嵌套文字",dict(xml_text='<camp><station id="3"> 北<b>门</b> </station></camp>'),['camp',{},[['3','北门']]]),
     ("空树",dict(xml_text='<camp/>'),['camp',{},[]]),
     ("缺属性",dict(xml_text='<root x="0"><station>西</station><other>忽略</other></root>'),['root',{'x':'0'},[['','西']]])], "call:parse call:getroot call:findall call:itertext"))

file_evidence(CSV, {'news.csv':'csv_text'})
file_evidence(XML, {'stations.xml':'xml_text'})
GROUPS = [group("structured_file_formats", "结构化文件解析", [CSV,EXCEL,XML], "json_persistence_lab")]
