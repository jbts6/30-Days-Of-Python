"""序列、复数、矩阵运算和按轴统计。"""
from .d15_support import group, lesson, project

SEQUENCES = project(lesson("numpy_sequences_complex", "等差等距与复数", "d24.numpy_sequences d24.numpy_complex",
    "用 NumPy 生成从 start 到 stop 的 arange 步长序列、两组 num 项的 linspace 序列（含终点和不含终点）、指数从 0 到 2 的三项 logspace 序列。把 real 与 imag 配对构造 complex128 数组。依次输出四组序列、实部与虚部对列表、复数类型的 kind，浮点数保留六位。",
    "arange以步长控制，终点半开；linspace以数量控制，默认包含终点，endpoint=False则排除。logspace在线性指数位置生成10的幂，因此0到2的3点是1、10、100，不是1、50、100。复数包含实部与虚部，complex128保留两者，不能astype(float)丢掉虚部。JSON不直接支持复数，所以拆成实虚部对。",
    "arange、linspace、logspace 与复数数组",
    ["步长和样本数是两种不同的约束。", "检查是否包含终点，以及对数间隔以什么为基准。", "实部与虚部按位置对应，最终数组应保留复数类型。"],
    """import numpy as np
start,stop,step,num=data['start'],data['stop'],data['step'],data['num']
z=np.array([complex(r,i) for r,i in zip(data['real'],data['imag'])],dtype=np.complex128)
result=[np.arange(start,stop,step).tolist(),np.round(np.linspace(start,stop,num),6).tolist(),np.round(np.linspace(start,stop,num,endpoint=False),6).tolist(),np.logspace(0,2,3).tolist(),np.stack([z.real,z.imag],axis=1).tolist(),z.dtype.kind]""",
    [("上升",dict(start=0,stop=4,step=2,num=3,real=[1,0],imag=[2,-1]),[[0,2],[0.0,2.0,4.0],[0.0,1.333333,2.666667],[1.0,10.0,100.0],[[1.0,2.0],[0.0,-1.0]],'c']),
     ("下降",dict(start=4,stop=0,step=-2,num=3,real=[-2],imag=[3]),[[4,2],[4.0,2.0,0.0],[4.0,2.666667,1.333333],[1.0,10.0,100.0],[[-2.0,3.0]],'c']),
     ("单个点",dict(start=1,stop=5,step=2,num=1,real=[0],imag=[0]),[[1,3],[1.0],[1.0],[1.0,10.0,100.0],[[0.0,0.0]],'c']),
     ("负区间",dict(start=-3,stop=1,step=1,num=2,real=[3],imag=[-4]),[[-3,-2,-1,0],[-3.0,1.0],[-3.0,-1.0],[1.0,10.0,100.0],[[3.0,-4.0]],'c'])], "call:arange call:linspace call:logspace call:array"))

