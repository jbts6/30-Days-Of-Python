"""真实NumPy数组、类型、逐元素运算与索引赋值。"""
from .d15_support import group, lesson, project

CREATE = project(lesson("numpy_array_types", "数组的形状与类型", "d24.numpy_array_creation d24.numpy_shape_dtype_size",
    "从values列表创建int数组、从tuple(values)创建float数组、创建bool数组；从matrix创建二维int数组。输出[三种数组tolist,二维shape列表,size,int数组astype(float)列表,astype(str)列表,astype(bool)列表,四个dtype.kind]。",
    "NumPy数组把同类型数值放在统一结构中，dtype决定存储和运算方式；bool把0转False，非零转True。shape表示每个维度长度，size是全部元素数，二维非方阵更容易检查行列是否颠倒。astype返回转换后的数组，不会原地修改原数组；tolist把NumPy标量转成可写JSON的Python值。整数的具体位宽可能随平台变化，因此核对kind而非假设int64。",
    "ndarray · dtype、shape、ndim 与 size",
    ["分清数组元素的类型和整个数组的形状。", "行数、列数、维度数、总元素数各自描述什么？", "检查布尔数组如何表示零和非零值。"],
    """import numpy as np
a=np.array(data['values'],dtype=int)
b=np.array(tuple(data['values']),dtype=float)
c=np.array(data['values'],dtype=bool)
matrix=np.array(data['matrix'],dtype=int)
result=[a.tolist(),b.tolist(),c.tolist(),list(matrix.shape),int(matrix.size),a.astype(float).tolist(),a.astype(str).tolist(),a.astype(bool).tolist(),[a.dtype.kind,b.dtype.kind,c.dtype.kind,matrix.dtype.kind]]""",
    [(label,dict(values=v,matrix=m),[v,[float(x) for x in v],[bool(x) for x in v],[len(m),len(m[0])],len(m)*len(m[0]),[float(x) for x in v],[str(x) for x in v],[bool(x) for x in v],['i','f','b','i']])
     for label,v,m in [('非方阵',[0,2,-1],[[1,2,3],[4,5,6]]),('空向量',[],[[0,0]]),('单列',[5],[[1],[2],[3]]),('布尔转换',[-2,0,3],[[9]])]], "call:array call:astype call:tolist"))

ARITHMETIC = project(lesson("numpy_vector_operations", "七种逐元素运算", "d24.numpy_vector_arithmetic",
    "创建 values 的浮点数组，与非零 scalar 依次做加、减、乘、普通除法、整除、取余和乘方。各结果用 NumPy 保留六位小数，转成列表，按顺序写入 result.json。",
    "NumPy算术对每个元素执行运算，标量会广播到整个数组。/是真除法，//是向下取整除法，负数时尤其不同于截断；%与向下取整配套，**表示幂。本课只用非零标量且数据规模很小，强调同一表达式替代逐项Python循环的向量化语义。浮点显示统一保留6位避免无关尾差。",
    "ndarray · 广播与逐元素算术",
    ["一个标量和一整组值运算时，结果形状由什么决定？", "负数的整除与余数尤其容易和截断混淆。", "把数组交给 JSON 之前，确认类型已经能被序列化。"],
    """import numpy as np
a=np.array(data['values'],dtype=float)
s=data['scalar']
result=[np.round(value,6).tolist() for value in [a+s,a-s,a*s,a/s,a//s,a%s,a**s]]""",
    [(label,dict(values=values,scalar=s),[[round(op(float(v),s),6) for v in values] for op in [lambda a,b:a+b,lambda a,b:a-b,lambda a,b:a*b,lambda a,b:a/b,lambda a,b:a//b,lambda a,b:a%b,lambda a,b:a**b]])
     for label,values,s in [('正数',[2,4],2),('负数',[-3,0,3],2),('空数组',[],3),('一步幂',[1,5],1)]], "call:array call:round call:tolist"))

INDEX = project(lesson("numpy_index_grids", "行列切片与网格赋值", "d24.numpy_index_slice d24.numpy_assign_zero_one",
    "matrix至少2×3。保存第一行、第二列、前2行后2列矩形、双轴反转；copy后把[0,0]改value、[-1,-1]改-value。输出上述5项，再输出与原形状相同的int zeros与ones。",
    "二维数组在同一对方括号中用逗号分开行与列。单个整数选定一个位置并消去对应的轴，切片则保留这一维。省略两端时可以选中整条轴，负步长可以倒序。基础切片常与原数组共享存储，copy 会创建独立副本。zeros 和 ones 接收形状与元素类型。",
    "二维索引、切片与视图",
    ["先确定逗号两侧分别控制哪个轴。", "选取一行和选取一块矩形，得到的维数是否相同？", "修改角落后，检查之前保存的片段有没有跟着改变。"],
    """import numpy as np
a=np.array(data['matrix'],dtype=int)
result=[a[0].tolist(),a[:,1].tolist(),a[:2,-2:].tolist(),a[::-1,::-1].tolist()]
b=a.copy()
b[0,0]=data['value']
b[-1,-1]=-data['value']
result += [b.tolist(),np.zeros(a.shape,dtype=int).tolist(),np.ones(a.shape,dtype=int).tolist()]""",
    [("非方阵",dict(matrix=[[1,2,3],[4,5,6]],value=9),[[1,2,3],[2,5],[[2,3],[5,6]],[[6,5,4],[3,2,1]],[[9,2,3],[4,5,-9]],[[0,0,0],[0,0,0]],[[1,1,1],[1,1,1]]]),
     ("三行",dict(matrix=[[1,0,2],[3,0,4],[5,0,6]],value=7),[[1,0,2],[0,0,0],[[0,2],[0,4]],[[6,0,5],[4,0,3],[2,0,1]],[[7,0,2],[3,0,4],[5,0,-7]],[[0,0,0]]*3,[[1,1,1]]*3]),
     ("四列",dict(matrix=[[1,2,3,4],[5,6,7,8]],value=0),[[1,2,3,4],[2,6],[[3,4],[7,8]],[[8,7,6,5],[4,3,2,1]],[[0,2,3,4],[5,6,7,0]],[[0]*4]*2,[[1]*4]*2]),
     ("负值",dict(matrix=[[-1,-2,-3],[-4,-5,-6]],value=-8),[[-1,-2,-3],[-2,-5],[[-2,-3],[-5,-6]],[[-6,-5,-4],[-3,-2,-1]],[[-8,-2,-3],[-4,-5,8]],[[0]*3]*2,[[1]*3]*2])], "call:array call:copy call:zeros call:ones"))

GROUPS=[group("numpy_array_basics","NumPy数组基础",[CREATE,ARITHMETIC,INDEX],"statistics_class_report","weather")]
