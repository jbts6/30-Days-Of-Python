"""共享图集必须保持原生像素和画布定位。"""
import tempfile
import unittest
from unittest.mock import patch
from pathlib import Path
from PIL import Image
from tools.shared_art.packing import pack_sprites
from tools.shared_art.build import migrate_spec
from tools.shared_art.slicing import split_sheet
from camp.shared_art import resolve_art, art_url


class SharedArtTests(unittest.TestCase):
    def test_sheet_uses_transparent_gap_instead_of_cutting_at_half(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            sheet = Image.new('RGBA', (200, 200))
            boxes = [(10, 10, 106, 95), (120, 10, 190, 95),
                     (10, 110, 90, 190), (110, 110, 190, 190)]
            colors = [(100, 50, 20, 150), (110, 60, 30, 180),
                      (120, 70, 40, 210), (130, 80, 50, 240)]
            for box, color in zip(boxes, colors):
                sheet.paste(color, box)
            path = root / 'sheet.png'
            sheet.save(path)
            split_sheet(path, ['a', 'b', 'c', 'd'], root / 'out')
            for key, box, color in zip('abcd', boxes, colors):
                sprite = Image.open(root / 'out' / (key + '.png'))
                crop = sprite.crop(sprite.getchannel('A').getbbox())
                self.assertEqual(crop.size, (box[2] - box[0], box[3] - box[1]))
                self.assertEqual(crop.tobytes(), Image.new('RGBA', crop.size, color).tobytes())
            Image.new('RGBA', (200, 200), 'red').save(path)
            with self.assertRaisesRegex(ValueError, '独立物件'):
                split_sheet(path, ['a', 'b', 'c', 'd'], root / 'out')

    def test_migration_preserves_interaction_and_saved_identifiers(self):
        spec = {'lesson': 'lesson_a', 'sourceArt': '/old.png', 'targetArt': '/old-target.png',
                'mode': 'sort', 'items': [{'id': 'scene_lesson_a_0', 'label': '读数', 'slot': 0}]}
        sprite = {'id': 'paper', 'url': '/assets/shared/paper-01.png'}
        mapping = {'lesson_a': {'sourceSprite': 'paper', 'targetSprite': 'paper'}}
        migrated = migrate_spec(spec, mapping, {'paper': sprite})
        self.assertEqual(migrated['items'], spec['items'])
        self.assertEqual(migrated['lesson'], spec['lesson'])
        self.assertNotIn('sourceArt', migrated)
        self.assertIn('sourceArt', spec)
        with patch('camp.shared_art.SPRITES', {'paper': sprite}):
            resolved = resolve_art(migrated)
        self.assertEqual(art_url(resolved['sourceArt']), sprite['url'])
        self.assertIsNot(resolved['sourceArt'], resolved['targetArt'])
        with patch('camp.shared_art.SPRITES', {}):
            with self.assertRaisesRegex(ValueError, '未知共享素材'):
                resolve_art(migrated)

    def test_trimmed_sprite_preserves_all_rgba_pixels_and_rotation_anchor(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            source = Image.new('RGBA', (384, 384))
            source.paste((170, 80, 35, 180), (37, 49, 290, 305))
            source.putpixel((31, 39), (9, 12, 7, 0))
            path = root / 'card.png'
            source.save(path)
            manifest = pack_sprites([{'id': 'card', 'path': path, 'anchor': [0.5, 0.5008]}], root / 'out')
            sprite = manifest['sprites']['card']
            self.assertEqual(sprite['sourceSize'], [384, 384])
            self.assertEqual(sprite['offset'], [31, 39])
            self.assertEqual(sprite['anchor'], [0.5, 0.5008])
            atlas = Image.open(root / 'out' / Path(sprite['url']).name).convert('RGBA')
            x, y, w, h = sprite['frame']
            restored = Image.new('RGBA', (384, 384))
            restored.paste(atlas.crop((x, y, x+w, y+h)), tuple(sprite['offset']))
            self.assertEqual(restored.tobytes(), source.tobytes())

    def test_empty_duplicate_and_oversized_sprites_are_rejected(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            empty = root / 'empty.png'
            Image.new('RGBA', (384, 384)).save(empty)
            with self.assertRaisesRegex(ValueError, '透明'):
                pack_sprites([{'id': 'empty', 'path': empty}], root / 'out')
            solid = root / 'solid.png'
            Image.new('RGBA', (1024, 1024), 'red').save(solid)
            with self.assertRaisesRegex(ValueError, '尺寸'):
                pack_sprites([{'id': 'large', 'path': solid}], root / 'out')
            Image.new('RGBA', (100, 100), 'red').save(solid)
            with self.assertRaisesRegex(ValueError, '重复'):
                pack_sprites([{'id': 'a', 'path': solid}, {'id': 'a', 'path': solid}], root / 'out')


if __name__ == '__main__':
    unittest.main()
