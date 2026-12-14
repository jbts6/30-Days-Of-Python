"""补课概念与算法捷径检查；真实输出仍须全部运行通过。"""
import ast
import io
import tokenize
from types import CodeType

FORBIDDEN = {"sorted", "sort", "index", "bisect", "bisect_left", "bisect_right",
             "insort", "insort_left", "insort_right", "min", "max", "eval", "exec", "__import__"}


def _returned_callable_names(function):
    parents = {child: parent for parent in ast.walk(function)
               for child in ast.iter_child_nodes(parent)}
    names = set()
    for node in ast.walk(function):
        if not isinstance(node, ast.Return):
            continue
        scope = parents.get(node)
        while scope is not None and not isinstance(scope, (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda)):
            scope = parents.get(scope)
        if scope is function:
            if isinstance(node.value, ast.Lambda):
                names.add('<lambda>')
            elif isinstance(node.value, ast.Name):
                names.add(node.value.id)
    return names


def _function_features(tree):
    features = set()
    functions = {node.name: node for node in tree.body if isinstance(node, ast.FunctionDef)}
    for function in functions.values():
        order = ','.join(ast.unparse(decorator) for decorator in function.decorator_list)
        features.add('decorators:' + function.name + ':' + order)
        try:
            # 只编译作用域信息；不运行学生函数、默认参数或装饰器。
            compiled = compile(ast.Module(body=[function], type_ignores=[]), '<lesson-structure>', 'exec')
        except SyntaxError:
            continue
        factory = next(value for value in compiled.co_consts
                       if isinstance(value, CodeType) and value.co_name == function.name)
        parameters = {arg.arg for arg in function.args.posonlyargs + function.args.args + function.args.kwonlyargs}
        returned = _returned_callable_names(function)
        for child in factory.co_consts:
            if isinstance(child, CodeType) and child.co_name in returned:
                captured = parameters & set(factory.co_cellvars) & set(child.co_freevars)
                features.update('closure:' + function.name + ':' + name for name in captured)
    return features


def _features(nodes):
    calls = {node.func.id if isinstance(node.func, ast.Name) else node.func.attr
             for node in nodes if isinstance(node, ast.Call) and isinstance(node.func, (ast.Name, ast.Attribute))}
    features = {"call:" + name for name in calls}
    features |= {"node:" + type(node).__name__ for node in nodes}
    features |= _function_features(nodes[0])
    if "list" in calls or "copy" in calls or any(isinstance(node, ast.Slice) for node in nodes):
        features.add("copy")
    loops = [node for node in nodes if isinstance(node, (ast.For, ast.While))]
    if loops:
        features.add("loop")
    if any(loop.orelse for loop in loops):
        features.add("loop_else")
    if any(isinstance(loop, ast.While) and loop.orelse for loop in loops):
        features.add("while_else")
    if any(any(isinstance(child, ast.Return) for child in ast.walk(loop)) for loop in loops):
        features.add("return_loop")
    if any(any(isinstance(child, (ast.For, ast.While)) for child in ast.walk(loop) if child is not loop) for loop in loops):
        features.add("nested_loop")
    if any(isinstance(node, ast.If) and any(isinstance(child, ast.If) for child in node.body) for node in nodes):
        features.add("nested_if")
    if any(isinstance(node, ast.Assign) and isinstance(node.value, ast.Tuple)
           and any(isinstance(target, ast.Tuple) and all(isinstance(x, ast.Subscript) for x in target.elts)
                   for target in node.targets) for node in nodes):
        features.add("swap")
    return features, calls


def concept_error(lesson, required, code, algorithm=False):
    """核对输入变量、指定概念和明确禁止的算法捷径。"""
    try:
        nodes = list(ast.walk(ast.parse(code)))
    except SyntaxError:
        return "先修复语法，再运行全部公开条件。"
    names = {node.id for node in nodes if isinstance(node, ast.Name) and isinstance(node.ctx, ast.Load)}
    if not set(lesson["roles"]) <= names:
        return "使用上方全部现场变量，不要写死某一组结果。"
    features, calls = _features(nodes)
    if any(token.type == tokenize.COMMENT for token in tokenize.generate_tokens(io.StringIO(code).readline)):
        features.add("comment")
    if algorithm and (calls & FORBIDDEN or any(isinstance(node, (ast.Import, ast.ImportFrom)) for node in nodes)):
        return "本关要观察你写出的比较过程；请不用内置排序、位置查找或导入模块替代算法。"
    if algorithm and "wanted" in lesson["roles"] and any(isinstance(node, (ast.In, ast.NotIn)) for node in nodes):
        return "本关练习逐项或按区间比较，不用成员判断跳过查找过程。"
    missing = set(required) - features
    if missing == {"comment"}:
        return "请补上一行以 # 开头的注释，说明你查了什么。"
    if missing:
        return "对照线索，使用本关指定的概念，再核对所有公开条件。"
    return ""
