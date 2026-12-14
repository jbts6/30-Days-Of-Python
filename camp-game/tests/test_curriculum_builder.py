"""新课组公开契约：教学、四组输入、编号与私有答案分离。"""
import importlib
import json
from pathlib import Path
import unittest


class CurriculumBuilderTests(unittest.TestCase):
    def builder(self):
        self.assertTrue(Path('camp/curriculum/builder.py').is_file(), '缺少新课组构建器')
        return importlib.import_module('camp.curriculum.builder')

    def entry(self):
        return {
            'id': 'example_double', 'name': '试验读数', 'goal': '输出每组读数的两倍',
            'explanation': '乘法可将读数按比例换算。',
            'syntax': [{'code': 'print(3 * 2)', 'explanation': '星号表示乘法。'}],
            'hints': ['使用输入', '乘以2', '打印计算结果'],
            'seed': 'print(value)', 'solution': 'print(value * 2)',
            'cases': [{'label': str(i), 'inputs': {'value': i}, 'expected': str(i * 2)}
                      for i in (0, 1, -2, 8)],
            'requires': ['node:Mult'], 'roles': {'value': '读数'},
            'objectives': ['d03.multiplication'],
        }

    def test_public_lesson_has_four_inputs_and_never_contains_private_solution(self):
        build = self.builder().build_chapters
        group = {'id': 'example_course', 'title': '换算试验', 'prerequisite': 'robot',
                 'map': 'workshop', 'lessons': [self.entry()]}
        chapter = build([group])['example_course']
        lesson = chapter.lessons['example_double']
        self.assertEqual(lesson['number'], '101')
        self.assertEqual(lesson['chapter'], 27)
        self.assertIn('星号表示乘法。', lesson['syntax'][0]['text'])
        self.assertIn('乘法可将读数按比例换算。', lesson['syntax'][0]['text'])
        self.assertEqual(chapter.prerequisites['example_double'], ('robot',))
        self.assertEqual(len(lesson['scenarios']), 4)
        self.assertNotIn('solution', lesson)
        self.assertNotIn('expected', lesson['scenarios'][0])
        self.assertNotIn('print(value * 2)', json.dumps(lesson))
        self.assertEqual(chapter.expected_output('example_double', {'value': -2}), '-4')
        self.assertTrue(chapter.rule_error('example_double', 'print(4)'))
        self.assertFalse(chapter.rule_error('example_double', 'print(value * 2)'))

    def test_duplicate_lesson_ids_and_incomplete_teaching_are_rejected(self):
        build = self.builder().build_chapters
        entry = self.entry()
        group = {'id': 'example_course', 'title': '换算试验', 'prerequisite': 'robot',
                 'map': 'workshop', 'lessons': [entry, entry]}
        with self.assertRaisesRegex(ValueError, '重复'):
            build([group])
        entry['hints'] = ['一条']
        group['lessons'] = [entry]
        with self.assertRaisesRegex(ValueError, '提示'):
            build([group])

    def test_opening_is_separate_from_the_full_lesson(self):
        from camp.catalog import public_catalog
        from camp.curriculum.introductions import INTRODUCTIONS

        catalog = public_catalog()
        for target, lesson in catalog.items():
            with self.subTest(target=target):
                opening = lesson['description']
                self.assertTrue(opening.strip())
                self.assertNotEqual(opening, lesson['goal'])
                if lesson.get('course_group'):
                    self.assertEqual((lesson['title'], opening), INTRODUCTIONS[target])
                    self.assertNotEqual(opening, lesson['syntax'][0]['text'])


if __name__ == '__main__':
    unittest.main()
