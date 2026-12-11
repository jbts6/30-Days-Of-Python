"""列对齐、数值清洗与文本报告。"""
from .d15_support import group, lesson, project

DERIVED = project(lesson("pandas_aligned_columns", "单位换算与索引对齐", "d25.column_create_modify d25.column_round_dtype",
    "用records建立以name为索引的DataFrame，height_cm/weight为数字字符串。先定位无法转换的姓名，失败输出['非法数字',姓名列表]。成功astype(float)，height_m=height_cm/100，BMI=weight/height_m**2并round(2)，age=year-birth；加入tags列表列，再以bonus映射建立Series赋bonus列。输出[reset_index后的records, BMI的dtype.kind, 原索引列表]。",
    "列表赋列按位置对应，Series赋列按索引标签对齐，即使bonus键顺序相反也不能串人。字符串数字不能直接参与乘除，先用to_numeric(errors='coerce')定位非法值，再astype转换。round保留数值类型，不是字符串格式化；厘米需先换算米，BMI才有正确单位。年龄采用输入年份减出生年，是按年近似，不涉及生日日期。",
    "import pandas as pd\ndf=pd.DataFrame({'v':[1,2]},index=['a','b'])\ndf['bonus']=pd.Series({'b':20,'a':10})\nprint(df['bonus'].tolist())  # [10,20]",
    ["frame.set_index('name')，两列to_numeric检查isna后取非法索引。", "成功分支height_cm和weight分别astype(float)，然后计算新列。", "frame['tags']=tags是位置赋值；frame['bonus']=pd.Series(bonus)是标签对齐。"],
    """import pandas as pd
frame=pd.DataFrame(data['records']).set_index('name')
invalid=pd.to_numeric(frame['height_cm'],errors='coerce').isna()|pd.to_numeric(frame['weight'],errors='coerce').isna()
if invalid.any():
    result=['非法数字',frame.index[invalid].tolist()]
else:
    frame['height_cm']=frame['height_cm'].astype(float)
    frame['weight']=frame['weight'].astype(float)
    frame['height_m']=frame['height_cm']/100
    frame['BMI']=(frame['weight']/frame['height_m']**2).round(2)
    frame['age']=data['year']-frame['birth']
    frame['tags']=data['tags']
    frame['bonus']=pd.Series(data['bonus'])
    result=[frame.reset_index().to_dict('records'),frame['BMI'].dtype.kind,frame.index.tolist()]""",
    [("反序对齐",dict(records=[{'name':'A','height_cm':'200','weight':'80','birth':2000},{'name':'B','height_cm':'160','weight':'64','birth':2005}],year=2025,tags=['甲','乙'],bonus={'B':2,'A':1}),[[{'name':'A','height_cm':200.0,'weight':80.0,'birth':2000,'height_m':2.0,'BMI':20.0,'age':25,'tags':'甲','bonus':1},{'name':'B','height_cm':160.0,'weight':64.0,'birth':2005,'height_m':1.6,'BMI':25.0,'age':20,'tags':'乙','bonus':2}],'f',['A','B']]),
     ("小数数值",dict(records=[{'name':'C','height_cm':'175','weight':'70','birth':1990}],year=2025,tags=['丙'],bonus={'C':3}),[[{'name':'C','height_cm':175.0,'weight':70.0,'birth':1990,'height_m':1.75,'BMI':22.86,'age':35,'tags':'丙','bonus':3}],'f',['C']]),
     ("非法身高",dict(records=[{'name':'D','height_cm':'高','weight':'60','birth':2000}],year=2025,tags=['丁'],bonus={'D':0}),['非法数字',['D']]),
     ("非法体重",dict(records=[{'name':'E','height_cm':'180','weight':'未知','birth':1995}],year=2025,tags=['戊'],bonus={'E':0}),['非法数字',['E']])], "call:DataFrame call:to_numeric call:astype call:Series call:round"))

