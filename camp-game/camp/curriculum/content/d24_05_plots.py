"""真实Matplotlib与Seaborn图形，同时核验轴与数据。"""
from .d15_support import group, lesson, project

HISTOGRAM = project(lesson("matplotlib_histogram", "直方图读分布", "d24.plot_histogram",
    "用matplotlib的fig,ax=plt.subplots(figsize=(4,3))，ax.hist(values,bins=[0,2,4,6])，标题Distribution，x轴Value，y轴Count，保存histogram.png（dpi=80）。result=[计数列表,边界列表,标题,x轴名,y轴名]；保留全局fig、ax供真实图形核验。",
    "直方图按数值区间统计数量，不是给每个样本画一根柱。bins的边界通常左闭右开，最后一格包含右端点，因此值6进入最后一格。fig代表整个图，ax代表坐标区域；标签帮助读者理解变量与单位。容器使用Agg后端保存PNG，不调用交互窗口。图像必须真实可解码、严格小于1000000字节，校验还会检查实际柱高和轴文字。",
    "import matplotlib.pyplot as plt\nfig,ax=plt.subplots(figsize=(4,3))\ncounts,edges,_=ax.hist([1,1,3],bins=[0,2,4])\nprint(counts.tolist())  # [2.0,1.0]\nfig.savefig('demo.png',dpi=80)",
    ["ax.hist返回counts、edges、patches；不要另画bar代替直方图。", "ax.set(title='Distribution',xlabel='Value',ylabel='Count')。", "fig.tight_layout()后savefig；result从返回值和ax.get_*读取。"],
    """import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
fig,ax=plt.subplots(figsize=(4,3))
counts,edges,_=ax.hist(data['values'],bins=[0,2,4,6])
ax.set(title='Distribution',xlabel='Value',ylabel='Count')
fig.tight_layout()
fig.savefig('histogram.png',dpi=80)
result=[counts.tolist(),edges.tolist(),ax.get_title(),ax.get_xlabel(),ax.get_ylabel()]""",
    [(label,{'values':values},[counts,[0.0,2.0,4.0,6.0],'Distribution','Value','Count']) for label,values,counts in [('边界',[0,1,2,3,4,6],[2.0,2.0,2.0]),('空样本',[],[0.0,0.0,0.0]),('集中',[1,1,1],[3.0,0.0,0.0]),('末端点',[6],[0.0,0.0,1.0])]], "call:subplots call:hist call:savefig"),artifacts=['histogram.png'],
    extra_validator="""import runpy
import matplotlib.image as mpimg
scope=runpy.run_path(str(workspace/'main.py'))
axis=scope['ax']
observed=[[float(p.get_height()) for p in axis.patches],[float(axis.patches[0].get_x())]+[float(p.get_x()+p.get_width()) for p in axis.patches],axis.get_title(),axis.get_xlabel(),axis.get_ylabel()]
image=mpimg.imread(workspace/'histogram.png')
valid=observed==expected and image.size>0 and 0<(workspace/'histogram.png').stat().st_size<1000000
checks.append({'id':'real-histogram','expected':True,'actual':bool(valid),'passed':bool(valid)})
""",extra_expected=lambda d:[{'id':'real-histogram','expected':True}])

LINE = project(lesson("matplotlib_relation_line", "关系曲线与刻度", "d24.plot_line",
    "x为输入列表，y=a*x+b；使用ax.plot(x,y,marker='o')。标题Relation，x轴Time，y轴Reading，xticks=x，保存line.png（4×3英寸,dpi80）。result=[x,y,标题,x轴名,y轴名,刻度列表]；保留全局fig、ax。",
    "折线图展示按顺序排列的点之间的关系。x和y长度必须相同，先根据输入计算y再绘图；点的坐标比截图外观更能验证数据正确性。xlabel、ylabel和title说明含义，xticks控制显示哪些横轴位置。本课有负斜率、常量和单点情形，不能把一张固定图作为所有场景的答案。",
    "import matplotlib.pyplot as plt\nx=[0,2,4]; y=[3*v+1 for v in x]\nfig,ax=plt.subplots(); ax.plot(x,y,marker='o')\nax.set(xlabel='Time',ylabel='Reading',title='Relation')",
    ["y用输入a与b计算；保留x的顺序。", "ax.set_xticks(data['x'])确保指定刻度。", "结果用ax.lines[0].get_xdata/get_ydata与轴文字读取。"],
    """import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
x=data['x']; y=[data['a']*value+data['b'] for value in x]
fig,ax=plt.subplots(figsize=(4,3))
ax.plot(x,y,marker='o')
ax.set(title='Relation',xlabel='Time',ylabel='Reading')
ax.set_xticks(x)
fig.tight_layout()
fig.savefig('line.png',dpi=80)
result=[x,y,ax.get_title(),ax.get_xlabel(),ax.get_ylabel(),ax.get_xticks().tolist()]""",
    [(label,dict(x=x,a=a,b=b),[x,[a*v+b for v in x],'Relation','Time','Reading',x]) for label,x,a,b in [('上升',[0,1,2],2,1),('下降',[-1,0,2],-1,3),('常量',[0,3,6],0,5),('单点',[2],3,-1)]], "call:plot call:set_xticks call:savefig"),artifacts=['line.png'],
    extra_validator="""import runpy
import matplotlib.image as mpimg
scope=runpy.run_path(str(workspace/'main.py'))
axis=scope['ax']
line=axis.lines[0]
observed=[line.get_xdata().tolist(),line.get_ydata().tolist(),axis.get_title(),axis.get_xlabel(),axis.get_ylabel(),axis.get_xticks().tolist()]
image=mpimg.imread(workspace/'line.png')
valid=len(axis.lines)==1 and observed==expected and image.size>0 and 0<(workspace/'line.png').stat().st_size<1000000
checks.append({'id':'real-line-data','expected':True,'actual':bool(valid),'passed':bool(valid)})
""",extra_expected=lambda d:[{'id':'real-line-data','expected':True}])

