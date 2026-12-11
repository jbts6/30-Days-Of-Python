"""CSV、Excel与XML真实解析。"""
from .d15_support import group, lesson, project, file_evidence

CSV = project(lesson("csv_schema_reader", "带引号的表格", "d19.csv_schema_delimiter",
    "把csv_text写news.csv，用csv.reader(delimiter=delimiter)读取表头与位置列；按表头找到title列，大小写不敏感统计含keyword的标题。输出 [表头,数据行列表,匹配标题,数量]。",
    "CSV不是简单的逗号split：带引号字段中可以包含分隔符，换行处理也有专门规则。open(newline='')让csv模块处理换行，delimiter指定分隔符。reader返回位置列表，先读表头再index('title')能适应列顺序变化。空标题不匹配非空关键词；本题保留标题原文，条件比较时才lower。",
    "import csv,io\nrows=list(csv.reader(io.StringIO('title,n\\n\"雨,晴\",2\\n')))\nprint(rows[1])  # ['雨,晴','2']",
    ["先写文件，再用newline=''和指定delimiter读取。", "header=next(reader)，position=header.index('title')。", "过滤keyword.lower() in row[position].lower()，输出原标题。"],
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
    "from openpyxl import Workbook,load_workbook\nbook=Workbook(); book.active.title='demo'\nbook.active.append(['name','value'])\nbook.save('demo.xlsx')\nprint(load_workbook('demo.xlsx').sheetnames)  # ['demo']",
    ["Workbook().active取得默认表，改名weather后append表头与每条数据。", "save后load_workbook(...,data_only=True)，iter_rows(min_row=2,values_only=True)。", "检查requested.endswith('.xlsx')；校验器还会独立打开生成文件。"],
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
    "import xml.etree.ElementTree as ET\nroot=ET.fromstring('<camp id=\"A\"><station>北</station></camp>')\nprint(root.tag,root.attrib)  # camp {'id':'A'}",
    ["ET.parse('stations.xml').getroot()取得根节点。", "对root.findall('station')遍历，使用node.get('id','')。", "''.join(node.itertext()).strip()保留嵌套文字。"],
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
