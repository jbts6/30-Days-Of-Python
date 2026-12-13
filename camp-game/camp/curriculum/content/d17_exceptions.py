"""异常边界和参数拆装。"""
from .d15_support import group, lesson

FLOW = lesson("exception_event_flow", "异常的完整路径", "d17.multiple_exception_handlers d17.exception_else_finally d17.exception_object",
    "把 raw 转成整数，计算 10 除以它的值。成功记录“成功”，分别处理类型错误、值错误、除零错误并记录异常名。raw 为 unknown 时抛出消息为“未知故障”的 RuntimeError，在通用分支记录“说明:消息”后重新抛出。每次记录“收尾”，外层收到异常时再记“传播:类型名”。输出事件列表和数值，失败时数值记为 None。",
    "try只放可能失败的操作，多个except按异常类型处理。else只在try未抛异常时执行，finally无论成功、已捕获还是继续传播都会执行。except Exception as error可读取异常对象，但宽泛捕获应在明确边界记录后重新raise；本关内层不吞掉RuntimeError，外层仅观察传播顺序。类型名比不同Python版本可能变化的错误全文更稳定。",
    "try、except、else、finally 与 raise",
    ["标出仅成功时发生的动作和无论如何都要发生的动作。", "区分内层处理的错误和继续向外传递的错误。", "对照事件顺序，检查向外抛出时清理动作是否已经发生。"],
    """events, value = [], None
try:
    try:
        events.append('开始')
        if raw == 'unknown':
            raise RuntimeError('未知故障')
        value = 10 / int(raw)
    except TypeError as error:
        events.append(type(error).__name__)
    except ValueError as error:
        events.append(type(error).__name__)
    except ZeroDivisionError as error:
        events.append(type(error).__name__)
    except Exception as error:
        events.append('说明:' + str(error))
        raise
    else:
        events.append('成功')
    finally:
        events.append('收尾')
except RuntimeError as error:
    events.append('传播:' + type(error).__name__)
result = [events, value]
print(repr(result))""",
    [("成功",{"raw":"2"},[['开始','成功','收尾'],5.0]),("转换失败",{"raw":"雨"},[['开始','ValueError','收尾'],None]),
     ("除零",{"raw":"0"},[['开始','ZeroDivisionError','收尾'],None]),("未知故障",{"raw":"unknown"},[['开始','说明:未知故障','收尾','传播:RuntimeError'],None])], "node:Try node:Raise")

DISPATCH = lesson("exception_type_dispatch", "四种输入四条路径", "d17.multiple_exception_handlers",
    "把 raw 转为整数，计算 12 除以该数的结果。成功输出由“成功”和结果组成的列表。分别处理 TypeError、ValueError、ZeroDivisionError，失败时输出异常类型名和 None 组成的列表。",
    "同一个计算表达式可以在不同阶段失败：int([])不接受列表而报TypeError，int('雨')接受字符串类型但内容无效而报ValueError，int('0')转换成功但随后除零。异常处理应对应失败原因，让调用者知道应改输入类型、内容还是业务值。成功路径不应执行任何except，else适合集中处理成功返回。",
    "异常分派与具体异常类型",
    ["参数类型不合适与文字内容无法转换各自在哪一步发生？", "转换成功之后，除法还有什么失败的可能？", "核对每种错误只进入自己的分支，正常结果只记录一次。"],
    """try:
    value=12/int(raw)
except TypeError as error:
    result=[type(error).__name__,None]
except ValueError as error:
    result=[type(error).__name__,None]
except ZeroDivisionError as error:
    result=[type(error).__name__,None]
else:
    result=['成功',value]
print(repr(result))""",
    [("可转换",{'raw':'4'},['成功',3.0]),("不接受列表",{'raw':[]},['TypeError',None]),
     ("文字非法",{'raw':'雨'},['ValueError',None]),("除零",{'raw':'0'},['ZeroDivisionError',None])], "node:Try call:int")

