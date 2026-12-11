"""形状、堆叠与重复模式。"""
from .d15_support import group, lesson, project

RESHAPE = project(lesson("numpy_reshape_copy", "形状变换与副本", "d24.numpy_reshape_flatten",
    "把values建数组，reshape(rows,cols)，flatten后若非空将flat[0]改99；输出[二维数组,flat列表,原数组列表]。元素数不匹配则输出'形状不匹配'。",
    "reshape不改变元素数量，只改变查看维度；新形状的乘积必须等于size。flatten返回独立的一维副本，改变它不应改动二维数组或原数组。本关通过改副本第一项验证这个区别。不要用只打印shape的程序代替数据变换，预期还核对元素顺序和原数据是否保留。",
    "import numpy as np\na=np.array([2,4,6,8]).reshape(2,2)\nb=a.flatten(); b[0]=0\nprint(a.tolist())  # [[2,4],[6,8]]",
    ["try里调用a.reshape(data['rows'],data['cols'])。", "b.flatten()后检查flat.size再改第一项。", "except ValueError只返回'形状不匹配'，成功返回三份实际数据。"],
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
    "a、b为一维数组；输出[hstack列表,hstack形状,vstack列表或'长度不匹配',tile(a,times)列表,repeat(a,times)列表]。",
    "hstack把一维向量首尾连接，所以长度可以不同；vstack把向量变成多行，要求每行长度一致。tile重复整个序列，repeat逐个元素重复，两者长度可能相同而顺序不同。空向量和times=0都应有合理空结果；必须实际调用四个NumPy函数，不能把不同语义都写成列表乘法。",
    "import numpy as np\nprint(np.tile([1,2],2).tolist())  # [1,2,1,2]\nprint(np.repeat([1,2],2).tolist())  # [1,1,2,2]",
    ["h=np.hstack([a,b])，形状list(h.shape)。", "vstack放try，ValueError时给指定文本。", "tile和repeat都使用同一个times，以突出顺序区别。"],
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
    "棋盘是二维索引规律的综合应用。偶数行的奇数列为1，奇数行的偶数列为1，其余保留0；a[::2,1::2]和a[1::2,::2]对应两种格子。步长切片自然覆盖奇数尺寸，不需要假设行列数相同。用sum计算1的总数还能检查边缘行列有没有遗漏。",
    "import numpy as np\na=np.zeros((2,3),dtype=int)\na[::2,1::2]=1\na[1::2,::2]=1\nprint(a.tolist())  # [[0,1,0],[1,0,1]]",
    ["shape使用输入rows与cols，dtype=int。", "两条切片赋值分别覆盖偶行奇列和奇行偶列。", "int(board.sum())转换为可序列化整数。"],
    """import numpy as np
board=np.zeros((data['rows'],data['cols']),dtype=int)
board[::2,1::2]=1
board[1::2,::2]=1
result=[board.tolist(),int(board.sum())]""",
    [(label,dict(rows=r,cols=c),[[[(i+j)%2 for j in range(c)] for i in range(r)],sum((i+j)%2 for i in range(r) for j in range(c))]) for label,r,c in [('偶数',2,4),('奇数',3,3),('单行',1,5),('单格',1,1)]], "call:zeros call:sum node:Slice"))

GROUPS=[group("numpy_shape_patterns","数组形状与模式",[RESHAPE,STACK,BOARD],"numpy_index_grids","weather")]
