"""形状、堆叠与重复模式。"""
from .d15_support import group, lesson, project

RESHAPE = project(lesson("numpy_reshape_copy", "形状变换与副本", "d24.numpy_reshape_flatten",
    "把 values 创建为数组，用 reshape 改为 rows 行 cols 列。用 flatten 展平，非空时把展平结果的首项改为 99。依次输出二维结果、展平列表、原数组列表。元素数不匹配时输出“形状不匹配”。",
    "reshape不改变元素数量，只改变查看维度；新形状的乘积必须等于size。flatten返回独立的一维副本，改变它不应改动二维数组或原数组。本关通过改副本第一项验证这个区别。不要用只打印shape的程序代替数据变换，预期还核对元素顺序和原数据是否保留。",
    "reshape、flatten 与内存共享",
    ["改变形状前后，哪一个数量必须一致？", "一维结果是否和原数组共用底层存储？", "改变一维结果后重新看二维数组，同时考虑输入为空的情况。"],
    """import numpy as np
a=np.array(data['values'])
try:
    b=a.reshape(data['rows'],data['cols'])
    flat=b.flatten()
    if flat.size:
        flat[0]=99
    result=[b.tolist(),flat.tolist(),a.tolist()]
except ValueError:
    result='形状不匹配'""",
    [("2乘3",dict(values=[1,2,3,4,5,6],rows=2,cols=3),[[[1,2,3],[4,5,6]],[99,2,3,4,5,6],[1,2,3,4,5,6]]),
     ("3乘2",dict(values=[1,2,3,4,5,6],rows=3,cols=2),[[[1,2],[3,4],[5,6]],[99,2,3,4,5,6],[1,2,3,4,5,6]]),
     ("不匹配",dict(values=[1,2,3],rows=2,cols=2),'形状不匹配'),
     ("空形状",dict(values=[],rows=0,cols=3),[[],[],[]])], "call:reshape call:flatten"))

STACK = project(lesson("numpy_stack_repeat", "横竖组合与重复", "d24.numpy_stack d24.numpy_tile_repeat",
    "用 hstack 和 vstack 组合一维数组 a、b，并用 tile 和 repeat 分别将 a 整段和逐项重复 times 次。依次输出横向结果、横向形状、纵向结果和两种重复结果。纵向无法组合时该项记为“长度不匹配”。",
    "hstack把一维向量首尾连接，所以长度可以不同；vstack把向量变成多行，要求每行长度一致。tile重复整个序列，repeat逐个元素重复，两者长度可能相同而顺序不同。空向量和times=0都应有合理空结果；必须实际调用四个NumPy函数，不能把不同语义都写成列表乘法。",
    "hstack、vstack、tile 与 repeat",
    ["区分沿轴拼接和增加一个维度。", "整段重复与把每个元素重复多次，顺序有什么差别？", "两段长度不相同时，检查哪种堆叠要求它们一致。"],
    """import numpy as np
a,b=np.array(data['a']),np.array(data['b'])
h=np.hstack([a,b])
try:
    v=np.vstack([a,b]).tolist()
except ValueError:
    v='长度不匹配'
result=[h.tolist(),list(h.shape),v,np.tile(a,data['times']).tolist(),np.repeat(a,data['times']).tolist()]""",
    [("等长",dict(a=[1,2],b=[3,4],times=2),[[1,2,3,4],[4],[[1,2],[3,4]],[1,2,1,2],[1,1,2,2]]),
     ("不等长",dict(a=[1],b=[2,3],times=3),[[1,2,3],[3],'长度不匹配',[1,1,1],[1,1,1]]),
     ("空向量",dict(a=[],b=[],times=2),[[],[0],[[],[]],[],[]]),
     ("零次重复",dict(a=[-1,0],b=[1,2],times=0),[[-1,0,1,2],[4],[[-1,0],[1,2]],[],[]])], "call:hstack call:vstack call:tile call:repeat"))

BOARD = project(lesson("numpy_checkerboard", "切片构造棋盘", "d24.numpy_checkerboard",
    "创建rows×cols的int zeros；用两组步长为2的切片赋1，使左上为0、横竖相邻格不同。输出[棋盘列表,1的数量]。",
    "二维数组的两个轴可以独立切片，冒号分隔起点、终点和步长。步长控制在该轴上每次跨过几个位置，起点决定选中哪一组格子。给一个切片赋标量时，NumPy 会把值写到全部选中的格子里。",
    "二维步长切片与广播赋值",
    ["画一个小矩形，分别观察奇数行和偶数行。", "横向相邻和纵向相邻的格子都应不同。", "用奇数行、奇数列验证边界，再核对左上角。"],
    """import numpy as np
board=np.zeros((data['rows'],data['cols']),dtype=int)
board[::2,1::2]=1
board[1::2,::2]=1
result=[board.tolist(),int(board.sum())]""",
    [(label,dict(rows=r,cols=c),[[[(i+j)%2 for j in range(c)] for i in range(r)],sum((i+j)%2 for i in range(r) for j in range(c))]) for label,r,c in [('偶数',2,4),('奇数',3,3),('单行',1,5),('单格',1,1)]], "call:zeros call:sum node:Slice"))

GROUPS=[group("numpy_shape_patterns","数组形状与模式",[RESHAPE,STACK,BOARD],"numpy_index_grids","weather")]