UNPACK = lesson("starred_manifest", "变长清单拆装", "d17.starred_unpacking d17.iterable_spreading",
    "用星号解包把 items 分成首项、中间列表和末项，再用星号合并 prefix、中间列表和 suffix。定义两数相加的 pair，展开首尾两项调用。依次输出首项、中间列表、末项、合并列表、首尾和、原列表。",
    "赋值中的星号接收剩余元素，结果始终是列表，即使剩余0项。函数调用中的*则把序列拆成多个位置参数；列表字面量中的*把元素展开加入新列表。三种写法方向不同，但都保留原有顺序，不自动去重，也不修改来源。固定接收项比输入多时仍会报ValueError。",
    "星号解包与可迭代对象展开",
    ["先确定两端固定的元素。", "星号在赋值左侧与在容器或调用内部起的作用不同。", "当中间没有元素时，检查相邻两段的先后和类型。"],
    """first, *middle, last = items
def pair(a,b):
    return a+b
result = [first,middle,last,[*prefix,*middle,*suffix],pair(*[first,last]),items]
print(repr(result))""",
    [("两项",dict(items=[1,2],prefix=[],suffix=[]),[1,[],2,[],3,[1,2]]),
     ("中间多项",dict(items=[2,3,4,5],prefix=[0],suffix=[9]),[2,[3,4],5,[0,3,4,9],7,[2,3,4,5]]),
     ("重复项",dict(items=[1,1,1],prefix=[1],suffix=[1]),[1,[1],1,[1,1,1],2,[1,1,1]]),
     ("负值",dict(items=[-3,0,4],prefix=[8,9],suffix=[]),[-3,[0],4,[8,9,0],1,[-3,0,4]])], "node:Starred node:FunctionDef")

PACK = lesson("keyword_dispatch", "位置与关键字打包", "d17.dict_unpacking d17.args_kwargs_packing",
    "用 dispatch 收集由 numbers 和 fields 展开的位置和关键字参数，返回两种容器的类型名、位置参数之和、按键排序的键值对列表。另用 label 将 name 与 role 用英文冒号连接。输出 dispatch 的结果、显式关键字与展开 person 两种调用 label 的结果。",
    "定义函数时*args把额外位置参数收进元组，**kwargs把额外关键字参数收进字典；调用时*和**又将容器展开。**映射的键必须是字符串且与参数名匹配，重复提供同一参数会报TypeError。kwargs并不是对象的特殊属性，它只是常用变量名。排序输出能让任意字段的显示顺序明确。",
    "*args 与 **kwargs · 收集和展开",
    ["区分按位置收到的值和按名称收到的值。", "先检查函数内部看到的两种容器类型。", "核对关键字结果的排序，确保展开时没有丢掉名称。"],
    """def dispatch(*args, **kwargs):
    return [type(args).__name__,type(kwargs).__name__,sum(args),[[key,kwargs[key]] for key in sorted(kwargs)]]
def label(name,role):
    return name+':'+role
result = [dispatch(*numbers,**fields),[label(name=person['name'],role=person['role']),label(**person)]]
print(repr(result))""",
    [("无额外项",dict(numbers=[],fields={},person={'name':'甲','role':'值班'}),[['tuple','dict',0,[]],['甲:值班','甲:值班']]),
     ("多参数",dict(numbers=[1,2,3],fields={'z':9,'a':2},person={'name':'乙','role':'巡逻'}),[['tuple','dict',6,[['a',2],['z',9]]],['乙:巡逻','乙:巡逻']]),
     ("负数",dict(numbers=[-2,2],fields={'x':0},person={'name':'丙','role':''}),[['tuple','dict',0,[['x',0]]],['丙:','丙:']]),
     ("单参数",dict(numbers=[7],fields={'flag':True},person={'name':'丁','role':'维修'}),[['tuple','dict',7,[['flag',True]]],['丁:维修','丁:维修']])], "node:FunctionDef node:Starred")

GROUPS = [group("exception_and_unpacking", "异常路径与参数装配", [DISPATCH,FLOW, UNPACK, PACK], "duration_arithmetic")]
