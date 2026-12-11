"""异常边界和参数拆装。"""
from .d15_support import group, lesson

FLOW = lesson("exception_event_flow", "异常的完整路径", "d17.multiple_exception_handlers d17.exception_else_finally d17.exception_object",
    "计算10/int(raw)，分别处理TypeError、ValueError、ZeroDivisionError，记录异常类型。raw='unknown'时raise RuntimeError('未知故障')；宽泛except记录'说明:'+str(error)后重新raise。输出 [事件列表, 数值或None]；未知错误的外层传播事件在收尾之后。",
    "try只放可能失败的操作，多个except按异常类型处理。else只在try未抛异常时执行，finally无论成功、已捕获还是继续传播都会执行。except Exception as error可读取异常对象，但宽泛捕获应在明确边界记录后重新raise；本关内层不吞掉RuntimeError，外层仅观察传播顺序。类型名比不同Python版本可能变化的错误全文更稳定。",
    "events=[]\ntry:\n    value=int('8')\nexcept ValueError as error:\n    events.append(type(error).__name__)\nelse:\n    events.append('成功')\nfinally:\n    events.append('收尾')",
    ["内层try先记录'开始'，为unknown显式raise RuntimeError('未知故障')。", "三个except各记录类型名，else记录'成功'，finally记录'收尾'。", "外层except RuntimeError追加'传播:RuntimeError'；初始value=None。"],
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
    "在try中计算12/int(raw)；成功输出['成功',结果]，分别捕获TypeError、ValueError、ZeroDivisionError并输出[类型名,None]。不得使用同一个宽泛except替代三个分支。",
    "同一个计算表达式可以在不同阶段失败：int([])不接受列表而报TypeError，int('雨')接受字符串类型但内容无效而报ValueError，int('0')转换成功但随后除零。异常处理应对应失败原因，让调用者知道应改输入类型、内容还是业务值。成功路径不应执行任何except，else适合集中处理成功返回。",
    "try:\n    value=12/int('4')\nexcept ValueError:\n    print('内容非法')\nelse:\n    print(value)  # 3.0",
    ["把转换和除法放在同一个try中，但使用三个except子句。", "except TypeError as error可用type(error).__name__取得稳定类型名。", "else构造成功结果，最后统一print(repr(result))。"],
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
    "用first,*middle,last拆分items（至少2项），用*将prefix、middle、suffix保序合并；定义pair(a,b)返回a+b，用pair(*[first,last])调用。输出 [first,middle,last,合并列表,首尾和,items]。",
    "赋值中的星号接收剩余元素，结果始终是列表，即使剩余0项。函数调用中的*则把序列拆成多个位置参数；列表字面量中的*把元素展开加入新列表。三种写法方向不同，但都保留原有顺序，不自动去重，也不修改来源。固定接收项比输入多时仍会报ValueError。",
    "first,*rest,last=[4,5,6,7]\nprint(rest)  # [5,6]\nprint([0,*rest,9])  # [0,5,6,9]",
    ["first,*middle,last=items，middle可能为空。", "merged=[*prefix,*middle,*suffix]，不要用set去重。", "pair需要两个参数；pair(*[first,last])展开恰好两个值。"],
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
    "定义dispatch(*args,**kwargs)，返回 [args类型名,kwargs类型名,sum(args),按键排序的键值对列表]；定义label(name,role)返回name+':'+role，以显式关键字和**person各调用一次。输出 [dispatch结果,两次label结果]。",
    "定义函数时*args把额外位置参数收进元组，**kwargs把额外关键字参数收进字典；调用时*和**又将容器展开。**映射的键必须是字符串且与参数名匹配，重复提供同一参数会报TypeError。kwargs并不是对象的特殊属性，它只是常用变量名。排序输出能让任意字段的显示顺序明确。",
    "def label(name,role):\n    return name+':'+role\nprint(label(**{'role':'侦察','name':'阿青'}))  # 阿青:侦察",
    ["dispatch内部用type(args).__name__和type(kwargs).__name__核对容器。", "键值对用[[key,kwargs[key]] for key in sorted(kwargs)]。", "label(name=person['name'],role=person['role'])与label(**person)应完全相同。"],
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
