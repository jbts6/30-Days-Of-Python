"""伙伴蓝图：按赋值顺序核对现场输入、实例属性和输出之间的关系。"""
import ast


def _assignment(statement):
    if isinstance(statement, ast.Assign):
        return statement.targets, statement.value
    if isinstance(statement, ast.AnnAssign) and statement.value is not None:
        return [statement.target], statement.value
    writes = [node for node in ast.walk(statement)
              if isinstance(node, (ast.Name, ast.Attribute)) and isinstance(node.ctx, (ast.Store, ast.Del))]
    return writes, None


def _name_parameter(scout):
    initializer = next((method for method in reversed(scout.body)
                        if isinstance(method, ast.FunctionDef) and method.name == "__init__"), None)
    if not initializer:
        return None
    positional = initializer.args.posonlyargs + initializer.args.args
    parameters = positional[1:] + initializer.args.kwonlyargs
    if not positional or not parameters:
        return None
    receiver = positional[0].arg
    parameter = parameters[0].arg
    sources = {parameter: parameter}
    saved = None
    for statement in initializer.body:
        if isinstance(statement, ast.Return):
            break
        targets, value = _assignment(statement)
        source = sources.get(value.id) if isinstance(value, ast.Name) else None
        for target in targets:
            if isinstance(target, ast.Name):
                sources[target.id] = source
            elif (isinstance(target, ast.Attribute) and target.attr == "name"
                  and isinstance(target.value, ast.Name) and target.value.id == receiver):
                saved = source
    return saved


def _origin(value, bindings, parameter):
    match value:
        case ast.Name(id=name):
            return bindings.get(name)
        case ast.Call(func=ast.Name(id=func), args=args, keywords=keywords) if bindings.get(func) == "Scout":
            argument = args[0] if args else next((item.value for item in keywords if item.arg == parameter), None)
            if isinstance(argument, ast.Name) and bindings.get(argument.id) == "input":
                return "instance"
        case ast.Attribute(value=owner, attr="name"):
            if isinstance(owner, (ast.Name, ast.Call)) and _origin(owner, bindings, parameter) == "instance":
                return "stored_name"
        case ast.Call(func=ast.Name(id=func), args=[argument]) if bindings.get(func) == "str":
            return _origin(argument, bindings, parameter)
        case ast.JoinedStr(values=[ast.FormattedValue(value=formatted)]):
            return _origin(formatted, bindings, parameter)
    return None


def blueprint_error(tree):
    """只把从本次输入创建的 Scout 实例读出的名字计作有效输出。"""
    scouts = [node for node in tree.body if isinstance(node, ast.ClassDef) and node.name == "Scout"]
    if len(scouts) != 1:
        return "用 class 定义一个 Scout 类，伙伴会按照这份蓝图创建。"
    parameter = _name_parameter(scouts[0])
    if not parameter:
        return "在 Scout 的 __init__ 里，把传入的名字保存到 self.name。"
    bindings = {"partner_name": "input", "print": "print", "str": "str"}
    printed = False
    for statement in tree.body:
        if isinstance(statement, (ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef)):
            bindings[statement.name] = "Scout" if statement is scouts[0] else None
            continue
        targets, value = _assignment(statement)
        origin = _origin(value, bindings, parameter)
        for target in targets:
            if isinstance(target, ast.Name):
                bindings[target.id] = origin
            elif isinstance(target, ast.Attribute) and target.attr == "name":
                return "创建伙伴时就要保存名字，不要在创建后重新给 .name 赋值。"
        if not isinstance(statement, ast.Expr):
            continue
        call = statement.value
        if isinstance(call, ast.Call) and isinstance(call.func, ast.Name) and bindings.get(call.func.id) == "print":
            if len(call.args) != 1 or _origin(call.args[0], bindings, parameter) != "stored_name":
                return "用 partner_name 创建 Scout 实例，再打印这个实例的 .name，而不是直接打印输入。"
            printed = True
    if not printed:
        return "用 partner_name 创建 Scout 实例，再用 print 输出这个实例的 .name。"
    return ""
