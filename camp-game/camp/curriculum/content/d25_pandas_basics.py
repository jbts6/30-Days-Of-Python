"""Series、DataFrame与真实CSV探索。"""
from .d15_support import group, lesson, project

SERIES = project(lesson("pandas_series_sources", "带索引的一维数据", "d25.series_creation",
    "分别从values列表（默认索引）、values与labels自定义索引、mapping字典、scalar广播到labels、np.linspace(0,1,len(labels))构造Series。输出每份[index.tolist(),values.tolist()]；linspace值round6。",
    "Series把一维值与索引绑定，默认索引是0开始的整数，也可以用有意义的站点标签。字典的键成为索引，标量配多项索引会广播复制。索引不是普通列表位置，后续列运算会按标签对齐。NumPy生成的连续数列也可交给Series；空索引与空输入保持空，不凭空创建一项。",
    "import pandas as pd\ns=pd.Series([7,9],index=['north','south'])\nprint(s.index.tolist())  # ['north','south']\nprint(pd.Series(3,index=['a','b']).tolist())  # [3,3]",
    ["五份数据使用同一个pd.Series入口，但参数来源不同。", "list与labels长度相等，字典顺序保留输入顺序。", "输出索引和值两部分，最后一份先round(6)。"],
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
    "import pandas as pd\na=pd.DataFrame([['北',2]],columns=['name','value'])\nb=pd.DataFrame({'name':['北'],'value':[2]})\nprint(a.equals(b))  # True",
    ["a=pd.DataFrame(rows,columns=['name','value'])。", "b用两个列列表；c用每行转换的字典并显式columns处理空表。", "空表dtype可能因构造方式不同，用astype(object)后比较equals，数据值不变。"],
    """import pandas as pd
rows=data['rows']
a=pd.DataFrame(rows,columns=['name','value']).astype(object)
b=pd.DataFrame({'name':[row[0] for row in rows],'value':[row[1] for row in rows]}).astype(object)
c=pd.DataFrame([dict(zip(['name','value'],row)) for row in rows],columns=['name','value']).astype(object)
result=[[frame.to_dict('records') for frame in [a,b,c]],list(a.shape),a.columns.tolist(),a.equals(b) and b.equals(c)]""",
    [(label,{'rows':rows},[[[{'name':row[0],'value':row[1]} for row in rows]]*3,[len(rows),2],['name','value'],True]) for label,rows in [('双行',[['甲',2],['乙',5]]),('空表',[]),('零值',[['零',0]]),('重复名称',[['同名',1],['同名',-1]])]], "call:DataFrame call:to_dict call:equals"))

CSV = project(lesson("pandas_csv_exploration", "从 CSV 查找灯号", "d25.csv_exploration",
    "把csv_text写readings.csv并pd.read_csv，value列转pd.to_numeric。输出[head(2)的name列表,tail(2)的name列表,shape,columns,value列类型名,describe中count/mean/min/max（round6，空值None）]。",
    "read_csv从真实文件推断列与类型，head和tail默认5行，本关指定2行便于查看边界；不足2行时全部返回。df['value']是Series，df[['value']]仍是DataFrame。describe给数值列的计数、中心与分布摘要，本关抽取count、mean、min、max，空数据用None表示无统计量而非伪造0。",
    "import pandas as pd\ndf=pd.DataFrame({'value':[1,3,5]})\nprint(df['value'].describe()['mean'])  # 3.0\nprint(df.shape)  # (3,1)",
    ["先write_text再pd.read_csv('readings.csv')，不能直接DataFrame(input)。", "summary=df['value'].describe()，按指定四个键提取。", "pd.isna(value)为True时输出None，其他转float并round6。"],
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