OUTLIER = project(lesson("pandas_outlier_replacement", "筛选之后真实写回", "d25.boolean_filter_outlier",
    "values建立value列。value>limit视为异常，其余正常；只用正常值均值替换异常。输出[异常行索引,正常行索引,替换均值或None,修复后value列表]；全异常写None，空表均值None。结果round6。",
    "布尔掩码是一列与行对齐的真假值，df.loc[mask,'value']既能读取也能赋值。仅算出替换值不会改变表，必须显式写回。为了避免异常值抬高自己的替换基准，只对正常样本mean；若没有正常样本，就没有可靠均值，本题用缺失值表示。阈值是明示业务规则，不宣称统计上所有极端值都是错误。",
    "import pandas as pd\ndf=pd.DataFrame({'value':[2,4,100]})\nbad=df['value']>10\ndf.loc[bad,'value']=df.loc[~bad,'value'].mean()\nprint(df['value'].tolist())  # [2,4,3]",
    ["mask=frame['value']>limit，正常掩码为~mask。", "normal=frame.loc[~mask,'value']，为空则replacement=None。", "frame.loc[mask,'value']=replacement；输出时把NaN转换None。"],
    """import pandas as pd
frame=pd.DataFrame({'value':data['values']},dtype=float)
mask=frame['value']>data['limit']
bad,good=frame.index[mask].tolist(),frame.index[~mask].tolist()
normal=frame.loc[~mask,'value']
replacement=round(float(normal.mean()),6) if len(normal) else None
frame.loc[mask,'value']=replacement
cleaned=[None if pd.isna(value) else round(float(value),6) for value in frame['value']]
result=[bad,good,replacement,cleaned]""",
    [("一项异常",dict(values=[10,20,100],limit=30),[[2],[0,1],15.0,[10.0,20.0,15.0]]),
     ("全异常",dict(values=[50,60],limit=20),[[0,1],[],None,[None,None]]),
     ("无异常含边界",dict(values=[0,10,20],limit=20),[[],[0,1,2],10.0,[0.0,10.0,20.0]]),
     ("空表",dict(values=[],limit=5),[[],[],None,[]])], "call:DataFrame call:mean"))

TITLES = project(lesson("pandas_title_report", "新闻标题筛选报告", "d25.title_filter_report",
    "把csv_text写news.csv并read_csv，title列fillna('').astype(str)。用str.contains正则python|javascript，case=False、na=False筛选。输出[全部标题列表,匹配标题列表,匹配数,匹配数/总数(6位,空表0),报告]；报告为'共N条，技术标题M条'。",
    "文本列仍是Series，可使用.str批量执行字符串操作。contains适合关键词包含判断，case=False统一大小写，na=False明确缺失值不匹配；本关先填空便于输出完整标题。一个标题同时含两种语言也只算一行，Java不会误当JavaScript，JavaScript也不要求单词边界。报告中的数字必须来自实际筛选结果，不编造发现。",
    "import pandas as pd\ns=pd.Series(['PYTHON tips',None,'Java'])\nprint(s.str.contains('python|javascript',case=False,na=False).tolist())  # [True,False,False]",
    ["read_csv后titles=frame['title'].fillna('').astype(str)。", "mask=titles.str.contains(r'python|javascript',case=False,na=False)。", "count=int(mask.sum())，total=len(titles)，空表比例设0.0。"],
    r"""import pandas as pd
Path('news.csv').write_text(data['csv_text'],encoding='utf-8')
frame=pd.read_csv('news.csv')
titles=frame['title'].fillna('').astype(str)
mask=titles.str.contains(r'python|javascript',case=False,na=False)
count,total=int(mask.sum()),len(titles)
result=[titles.tolist(),titles[mask].tolist(),count,round(count/total,6) if total else 0.0,f'共{total}条，技术标题{count}条']""",
    [("大小写",{'csv_text':'title,id\nPYTHON tips,1\nJavaScript news,2\nRain,3\n'},[['PYTHON tips','JavaScript news','Rain'],['PYTHON tips','JavaScript news'],2,0.666667,'共3条，技术标题2条']),
     ("空标题",{'csv_text':'title,id\n,1\nJava,2\n'},[['','Java'],[],0,0.0,'共2条，技术标题0条']),
     ("双关键词",{'csv_text':'title,id\nPython and JAVASCRIPT,1\n'},[['Python and JAVASCRIPT'],['Python and JAVASCRIPT'],1,1.0,'共1条，技术标题1条']),
     ("空表",{'csv_text':'title,id\n'},[[],[],0,0.0,'共0条，技术标题0条'])], "call:read_csv call:fillna call:contains"))

GROUPS=[group("pandas_transform_report","数据修复与报告",[DERIVED,OUTLIER,TITLES],"pandas_csv_exploration","weather")]
