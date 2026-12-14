"""林间演练场的双对象接口和公开的系统调用代码。"""
import ast


BATTLE_TEMPLATE = """class Bot:
    def __init__(self, guard, guard_gain, power):
        pass

    def defend(self):
        pass

    def strike(self, god):
        pass


class Guardian:
    def __init__(self, barrier, retaliation):
        pass"""


BATTLE_VALIDATOR = """def test():
    bot = Bot(0, guard_gain, power)
    god = Guardian(barrier, retaliation)
    for action in actions:
        if action == "防御":
            bot.defend()
        else:
            bot.strike(god)
        print(action, bot.guard, god.barrier)

    if god.barrier == 0 and bot.guard >= 0:
        print("通路打开")
    else:
        print("再试一次")

test()"""


_INTERFACES = ast.parse(BATTLE_TEMPLATE).body


def _method_error(owner, expected, methods):
    name = f"{owner}.{expected.name}"
    matches = [node for node in methods if isinstance(node, ast.FunctionDef) and node.name == expected.name]
    if len(matches) != 1:
        return f"请在 {owner} 类里定义一次 {name} 方法，对照左侧的方法框架检查拼写。"
    method = matches[0]
    args = method.args
    if (len(args.posonlyargs + args.args) != len(expected.args.args) or args.kwonlyargs
            or args.vararg or args.kwarg or method.decorator_list):
        return f"{name} 的参数和调用方式不匹配。请对照方法框架：def {expected.name}({ast.unparse(expected.args)}):"
    if all(isinstance(node, ast.Pass) or isinstance(node, ast.Expr) and isinstance(node.value, ast.Constant)
           for node in method.body):
        return f"请补全 {name} 的方法体，替换掉 pass 后再运行。"
    return ""


def battle_error(tree):
    """核对两个对象的调用接口，方法行为交给实际运行检验。"""
    classes = [node for node in tree.body if isinstance(node, ast.ClassDef)]
    if len(classes) != len(tree.body):
        return "只保留 Bot 和 Guardian 两个类。创建对象、循环和打印结果都由左侧的 test() 完成。"
    for interface in _INTERFACES:
        matches = [node for node in classes if node.name == interface.name]
        if len(matches) != 1 or matches[0].decorator_list:
            return f"请按方法框架定义一个 {interface.name} 类，系统会用它创建对象。"
        for method in interface.body:
            error = _method_error(interface.name, method, matches[0].body)
            if error:
                return error
    if len(classes) != len(_INTERFACES):
        return "这里只需要 Bot 和 Guardian 两个类。"
    if any(isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id == "print"
           for node in ast.walk(tree)):
        return "方法里只需要更新属性，不用打印。左侧的 test() 会记录每一回合并判断通路是否打开。"
    return ""
