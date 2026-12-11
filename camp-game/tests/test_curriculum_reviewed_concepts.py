"""三课独立审查回归：验证语法绑定、词法捕获与闭包实例隔离。"""
import ast
import unittest

from test_curriculum_foundations import entries, run_program

REVIEW_PROBES = {
    'while_control_else': '''index = 0
total = 0
finished = True
while index < len(values):
    value = values[index]
    index += 1
    if value < 0:
        finished = False
        break
    if value == 0:
        continue
    total += value
print((total, index, finished))
''',
    'decorator_order': '''def first():
    return '[<' + text + '>]'
def second():
    return '<[' + text + ']>'
print((first(), second()))
''',
    'closure_factories': '''saved_exponent = exponent
saved_offset = offset
def make_power(exponent):
    return lambda base: base ** saved_exponent
def make_offset(offset):
    def add(value):
        return value + saved_offset
    return add
power = make_power(exponent)
adder = make_offset(offset)
print((power(base), make_power(exponent)(base), adder(base)))
''',
}


class ReviewedConceptTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        from camp.chapters.progression_rules import concept_error
        cls.concept_error = staticmethod(concept_error)
        cls.lessons = {entry['id']: entry for entry in entries() if entry['id'] in REVIEW_PROBES}

    def test_original_semantic_bypasses_are_rejected(self):
        for target, code in REVIEW_PROBES.items():
            with self.subTest(target=target):
                entry = self.lessons[target]
                self.assertTrue(self.concept_error(entry, entry['requires'], code))

    def test_for_else_cannot_stand_in_for_while_else(self):
        entry = self.lessons['while_control_else']
        code = REVIEW_PROBES[entry['id']] + '\nfor unused in []:\n    pass\nelse:\n    pass\n'
        self.assertTrue(self.concept_error(entry, entry['requires'], code))

    def test_decorators_must_belong_to_named_function_in_order(self):
        entry = self.lessons['decorator_order']
        wrong_order = entry['solution'].replace('@square\n@angle', '@angle\n@square')
        self.assertTrue(self.concept_error(entry, entry['requires'], wrong_order))
        unrelated = REVIEW_PROBES[entry['id']] + '\n@square\n@angle\ndef unused():\n    return text\n'
        self.assertTrue(self.concept_error(entry, entry['requires'], unrelated))

    def test_closure_conditions_exercise_distinct_interleaved_instances(self):
        entry = self.lessons['closure_factories']
        for case in entry['cases']:
            with self.subTest(case=case['label']):
                data = case['inputs']
                base, exponent, offset = data['base'], data['exponent'], data['offset']
                expected = (base ** exponent, base ** (exponent + 1), (base + 1) ** exponent,
                            base + offset, base + offset + 10, base + 1 + offset)
                self.assertEqual(ast.literal_eval(case['expected']), expected)

    def test_global_state_cannot_keep_interleaved_instances_independent(self):
        entry = self.lessons['closure_factories']
        factories = '''def make_power(exponent):
    global saved_exponent
    saved_exponent = exponent
    return lambda base: base ** saved_exponent
def make_offset(offset):
    global saved_offset
    saved_offset = offset
    def add(value):
        return value + saved_offset
    return add
'''
        driver = entry['solution'][entry['solution'].index('power = make_power(exponent)'):]
        code = factories + driver
        self.assertTrue(self.concept_error(entry, entry['requires'], code))
        for case in entry['cases']:
            with self.subTest(case=case['label']):
                result = run_program(code, case['inputs'])
                self.assertEqual(result.returncode, 0, result.stderr)
                self.assertNotEqual(result.stdout.strip(), case['expected'])

    def test_three_references_and_seeds_under_public_conditions(self):
        for target, entry in self.lessons.items():
            with self.subTest(target=target):
                self.assertEqual(self.concept_error(entry, entry['requires'], entry['solution']), '')
                for case in entry['cases']:
                    result = run_program(entry['solution'], case['inputs'])
                    self.assertEqual(result.returncode, 0, result.stderr)
                    self.assertEqual(result.stdout.strip(), case['expected'])
                    seed = run_program(entry['seed'], case['inputs'])
                    self.assertNotEqual(seed.stdout.strip(), case['expected'])



if __name__ == "__main__":
    unittest.main()
