"""只验收显式选择的内容模块，结果保存在独立证据文件。"""
import importlib
import json
from pathlib import Path
import sys
import threading
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.curriculum.builder import build_chapters
from camp.runner import DockerRunner


def main():
    """运行种子与私有参考，不触碰玩家存档或已有服务。"""
    selected = sys.argv[1:]
    groups = [group for name in selected for group in
              importlib.import_module('camp.curriculum.content.' + name).GROUPS]
    runner, evidence = DockerRunner(scope='web-curriculum-proof'), []
    try:
        for chapter in build_chapters(groups).values():
            for target, entry in chapter.entries.items():
                for mode in ('seed', 'solution'):
                    code = chapter.lessons[target]['seed'] if mode == 'seed' else json.dumps(entry['solution'], ensure_ascii=False)
                    result, state = chapter.run(runner, target, code, chapter.initial_state(), threading.Event())
                    row = {'lesson': target, 'mode': mode, 'status': result.status,
                           'passed': state['passed'], 'message': result.message, 'project': result.project}
                    evidence.append(row)
                    print(target, mode, result.status, state['passed'], flush=True)
                    if state['passed'] != (mode == 'solution'):
                        print(json.dumps(row, ensure_ascii=False)[:14000], flush=True)
                        raise AssertionError(target + ' ' + mode)
    finally:
        runner.cleanup()
        output = Path(__file__).resolve().parents[2] / '.superpowers/sdd'
        output.mkdir(parents=True, exist_ok=True)
        (output / ('web-proof-' + '-'.join(selected) + '.json')).write_text(
            json.dumps(evidence, ensure_ascii=False, indent=2), encoding='utf-8')


if __name__ == '__main__':
    main()
