"""Series、DataFrame与真实CSV探索。"""
from .d15_support import group, lesson, project

SERIES = project(lesson("pandas_series_sources", "带索引的一维数据", "d25.series_creation",
    "分别用 values 的默认索引和 labels 索引、mapping 字典、向 labels 广播的 scalar、从 0 到 1 且与 labels 等长的 linspace 等距序列创建五份 Series。每份输出索引列表和值列表，等距值保留六位小数。",
    "Series把一维值与索引绑定，默认索引是0开始的整数，也可以用有意义的站点标签。字典的键成为索引，标量配多项索引会广播复制。索引不是普通列表位置，后续列运算会按标签对齐。NumPy生成的连续数列也可交给Series；空索引与空输入保持空，不凭空创建一项。",
    "pandas.Series · 索引与数据来源",
    ["分别标出每种数据来源怎样确定索引。", "字典已有键，标量却没有自己的长度，二者如何获得标签？", "检查自定义标签的顺序与原始值是否对齐。"],
    """import pandas as pd,numpy as np
series=[pd.Series(data['values']),pd.Series(data['values'],index=data['labels']),pd.Series(data['mapping']),pd.Series(data['scalar'],index=data['labels']),pd.Series(np.linspace(0,1,len(data['labels']))).round(6)]
result=[[s.index.tolist(),s.tolist()] for s in series]""",
    [("两个标签",dict(values=[2,4],labels=['a','b'],mapping={'x':7,'y':9},scalar=3),[[[0,1],[2,4]],[['a','b'],[2,4]],[['x','y'],[7,9]],[['a','b'],[3,3]],[[0,1],[0.0,1.0]]]),
     ("空数据",dict(values=[],labels=[],mapping={},scalar=0),[[[],[]]]*5),
     ("单项",dict(values=[-1],labels=['甲'],mapping={'乙':2},scalar=5),[[[0],[-1]],[['甲'],[-1]],[['乙'],[2]],[['甲'],[5]],[[0],[0.0]]]),
     ("三项",dict(values=[0,1,2],labels=['z','x','y'],mapping={'k':0},scalar=-2),[[[0,1,2],[0,1,2]],[['z','x','y'],[0,1,2]],[['k'],[0]],[['z','x','y'],[-2,-2,-2]],[[0,1,2],[0.0,0.5,1.0]]])], "call:Series call:linspace"))

FRAME = project(lesson("pandas_dataframe_sources", "三种来源同一张表", "d25.dataframe_creation",
    "rows每项[name,value]。分别从列表的列表（columns指定）、列字典、记录字典列表构造DataFrame，列顺序name/value。输出[三份to_dict('records'),第一份shape,列名,三表equals一致]。",
    "DataFrame是带行列标签的二维表。列表的列表默认不知道列含义，需显式columns；列字典要求各列等长；记录字典列表按字段组成表。本题空表也必须保留name/value两列。equals除数据还比较结构与类型，这比只比打印外观可靠。构造方法是数据入口选择，不是三种不同业务结果。",
    "DataFrame · 行记录与列映射",
    ["分别画出按行组织和按列组织的数据。", "列表中的记录怎样和列名一一对应？", "没有任何数据行时，表中仍需保留哪些列？"],
    """import pandas as pd
rows=data['rows']
a=pd.DataFrame(rows,columns=['name','value']).astype(object)
b=pd.DataFrame({'name':[row[0] for row in rows],'value':[row[1] for row in rows]}).astype(object)
c=pd.DataFrame([dict(zip(['name','value'],row)) for row in rows],columns=['name','value']).astype(object)
result=[[frame.to_dict('records') for frame in [a,b,c]],list(a.shape),a.columns.tolist(),a.equals(b) and b.equals(c)]""",
    [(label,{'rows':rows},[[[{'name':row[0],'value':row[1]} for row in rows]]*3,[len(rows),2],['name','value'],True]) for label,rows in [('双行',[['甲',2],['乙',5]]),('空表',[]),('零值',[['零',0]]),('重复名称',[['同名',1],['同名',-1]])]], "call:DataFrame call:to_dict call:equals"))

CSV = project(lesson("pandas_csv_exploration", "从 CSV 查找灯号", "d25.csv_exploration",
    "把 csv_text 写入 readings.csv，再用 pandas 读取，用 to_numeric 转换 value 列。输出开头两行与末尾两行的 name 列表、表格形状、列名、value 列类型名和 describe 中的计数、均值、最小值、最大值。统计结果保留六位，缺失用 None。",
    "read_csv 将带表头的文本读成 DataFrame。head 和 tail 接受行数，数据不足时只返回已有行。按一个列名选择通常得到 Series，按列名列表选择仍得到表格。to_numeric 解析数值，describe 按统计量名称提供非空计数、均值和分布信息。",
    "read_csv、数值转换与 describe",
    ["先辨认读入后哪一列需要参与统计。", "部分查看、表格形状和统计摘要对应不同的对象。", "当记录不足两条时，核对首尾预览和统计项。"],
    """import pandas as pd
Path('readings.csv').write_text(data['csv_text'],encoding='utf-8')
frame=pd.read_csv('readings.csv')
frame['value']=pd.to_numeric(frame['value'])
summary=frame['value'].describe()
stats=[None if pd.isna(summary[key]) else round(float(summary[key]),6) for key in ['count','mean','min','max']]
result=[frame.head(2)['name'].tolist(),frame.tail(2)['name'].tolist(),list(frame.shape),frame.columns.tolist(),type(frame['value']).__name__,stats]""",
    [("三行",{'csv_text':'name,value\nA,1\nB,3\nC,5\n'},[['A','B'],['B','C'],[3,2],['name','value'],'Series',[3.0,3.0,1.0,5.0]]),
     ("单行",{'csv_text':'name,value\nA,0\n'},[['A'],['A'],[1,2],['name','value'],'Series',[1.0,0.0,0.0,0.0]]),
     ("空表",{'csv_text':'name,value\n'},[[],[],[0,2],['name','value'],'Series',[0.0,None,None,None]]),
     ("负数",{'csv_text':'name,value\nX,-4\nY,2\n'},[['X','Y'],['X','Y'],[2,2],['name','value'],'Series',[2.0,-1.0,-4.0,2.0]])], "call:read_csv call:head call:tail call:describe"))

GROUPS=[group("pandas_table_basics","Pandas索引与表格",[SERIES,FRAME,CSV],"seaborn_normal_distribution","weather")]