LINEAR = project(lesson("numpy_linear_algebra", "点积矩阵积与行列式", "d24.numpy_matrix_array d24.numpy_linear_algebra",
    "用 NumPy 计算 u 与 v 的点积（维度不符时记为“维度不匹配”）、两个二阶方阵 a 与 b 的矩阵积及逐元素积、a 的行列式（保留六位小数）。再用 matrix 和 asarray 完成类型转换，把副本的第一行清零。依次输出四个计算结果和改过的数组。",
    "向量点积把对应乘积求和，矩阵乘法用左行与右列点积；数组的*是逐元素乘，因此与matmul结果一般不同。二维行列式ad-bc可手算验证。原教材使用np.matrix，这里只认识旧接口并用asarray转回推荐的ndarray；新项目优先array和matmul，避免matrix的*语义混淆。维度不相容应明确反馈。",
    "dot、matmul、逐元素乘法与行列式",
    ["写下左右操作数的形状，标出需要相等的维度。", "逐项相乘和行列配对求和得到的数值通常不同。", "确认维度不适用的部分能单独报告，其他计算仍然执行。"],
    """import numpy as np
a,b=np.array(data['a']),np.array(data['b'])
try:
    dot=int(np.dot(data['u'],data['v']))
except ValueError:
    dot='维度不匹配'
converted=np.asarray(np.matrix(a)).copy()
converted[0,:]=0
result=[dot,np.matmul(a,b).tolist(),(a*b).tolist(),round(float(np.linalg.det(a)),6),converted.tolist()]""",
    [("一般矩阵",dict(u=[1,2],v=[3,4],a=[[1,2],[3,4]],b=[[2,0],[1,2]]),[11,[[4,4],[10,8]],[[2,0],[3,8]],-2.0,[[0,0],[3,4]]]),
     ("单位矩阵",dict(u=[0,0],v=[2,3],a=[[1,0],[0,1]],b=[[4,5],[6,7]]),[0,[[4,5],[6,7]],[[4,0],[0,7]],1.0,[[0,0],[0,1]]]),
     ("奇异矩阵",dict(u=[-1,2],v=[3,-4],a=[[1,2],[2,4]],b=[[1,0],[0,1]]),[-11,[[1,2],[2,4]],[[1,0],[0,4]],0.0,[[0,0],[2,4]]]),
     ("维度错误",dict(u=[1,2],v=[3],a=[[2,0],[0,3]],b=[[1,1],[1,1]]),['维度不匹配',[[2,2],[3,3]],[[2,0],[0,3]],6.0,[[0,0],[0,3]]])], "call:dot call:matmul call:det call:matrix call:asarray"))

AXIS = project(lesson("numpy_axis_statistics", "按列与按行归约", "d24.numpy_axis_reductions",
    "将matrix转float数组；对axis=0、axis=1分别计算min、max、sum、mean，round6并tolist。输出[按列四项,按行四项]。",
    "axis表示被归约掉的维度。二维axis=0把各行合并，得到每列统计；axis=1把各列合并，得到每行统计。不要把axis=0理解为‘只看第0行’。非方阵能直观看到结果长度：2×3数组按列得到3项，按行得到2项。均值可能是小数，dtype=float避免整数截断。",
    "axis · 归约与结果形状",
    ["先标明哪一个维度会在统计后消失。", "用一个行数和列数不同的数组判断结果长度。", "检查平均值有没有因为过早转成整数而丢失小数。"],
    """import numpy as np
a=np.array(data['matrix'],dtype=float)
result=[]
for axis in [0,1]:
    result.append([np.round(value,6).tolist() for value in [a.min(axis=axis),a.max(axis=axis),a.sum(axis=axis),a.mean(axis=axis)]])""",
    [("2乘3",{'matrix':[[1,2,3],[4,5,6]]},[[[1.,2.,3.],[4.,5.,6.],[5.,7.,9.],[2.5,3.5,4.5]],[[1.,4.],[3.,6.],[6.,15.],[2.,5.]]]),
     ("单列",{'matrix':[[1],[3],[5]]},[[[1.],[5.],[9.],[3.]],[[1.,3.,5.],[1.,3.,5.],[1.,3.,5.],[1.,3.,5.]]]),
     ("负数",{'matrix':[[-2,0,2],[2,4,6]]},[[[-2.,0.,2.],[2.,4.,6.],[0.,4.,8.],[0.,2.,4.]],[[-2.,2.],[2.,6.],[0.,12.],[0.,4.]]]),
     ("单行",{'matrix':[[2,4,6,8]]},[[[2.,4.,6.,8.],[2.,4.,6.,8.],[2.,4.,6.,8.],[2.,4.,6.,8.]],[[2.],[8.],[20.],[5.]]])], "call:min call:max call:sum call:mean"))

GROUPS=[group("numpy_numeric_tools","数值序列与矩阵",[SEQUENCES,LINEAR,AXIS],"numpy_checkerboard","weather")]
