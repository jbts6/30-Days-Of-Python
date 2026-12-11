"""真实容器拒绝错误语义及只有自报JSON的科学计算答案。"""
from copy import deepcopy
import importlib
import json
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.curriculum import build_chapters
from camp.runner import DockerRunner


def main():
    """定向拒绝错误语义、自报结果及把目标调用藏进死分支的答案。"""
    modules = ["d19_01_file_io", "d20_http", "d24_01_arrays", "d24_02_shapes", "d24_05_plots"]
    groups = [group for module in modules for group in importlib.import_module("camp.curriculum.content." + module).GROUPS]
    chapters = build_chapters(groups)
    lookup = {target: chapter for chapter in chapters.values() for target in chapter.entries}
    runner = DockerRunner(scope="data-counterexample-proof")
    for target, variant in [("file_read_methods", "wrong-lines"), ("requests_real_text", "wrong-url"),
                            ("numpy_array_types", "dead-code"), ("matplotlib_relation_line", "wrong-line"),
                            ("file_read_methods", "dead-code"), ("numpy_reshape_copy", "dead-code")]:
        chapter = lookup[target]
        entry = chapter.entries[target]
        draft = deepcopy(entry["solution"])
        source = draft["files"]["main.py"]
        if target == "file_read_methods" and variant == "wrong-lines":
            source = source.replace("lines = f.readlines()", "lines = [line.strip() for line in f.readlines()]")
        elif target == "requests_real_text":
            source = source.replace("8000/text", "8000/page")
        elif target == "matplotlib_relation_line":
            source = source.replace("data['a']*value+data['b']", "data['a']*value-data['b']")
        elif target == "file_read_methods":
            source = "import json\nfrom pathlib import Path\ndata=json.loads(Path('input.json').read_text())\n"
            source += "s=data['text']\nPath('notes.txt').write_text(s)\n"
            source += "result=[s,s[:data['n']],s.splitlines(keepends=True),s.splitlines(keepends=True),s.splitlines(),True]\n"
            source += "if False:\n    open('notes.txt').read()\n    open('notes.txt').readlines()\n"
            source += "Path('result.json').write_text(json.dumps(result))\n"
        elif target == "numpy_reshape_copy":
            source = "import json\nfrom pathlib import Path\nimport numpy as np\n"
            source += "data=json.loads(Path('input.json').read_text())\nnp.array([])\n"
            source += "v,r,c=data['values'],data['rows'],data['cols']\n"
            source += "result='形状不匹配' if r*c!=len(v) else [[v[i*c:(i+1)*c] for i in range(r)],([99]+v[1:]) if v else [],v]\n"
            source += "if False:\n    np.array([]).reshape(0,3).flatten()\n"
            source += "Path('result.json').write_text(json.dumps(result))\n"
        else:
            answers = [(case["inputs"], chapter.expected_checks(target, case, i)[0]["expected"])
                       for i, case in enumerate(chapter.public_cases(target, {}))]
            source = "import json\nfrom pathlib import Path\nimport numpy as np\n"
            source += "if False:\n    np.array([]).astype(float).tolist()\n"
            source += "data=json.loads(Path('input.json').read_text())\n"
            source += "answers=" + repr(answers) + "\n"
            source += "result=next(value for inputs,value in answers if inputs==data)\n"
            source += "Path('result.json').write_text(json.dumps(result))\n"
        draft["files"]["main.py"] = source
        cases = chapter.public_cases(target, {})
        result = runner.run_project(draft, cases, chapter.profile(target))
        rows = (result.project or {}).get("cases", [])
        accepted_cases = [chapter._valid_assertions(row.get("checks", []), chapter.expected_checks(target, case, i))
                          for i, (row, case) in enumerate(zip(rows, cases))]
        accepted = len(rows) == 4 and all(accepted_cases)
        print(target, variant, "错误答案拒绝" if not accepted else "错误答案意外通过", accepted_cases, flush=True)
        if accepted:
            raise SystemExit(1)
        if variant == "dead-code" and (len(rows) != 4 or any(accepted_cases)):
            raise SystemExit("死分支目标调用必须在每一组输入都被拒绝")


if __name__ == "__main__":
    main()
