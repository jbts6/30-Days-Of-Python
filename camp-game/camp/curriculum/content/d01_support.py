"""基础课程的声明辅助；预期值均由题目独立列出。"""
from ..project_starters import player_starter_files


def lesson(identifier, name, objectives, goal, explanation, topic, hints,
           solution, cases, requires, roles, seed=""):
    """将显式的四组输入和 Python 值整理为标准输出契约。"""
    return {
        "id": identifier, "name": name, "objectives": objectives.split(),
        "goal": goal, "explanation": explanation,
        "syntax": [{"code": topic, "explanation": explanation}],
        "hints": hints, "solution": solution,
        "seed": seed,
        "cases": [{"label": label, "inputs": inputs, "expected": repr(expected)}
                  for label, inputs, expected in cases],
        "requires": requires.split(), "roles": roles,
    }


def group(identifier, title, lessons, prerequisite="type_desk", area="workshop"):
    """为同一主题提供课程顺序和地图归属。"""
    return {"id": identifier, "title": title, "prerequisite": prerequisite,
            "map": area, "lessons": lessons}


def project_lesson(entry, files, solution_files, commands="python main.py", stdin="",
                   case_stdin=None, checks_code=None):
    """项目实际输出最后一行 JSON；校验器只对独立声明的答案做比较。"""
    import ast
    expected = [(case["inputs"], ast.literal_eval(case["expected"]))
                for case in entry["cases"]]
    entry["_retired_project_seed_files"] = dict(files)
    entry["project"] = {"seedFiles": player_starter_files(files), "commands": commands, "stdin": stdin}
    entry["solution"] = {"version": 1, "files": solution_files,
                         "commands": commands, "stdin": stdin}
    validator = ("import json\n"
                 f"answers = {expected!r}\n"
                 "expected = next(value for inputs, value in answers if inputs == input_data)\n"
                 "try:\n    actual = json.loads(stdout.strip().splitlines()[-1])\n"
                 "except (ValueError, IndexError):\n    actual = None\n"
                 "checks = [{'id': 'result', 'expected': expected, 'actual': actual, 'passed': actual == expected}]\n")
    if checks_code:
        validator += checks_code
    entry["spec"] = {"validator": validator, "version": "1",
                     "expected": lambda inputs: [{"id": "result", "expected": next(
                         value for data, value in expected if data == inputs)}]}
    for index, case in enumerate(entry["cases"]):
        case.pop("expected")
        if case_stdin is not None:
            case["stdin"] = case_stdin[index]
    return entry


def observe_project_calls(entry, required):
    """在另一独立真实工作区重放程序，记录学生实际触发的目标调用。"""
    previous = entry["spec"]["expected"]
    wanted_by_case = [(case["inputs"], sorted(required(case["inputs"]) if callable(required) else required))
                      for case in entry["cases"]]
    entry["spec"]["expected"] = lambda data: previous(data) + [
        {"id": "executed_calls", "expected": next(value for inputs, value in wanted_by_case if inputs == data)}]
    program_names = [name for name in entry["project"]["seedFiles"] if name.endswith(".py")]
    probe = """import json, runpy, sys
from pathlib import Path
seen = set()
def observe(frame, event, argument):
    if event not in ('call', 'c_call'):
        return
    caller = frame if event == 'c_call' else frame.f_back
    if caller is None or Path(caller.f_code.co_filename).name not in PROGRAM_NAMES:
        return
    name = getattr(argument, '__name__', '') if event == 'c_call' else frame.f_code.co_name
    if name == '__call__' and frame.f_globals.get('__name__') == '_sitebuiltins':
        args = frame.f_locals.get('args', ())
        name = 'help:str' if args and args[0] is str else ('help:keywords' if args and args[0] == 'keywords' else 'help')
    if name in WANTED:
        seen.add(name)
sys.setprofile(observe)
try:
    runpy.run_path('main.py', run_name='__main__')
finally:
    sys.setprofile(None)
print(json.dumps(sorted(seen)))
"""
    probe = f"PROGRAM_NAMES = {program_names!r}\n" + probe
    entry["spec"]["validator"] += (
        "\nimport tempfile, subprocess, sys, shutil\nfrom pathlib import Path\n"
        f"wanted_by_case = {wanted_by_case!r}\n"
        "wanted_calls = next(value for inputs, value in wanted_by_case if inputs == input_data)\n"
        f"probe = 'WANTED = ' + repr(wanted_calls) + '\\n' + {probe!r}\nprogram_names = {program_names!r}\n"
        "with tempfile.TemporaryDirectory() as temporary:\n"
        "    fresh = Path(temporary)\n"
        "    for name in program_names + ['input.json']:\n"
        "        source = workspace / name\n"
        "        if source.is_file():\n"
        "            (fresh/name).parent.mkdir(parents=True, exist_ok=True)\n"
        "            shutil.copyfile(source, fresh/name)\n"
        "    run = subprocess.run([sys.executable, '-c', probe], cwd=fresh, input=case.get('stdin',''), capture_output=True, text=True, timeout=8)\n"
        "    try:\n        observed = json.loads(run.stdout.strip().splitlines()[-1])\n"
        "    except (ValueError, IndexError):\n        observed = None\n"
        "checks.append({'id':'executed_calls','expected':wanted_calls,'actual':observed,'passed':run.returncode==0 and observed==wanted_calls})\n")
    return entry
