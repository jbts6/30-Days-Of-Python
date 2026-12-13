"""列对齐、数值清洗与文本报告。"""
from .d15_support import group, lesson, project

DERIVED = project(lesson("pandas_aligned_columns", "单位换算与索引对齐", "d25.column_create_modify d25.column_round_dtype",
    "由 records 创建以 name 为索引的 DataFrame。检查身高和体重文字，无法转换时输出“非法数字”和姓名列表。成功时用 astype 转成浮点数，新增米制身高 height_m、体重除以身高米数平方的 BMI（两位小数）、按 year 和 birth 计算的 age。按位置加入 tags，并通过 Series 按姓名对齐 bonus。输出还原索引后的记录、BMI 的 dtype.kind 和原索引列表。",
    "列表赋列按位置对应，Series 赋列按索引标签对齐。pandas.to_numeric 可以把不合法的数字标成缺失值，astype 转换整列类型。数值列可以逐项运算，round 保留数值类型，reset_index 可以把索引移回普通列。",
    "Series 对齐、astype 与布尔索引",
    ["转换失败时，要能把有问题的单元格追溯到姓名。", "以列表赋列和以带标签的序列赋列，按什么对齐？", "检查身高单位和索引恢复后的字段，留意缺失的奖励项。"],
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

OUTLIER = project(lesson("pandas_outlier_replacement", "改正异常的读数", "d25.boolean_filter_outlier",
    "values建立value列。value>limit视为异常，其余正常；只用正常值均值替换异常。输出[异常行索引,正常行索引,替换均值或None,修复后value列表]；全异常写None，空表均值None。结果round6。",
    "布尔掩码是一列与数据行对齐的真假值。loc 按标签或掩码选择行与列，既能读取也能写入。mean 只统计传给它的样本，空样本没有可用均值。缺失值和数值零的统计含义不同。",
    "布尔掩码与缺失值",
    ["哪些值参与均值，哪些值才需要被替换？", "检查恰好等于阈值的记录被归到哪一边。", "如果没有可用的正常读数，就没有可靠的替换均值。"],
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
    "把 csv_text 写入 news.csv 并用 pandas 读取，title 的缺失值填为空串，转成文字。用 str.contains 忽略大小写查找含 Python 或 JavaScript 的标题，缺失值视为不匹配。输出全部标题列表、匹配标题列表、匹配数、匹配占比（六位小数，空表为 0）、“共N条，技术标题M条”报告。",
    "文本列仍是Series，可使用.str批量执行字符串操作。contains适合关键词包含判断，case=False统一大小写，na=False明确缺失值不匹配；本关先填空便于输出完整标题。一个标题同时含两种语言也只算一行，Java不会误当JavaScript，JavaScript也不要求单词边界。报告中的数字必须来自实际筛选结果，不编造发现。",
    "Series.str · 缺失文本与模式匹配",
    ["空标题应如何参与分母和匹配判断？", "同一标题命中两个词时，报告按标题计数还是按词计数？", "核对大小写、只出现 Java 的标题和完全空的表格。"],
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