DISTRIBUTION = project(lesson("seaborn_normal_distribution", "采样与密度形状", "d24.plot_distribution",
    "用RandomState(seed).normal(mean,std,size=500)生成samples，sns.histplot(samples,bins=12,kde=True,ax=ax)绘制；标题Normal sample，x轴Value，y轴Count，保存distribution.png（4×3,dpi80）。result=[样本数,柱数,标题,存在密度曲线]；保留fig、ax、samples。",
    "Seaborn在Matplotlib坐标轴上提供统计绘图。histplot展示区间频数，kde=True叠加平滑密度形状；密度曲线是估计，不表示每个样本点。mean移动分布中心，std改变展开程度；固定种子便于复现。本关不使用已弃用的distplot。校验器检查真实样本、柱高、轴标签和曲线，既不能只保存空图，也不能伪造描述JSON。",
    "import numpy as np,seaborn as sns,matplotlib.pyplot as plt\nvalues=np.random.RandomState(5).normal(10,2,500)\nfig,ax=plt.subplots(); sns.histplot(values,bins=12,kde=True,ax=ax)",
    ["先按固定seed与参数生成500项，不能直接绘制理论曲线替代样本。", "sns.histplot传入ax，柱形与密度线留在同一坐标区域。", "len(ax.patches)应为12，len(ax.lines)>0；保存后文件需小于1000000字节。"],
    """import numpy as np,seaborn as sns,matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
samples=np.random.RandomState(data['seed']).normal(data['mean'],data['std'],500)
fig,ax=plt.subplots(figsize=(4,3))
sns.histplot(samples,bins=12,kde=True,ax=ax)
ax.set(title='Normal sample',xlabel='Value',ylabel='Count')
fig.tight_layout()
fig.savefig('distribution.png',dpi=80)
result=[int(samples.size),len(ax.patches),ax.get_title(),len(ax.lines)>0]""",
    [(label,dict(seed=s,mean=m,std=d),[500,12,'Normal sample',True]) for label,s,m,d in [('标准',0,0,1),('平移',1,10,1),('变宽',8,0,3),('负中心',42,-5,2)]], "call:normal call:histplot call:savefig"),artifacts=['distribution.png'],
    extra_validator="""import runpy,numpy as np
import matplotlib.image as mpimg
scope=runpy.run_path(str(workspace/'main.py'))
axis,samples=scope['ax'],scope['samples']
reference=np.random.RandomState(input_data['seed']).normal(input_data['mean'],input_data['std'],500)
heights=np.histogram(reference,bins=12)[0]
image=mpimg.imread(workspace/'distribution.png')
valid=(np.array_equal(samples,reference) and np.allclose([p.get_height() for p in axis.patches],heights) and len(axis.lines)>0 and axis.get_title()=='Normal sample' and axis.get_xlabel()=='Value' and axis.get_ylabel()=='Count' and image.size>0 and 0<(workspace/'distribution.png').stat().st_size<1000000)
checks.append({'id':'real-seaborn-distribution','expected':True,'actual':bool(valid),'passed':bool(valid)})
""",extra_expected=lambda d:[{'id':'real-seaborn-distribution','expected':True}])

GROUPS=[group("scientific_plot_workshop","样本与关系绘图",[HISTOGRAM,LINE,DISTRIBUTION],"numpy_normal_samples","weather")]
