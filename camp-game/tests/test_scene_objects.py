"""直接物件操作的语义、保存和课程边界。"""
from copy import deepcopy
from pathlib import Path
import json
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.catalog import public_catalog
from camp.chapters import chapter_of
from camp.preview import _chapter_save
from camp.progress import apply_action
from camp.save_schema import validate_save


class SceneObjectTests(unittest.TestCase):
    def setUp(self):
        self.catalog = public_catalog()

    def save_for(self, target):
        chapter = chapter_of(target)
        save = _chapter_save(chapter)
        for lesson in chapter.lessons:
            if lesson == target:
                break
            save['completed'].append(lesson)
        save['selected'] = target
        return validate_save(save)

    def place(self, save, target, item=0, slot=0, value=None):
        action = {'type': 'scene_object', 'target': target, 'item': item, 'slot': slot}
        if value is not None:
            action['value'] = value
        return apply_action(save, action)

    def test_catalog_covers_exactly_fifty_chapters_and_159_lessons(self):
        specs = [lesson['scene_object'] for lesson in self.catalog.values() if 'scene_object' in lesson]
        self.assertEqual(len(specs), 159)
        self.assertEqual({spec['number'] for spec in specs}, set(range(26, 76)))

    def test_fit_persists_but_does_not_complete_or_change_code(self):
        target = 'convert_readings'
        before = self.save_for(target)
        after = self.place(before, target)
        self.assertIn(target + ':scene_' + target + '_0', after['installed'])
        self.assertEqual(after['completed'], before['completed'])
        self.assertEqual(after['drafts'], before['drafts'])
        self.assertEqual(validate_save(json.loads(json.dumps(after))), after)

    def test_wrong_slot_and_wrong_item_leave_input_unchanged(self):
        before = self.save_for('filter_readings')
        snapshot = deepcopy(before)
        for item, slot in [(0, 1), (8, 0), (True, 0), (0, '0')]:
            with self.assertRaises(ValueError):
                self.place(before, 'filter_readings', item, slot)
        self.assertEqual(before, snapshot)

    def test_sequence_accepts_only_next_piece_and_survives_reload(self):
        target = 'flatten_batches'
        save = self.save_for(target)
        with self.assertRaisesRegex(ValueError, '先'):
            self.place(save, target, 1)
        save = validate_save(self.place(save, target, 0))
        save = self.place(save, target, 1)
        self.assertEqual(len([key for key in save['installed'] if key.startswith(target + ':')]), 2)

    def test_dial_requires_exact_bounded_integer(self):
        target = 'numpy_sequences_complex'
        before = self.save_for(target)
        for value in [None, True, 1, 999]:
            with self.assertRaises(ValueError):
                self.place(before, target, value=value)
        after = self.place(before, target, value=2)
        self.assertIn(target + ':scene_' + target + '_0', after['installed'])

    def test_duplicate_submission_is_idempotent(self):
        save = self.place(self.save_for('convert_readings'), 'convert_readings')
        self.assertEqual(self.place(save, 'convert_readings'), save)

    def test_reset_only_removes_this_task_objects_and_keeps_progress(self):
        target = 'convert_readings'
        save = self.place(self.save_for(target), target)
        after = apply_action(save, {'type': 'scene_reset', 'target': target})
        self.assertNotIn(target + ':scene_' + target + '_0', after['installed'])
        self.assertEqual(after['completed'], save['completed'])
        self.assertEqual(after['drafts'], save['drafts'])

    def test_legacy_save_needs_no_fabricated_object_completion(self):
        save = self.save_for('convert_readings')
        self.assertEqual(validate_save(save), save)
        self.assertFalse(any(':scene_' in key for key in save['installed']))

    def test_closed_target_cannot_accept_objects(self):
        save = _chapter_save(chapter_of('convert_readings'))
        with self.assertRaises(ValueError):
            self.place(save, 'filter_readings')

    def test_old_actions_cannot_bypass_scene_placement_rules(self):
        save = self.save_for('convert_readings')
        for kind in ['collect', 'install', 'fit']:
            with self.assertRaises(ValueError):
                apply_action(save, {'type': kind, 'target': 'convert_readings',
                                    'item': 'scene_convert_readings_0'})

    def test_import_rejects_out_of_order_pieces_and_scene_backpack_items(self):
        save = self.save_for('flatten_batches')
        save['installed'].append('flatten_batches:scene_flatten_batches_1')
        with self.assertRaises(ValueError):
            validate_save(save)
        save = self.save_for('convert_readings')
        save['inventory'].append('scene_convert_readings_0')
        with self.assertRaises(ValueError):
            validate_save(save)


if __name__ == '__main__':
    unittest.main()
