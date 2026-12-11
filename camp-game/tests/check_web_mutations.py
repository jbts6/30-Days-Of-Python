"""少量真实错误实现的定向反例，验证校验器确实拒绝业务错误。"""
from copy import deepcopy
import importlib
import json
from pathlib import Path
import sys
import threading
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.curriculum.builder import build_chapters
from camp.runner import DockerRunner

MUTATIONS = [
    ('d26_flask', 'flask_forms_layout', 'static/site.css', None, ''),
    ('d27_mongodb', 'mongo_filter_update', 'main.py', "'$gt'", "'$gte'"),
    ('d28_http', 'http_methods_lifecycle', 'app.py', "return '', 204", "return '', 200"),
    ('d29_rest', 'rest_validated_writes', 'app.py', "type(body['age']) is int", "isinstance(body['age'], int)"),
    ('d30_capstone', 'capstone_independent_delivery', 'app.py', "'quantity':{'$gte':body['quantity']}", "'quantity':{'$gte':0}"),
]


def main():
    """每主题一个代表性错误，只验收相关课的四组条件。"""
    runner, evidence = DockerRunner(scope='web-mutation-proof'), []
    try:
        for module, target, filename, old, new in MUTATIONS:
            groups = importlib.import_module('camp.curriculum.content.' + module).GROUPS
            chapter = next(iter(build_chapters(groups).values()))
            solution = deepcopy(chapter.entries[target]['solution'])
            source = solution['files'][filename]
            if old is not None:
                assert old in source, (target, old)
            solution['files'][filename] = source.replace(old, new) if old is not None else new
            result, state = chapter.run(runner, target, json.dumps(solution, ensure_ascii=False),
                                        chapter.initial_state(), threading.Event())
            evidence.append({'lesson':target, 'status':result.status, 'passed':state['passed'], 'project':result.project})
            print(target, '错误实现', result.status, state['passed'], flush=True)
            assert not state['passed'], target + '错误实现被接受'
    finally:
        runner.cleanup()
        output = Path(__file__).resolve().parents[2] / '.superpowers/sdd/web-mutation-proof.json'
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(json.dumps(evidence, ensure_ascii=False, indent=2), encoding='utf-8')


if __name__ == '__main__':
    main()
