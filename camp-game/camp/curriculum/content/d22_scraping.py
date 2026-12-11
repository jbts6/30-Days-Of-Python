"""请求真实HTML、定位目标表并保存清理记录。"""
from .d15_support import group, lesson, project
from .d20_http import HTTP_FILES, HTTP_COMMANDS, http_evidence

SCRAPE = project(lesson("html_table_to_json", "网页表格采集", "d22.fetch_html d22.beautifulsoup_select d22.scrape_table_json",
    "requests读取/page的content，用BeautifulSoup(...,'html.parser')找id='stations'表；find_all('tr')逐行取td，恰好两格且第二格可int才保留。第一格get_text(' ',strip=True)，保存stations.json。另请求/missing，输出[200,HTML字节数>0,404,记录列表]；无目标表输出空列表。",
    "HTTP负责取得字节，BeautifulSoup负责解释HTML树，两步不能混淆。页面可能有多张表，先按属性定位目标表，再遍历其行。表头th、不规则缺格行、无效数值都应明确跳过；嵌套标签用get_text提取完整文字。抓取后保存结构化JSON，并由独立读取检查。这里使用可变本地真实页面，能重复验证结构变化，不依赖公网稳定性。",
    "from bs4 import BeautifulSoup\nsoup=BeautifulSoup('<table id=\"x\"><tr><td>北<b>门</b></td></tr></table>','html.parser')\nprint(soup.find('table',id='x').find('td').get_text(' ',strip=True))  # 北 门",
    ["with requests.get(...,timeout=2)读取content和status_code，不能用固定HTML替代网络。", "table=soup.find('table',id='stations')；不存在则不遍历。", "每行cells=row.find_all('td')，长度为2后尝试int，捕获ValueError跳过；json.dump保存。"],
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
