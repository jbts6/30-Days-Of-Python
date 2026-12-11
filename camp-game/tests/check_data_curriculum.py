"""显式运行第15—25天定向参考解与种子，不接触玩家状态。"""
import argparse
import contextlib
import importlib
import io
import json
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.curriculum import build_chapters
from camp.runner import DockerRunner


def main():
    """按模块过滤运行真实课例，逐条输出简短证据。"""
    parser = argparse.ArgumentParser()
    parser.add_argument("modules", nargs="+")
    parser.add_argument("--projects", action="store_true")
    parser.add_argument("--solutions-only", action="store_true")
    args = parser.parse_args()
    groups = []
    for name in args.modules:
        groups.extend(importlib.import_module("camp.curriculum.content." + name).GROUPS)
    chapters = build_chapters(groups)
    runner = DockerRunner(scope="data-curriculum-proof") if args.projects else None
    failed = []
    for chapter in chapters.values():
        for target, entry in chapter.entries.items():
            if "project" in entry:
                if not args.projects:
                    continue
                drafts = [("solution", entry["solution"])]
                if not args.solutions_only:
                    drafts.append(("seed", json.loads(chapter.lessons[target]["seed"])))
                for kind, draft in drafts:
                    result = runner.run_project(draft, chapter.public_cases(target, {}), chapter.profile(target))
                    rows = (result.project or {}).get("cases", [])
                    accepted_cases = [row.get("status") == "succeeded" and chapter._valid_assertions(row.get("checks", []), chapter.expected_checks(target, case, i)) for i, (row, case) in enumerate(zip(rows, chapter.public_cases(target, {})))]
                    ok = len(rows) == 4 and all(accepted_cases)
                    passed = ok if kind == "solution" else not ok
                    print(target, kind, "PASS" if passed else "FAIL", flush=True)
                    artifacts = [item for row in rows for item in row.get("artifacts", [])]
                    if artifacts:
                        print("图像证据", target, [(item["path"],item["bytes"],item["width"],item["height"]) for item in artifacts], flush=True)
                    if not passed:
                        failed.append(target + ":" + kind)
                        print(str(result.project)[:7000], result.message, flush=True)
            else:
                for kind in ["solution"] if args.solutions_only else ["solution", "seed"]:
                    matches = []
                    for case in entry["cases"]:
                        output = io.StringIO()
                        try:
                            with contextlib.redirect_stdout(output):
                                exec(entry[kind], dict(case["inputs"]))
                            matches.append(output.getvalue().strip() == case["expected"])
                        except Exception as error:
                            matches.append(False)
                            if kind == "solution":
                                print(target, type(error).__name__, str(error), flush=True)
                    passed = all(matches) if kind == "solution" else not all(matches)
                    print(target, kind, "PASS" if passed else "FAIL", matches, flush=True)
                    if not passed:
                        failed.append(target + ":" + kind)
    if failed:
        raise SystemExit("未通过: " + ", ".join(failed))


if __name__ == "__main__":
    main()
