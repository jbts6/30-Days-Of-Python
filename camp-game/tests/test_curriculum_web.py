"""Day26—30 的教学契约与显式真实项目验收。"""
import importlib
import json
import os
from pathlib import Path
import sys
import threading
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.curriculum.builder import build_chapters
from camp.runner import DockerRunner

MODULES = ['d26_flask', 'd27_mongodb', 'd28_http', 'd29_rest', 'd30_capstone']
NEEDED = set('''
d26.flask_project_routes d26.jinja_templates_context d26.navigation_layout_static
d26.form_get_post_redirect d26.text_analyzer_project d26.deployment_artifact
d27.document_model_connect d27.mongo_insert d27.mongo_find_projection
d27.mongo_query_sort_limit d27.mongo_update d27.mongo_delete_drop
d28.api_resource_contract d28.http_request_response d28.http_status_headers_body d28.http_methods
d29.api_collection_get d29.api_single_get d29.api_post d29.api_put d29.api_delete
d29.api_client_integration d29.api_validation_persistence d30.independent_capstone
'''.split())


def groups():
    return [group for name in MODULES for group in
            importlib.import_module('camp.curriculum.content.' + name).GROUPS]


class WebCurriculumTests(unittest.TestCase):
    def test_real_project_groups_cover_every_audited_objective(self):
        data = groups()
        self.assertEqual(len(data), 5)
        entries = [entry for group in data for entry in group['lessons']]
        for group in data:
            self.assertGreaterEqual(len(group['lessons']), 3)
            self.assertLessEqual(len(group['lessons']), 6)
        for entry in entries:
            self.assertIn('project', entry)
            self.assertEqual(len(entry['cases']), 4)
            self.assertEqual(len(entry['hints']), 3)
            self.assertNotEqual(entry['project']['seedFiles'], entry['solution']['files'])
        covered = {target for entry in entries for target in entry['objectives']}
        self.assertFalse(NEEDED - covered, NEEDED - covered)
        self.assertEqual(len(build_chapters(data)), 5)

    @unittest.skipUnless(os.environ.get('CAMP_WEB_DOCKER'), '显式选择真实项目课组')
    def test_selected_solutions_and_seeds_in_real_docker(self):
        selected = os.environ['CAMP_WEB_DOCKER'].split(',')
        runner = DockerRunner(scope='web-curriculum-proof')
        try:
            for chapter in build_chapters(groups()).values():
                for target, entry in chapter.entries.items():
                    if 'all' not in selected and target not in selected and chapter.id not in selected:
                        continue
                    for mode in ('seed', 'solution'):
                        code = chapter.lessons[target]['seed'] if mode == 'seed' else json.dumps(entry['solution'], ensure_ascii=False)
                        result, state = chapter.run(runner, target, code, chapter.initial_state(), threading.Event())
                        print(target, mode, result.status, state['passed'], flush=True)
                        if mode == 'solution':
                            self.assertTrue(state['passed'], target + ' ' + repr(result.project)[:14000] + result.message)
                        else:
                            self.assertFalse(state['passed'], target)
        finally:
            runner.cleanup()


if __name__ == '__main__':
    unittest.main()
