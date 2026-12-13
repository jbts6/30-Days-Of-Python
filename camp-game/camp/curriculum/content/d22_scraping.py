"""请求真实HTML、定位目标表并保存清理记录。"""
from .d15_support import group, lesson, project
from .d20_http import HTTP_FILES, HTTP_COMMANDS, http_evidence

SCRAPE = project(lesson("html_table_to_json", "网页表格采集", "d22.fetch_html d22.beautifulsoup_select d22.scrape_table_json",
    "用 requests 读取 /page 的字节正文，用 BeautifulSoup 的 html.parser 解析 id 为 stations 的表。逐行读取 td，只保留恰好两格且第二格可转为整数的记录。第一格各段文字去掉首尾空白后用空格连接。保存 stations.json，再请求 /missing。输出两次状态码，中间放正文是否非空，末项放记录列表。找不到目标表时列表为空。",
    "HTTP负责取得字节，BeautifulSoup负责解释HTML树，两步不能混淆。页面可能有多张表，先按属性定位目标表，再遍历其行。表头th、不规则缺格行、无效数值都应明确跳过；嵌套标签用get_text提取完整文字。抓取后保存结构化JSON，并由独立读取检查。这里使用可变本地真实页面，能重复验证结构变化，不依赖公网稳定性。",
    "BeautifulSoup · 标签选择与表格行",
    ["把取得网页、解析文档和提取单元格分成三个问题。", "先缩小到目标表格，核对表头和数据行的区别。", "页面中有其他表格或单元格带空白时，检查结果是否仍来自正确位置。"],
    """import requests
from bs4 import BeautifulSoup
with requests.get('http://127.0.0.1:8000/page',timeout=2) as response:
    status,content=response.status_code,response.content
soup=BeautifulSoup(content,'html.parser')
table=soup.find('table',id='stations')
records=[]
if table:
    for row in table.find_all('tr'):
        cells=row.find_all('td')
        if len(cells)!=2:
            continue
        try:
            value=int(cells[1].get_text(strip=True))
        except ValueError:
            continue
        records.append({'name':cells[0].get_text(' ',strip=True),'value':value})
with open('stations.json','w',encoding='utf-8') as f:
    json.dump(records,f,ensure_ascii=False,indent=2)
with requests.get('http://127.0.0.1:8000/missing',timeout=2) as missing:
    absent=missing.status_code
result=[status,len(content)>0,absent,records]""",
    [("普通表格",{'html':'<table id="stations"><tr><th>站点</th><th>值</th></tr><tr><td>北</td><td>3</td></tr></table>'},[200,True,404,[{'name':'北','value':3}]]),
     ("多表嵌套",{'html':'<table><tr><td>忽略</td><td>99</td></tr></table><table id="stations"><tr><td>南<b>门</b></td><td> -2 </td></tr></table>'},[200,True,404,[{'name':'南 门','value':-2}]]),
     ("不规则行",{'html':'<table id="stations"><tr><td>缺值</td></tr><tr><td>错误</td><td>雨</td></tr><tr><td>中</td><td>0</td></tr></table>'},[200,True,404,[{'name':'中','value':0}]]),
     ("缺表",{'html':'<html><h1>暂无数据</h1></html>'},[200,True,404,[]])], "call:get call:BeautifulSoup call:find call:find_all call:get_text call:dump"),files=HTTP_FILES,commands=HTTP_COMMANDS,
    extra_validator="""saved=json.loads((workspace/'stations.json').read_text(encoding='utf-8'))
expected_rows=expected[3]
checks.append({'id':'saved-scrape','expected':expected_rows,'actual':saved,'passed':saved==expected_rows})
""",extra_expected=lambda d:[{'id':'saved-scrape','expected':
        [{'name':'北','value':3}] if '<td>北</td>' in d['html'] else [{'name':'南 门','value':-2}] if '南<b>' in d['html'] else [{'name':'中','value':0}] if '<td>中</td>' in d['html'] else []}])

http_evidence(SCRAPE, ['/page','/missing'])
GROUPS = [group("html_scraping_workshop", "网页结构采集", [SCRAPE], "requests_json_analysis", "services")]
