"""数据与实验课程声明工具；预期由作者独立列出。"""
from copy import deepcopy
from textwrap import dedent, indent
from ..project_starters import player_starter_files
from .d15_observer import LIVE_OBSERVER, live_expected


def lesson(identifier, name, objectives, goal, explanation, topic, hints,
           solution, cases, requires, roles=None):
    """声明四种公开条件及私有解法，普通课以 repr 输出结构。"""
    return {"id": identifier, "name": name, "objectives": objectives.split(),
            "goal": goal, "explanation": explanation,
            "syntax": [{"code": topic, "explanation": explanation}],
            "hints": hints, "solution": dedent(solution).strip() + "\n",
            "seed": "",
            "cases": [{"label": label, "inputs": inputs, "expected": repr(expected)}
                      for label, inputs, expected in cases],
            "requires": requires.split(), "roles": roles or {key: "现场输入：" + key for key in cases[0][1]}}


def group(identifier, title, lessons, prerequisite="record_repair", area="archive"):
    """组织同一主题的线性练习。"""
    return {"id": identifier, "title": title, "lessons": lessons,
            "prerequisite": prerequisite, "map": area}




def file_evidence(entry, text_files=None, json_files=None):
    """独立读取项目留下的输入文件，避免只有一份自报结果。"""
    mappings = [(path, key, False) for path, key in (text_files or {}).items()]
    mappings += [(path, key, True) for path, key in (json_files or {}).items()]
    previous = entry['spec']['expected']
    entry['spec']['expected'] = lambda inputs: previous(inputs) + [
        {'id':'persisted-input-files','expected':[inputs[key] for _,key,_ in mappings]}]
    entry['spec']['validator'] += f"file_mappings={mappings!r}\n"
    entry['spec']['validator'] += """persisted=[]
for filename,key,is_json in file_mappings:
    try:
        raw=(workspace/filename).read_text(encoding='utf-8')
        persisted.append(json.loads(raw) if is_json else raw)
    except (OSError,ValueError):
        persisted.append(None)
expected_files=[input_data[key] for _,key,_ in file_mappings]
checks.append({'id':'persisted-input-files','expected':expected_files,'actual':persisted,'passed':persisted==expected_files})
"""
    return entry


def project(entry, files=None, commands="python main.py", extra_validator="",
            extra_expected=None, artifacts=None, fixtures=None):
    """项目读取真实结果文件，另核对核心调用及可选环境、文件或图形证据。"""
    import ast
    answers = [(case["inputs"], ast.literal_eval(case["expected"])) for case in entry["cases"]]
    main = "import json\nfrom pathlib import Path\ndata = json.loads(Path('input.json').read_text(encoding='utf-8'))\n"
    main += entry["solution"]
    main += "\nPath('result.json').write_text(json.dumps(result, ensure_ascii=False, allow_nan=False), encoding='utf-8')\n"
    solution_files = {"main.py": main, **(files or {})}
    seed_files = {"main.py": "import json\nfrom pathlib import Path\ndata = json.loads(Path('input.json').read_text(encoding='utf-8'))\n# 按本关要求完成真实操作，再保存 JSON 结果。\nPath('result.json').write_text('null')\n"}
    seed_files.update({name: value for name, value in (files or {}).items() if name.startswith("fixtures/")})
    entry["_retired_project_seed_files"] = deepcopy(seed_files)
    entry["project"] = {"seedFiles": player_starter_files(seed_files), "commands": commands, "stdin": ""}
    entry["solution"] = {"version": 1, "files": solution_files, "commands": commands, "stdin": ""}
    validator = "import ast, json\n" + f"answers = {answers!r}\nrequirements = {entry['requires']!r}\n"
    validator += """expected = next(value for inputs, value in answers if inputs == input_data)
try:
    actual = json.loads((workspace / 'result.json').read_text(encoding='utf-8'))
except (OSError, ValueError):
    actual = None
trees = [ast.parse(path.read_text(encoding='utf-8')) for path in workspace.rglob('*.py') if not {'.venv','rebuild','fixtures'} & set(path.relative_to(workspace).parts)]
nodes = [node for tree in trees for node in ast.walk(tree)]
calls = {ast.unparse(node.func) for node in nodes if isinstance(node, ast.Call)}
operations = all(any(call == rule[5:] or call.endswith('.' + rule[5:]) for call in calls) if rule.startswith('call:') else any(type(node).__name__ == rule[5:] for node in nodes) for rule in requirements)
checks = [{'id': 'result', 'expected': expected, 'actual': actual, 'passed': actual == expected},
          {'id': 'operations', 'expected': True, 'actual': operations, 'passed': operations}]
"""
    observed = entry['id'] != 'venv_dependency_lifecycle'
    if observed:
        validator += f"target={entry['id']!r}\n" + LIVE_OBSERVER
    if extra_validator:
        extra_answers = [(inputs, extra_expected(inputs)) for inputs, _ in answers]
        validator += f"extra_answers = {extra_answers!r}\n"
        validator += "try:\n" + indent(dedent(extra_validator), "    ")
        validator += "except Exception as error:\n"
        validator += "    for check in next(values for inputs, values in extra_answers if inputs == input_data):\n"
        validator += "        checks.append({**check, 'actual': None, 'passed': False})\n"
    def expected(inputs):
        values = [{"id": "result", "expected": next(value for source, value in answers if source == inputs)},
                  {"id": "operations", "expected": True}]
        if observed:
            values.extend(live_expected(entry, inputs, values[0]['expected']))
        return values + (extra_expected(inputs) if extra_expected else [])
    entry["spec"] = {"validator": validator, "expected": expected, "version": "data-1",
                     "artifacts": artifacts or [], "fixtures": fixtures or {}}
    for case in entry["cases"]:
        case.pop("expected")
    return entry
