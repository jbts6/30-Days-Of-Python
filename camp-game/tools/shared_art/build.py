"""构建共享无损 WebP 图集与课程引用，不改动原图和课程状态。"""
import argparse
import json
import shutil
import tempfile
from copy import deepcopy
from pathlib import Path

from .packing import pack_sprites

ROOT = Path(__file__).resolve().parents[2]
ART = ROOT / 'art/shared-objects'
OUTPUT = ROOT / 'web/assets/shared'
FAMILIES = {
    'paper': 'paper', 'label': 'paper', 'document': 'paper', 'sign': 'paper', 'record': 'paper',
    'case': 'holders', 'tray': 'holders', 'rack': 'holders', 'frame': 'holders',
    'transparent': 'holders', 'cabinet': 'holders', 'socket': 'holders',
    'dial': 'instruments', 'device': 'instruments', 'scale': 'instruments', 'matrix': 'instruments',
    'tool': 'mechanisms', 'connector': 'mechanisms', 'key': 'mechanisms', 'seal': 'mechanisms',
}


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def migrate_spec(spec, mapping, sprites):
    """只替换美术引用，保留课程、交互、物件及存档标识。"""
    result = deepcopy(spec)
    entry = mapping[spec['lesson']]
    for role in ('source', 'target'):
        key = entry[role + 'Sprite']
        if key not in sprites:
            raise ValueError('未知共享素材：' + key)
        result[role + 'Sprite'] = key
        result.pop(role + 'Art', None)
    return result


def build(source_dir):
    """从选定的原生PNG构建图集，禁止回退到逐课旧图。"""
    catalog = read_json(ART / 'catalog.json')['prototypes']
    mapping = read_json(ART / 'lesson-mapping.json')['lessons']
    groups = {}
    for entry in catalog:
        source = source_dir / (entry['id'] + '.png')
        if not source.is_file():
            raise ValueError('缺少已选定的素材：' + str(source))
        family = FAMILIES.get(entry['family'], 'materials')
        sprite = {'id': entry['id'], 'path': source}
        if 'anchor' in entry:
            sprite['anchor'] = entry['anchor']
        groups.setdefault(family, []).append(sprite)
    manifest = {'version': 1, 'sprites': {}}
    scratch = ROOT / '.test-artifacts/shared-art'
    scratch.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=scratch) as folder:
        staging = Path(folder)
        for family, entries in sorted(groups.items()):
            page = pack_sprites(entries, staging, prefix='objects-' + family, size=2048)
            manifest['sprites'].update(page['sprites'])
        chapters = []
        for file in sorted((ROOT / 'web/chapters/continuation/objects').glob('*.json')):
            data = read_json(file)
            for chapter in data:
                chapter['lessons'] = [migrate_spec(spec, mapping, manifest['sprites'])
                                      for spec in chapter['lessons']]
            chapters.append((file, data))
        previous = read_json(OUTPUT / 'objects.json') if (OUTPUT / 'objects.json').exists() else {}
        old_pages = {entry['url'].split('/')[-1] for entry in previous.get('sprites', {}).values()}
        new_pages = {entry['url'].split('/')[-1] for entry in manifest['sprites'].values()}
        OUTPUT.mkdir(parents=True, exist_ok=True)
        for name in new_pages:
            shutil.copyfile(staging / name, OUTPUT / name)
        write_json(OUTPUT / 'objects.json', manifest)
        for file, data in chapters:
            write_json(file, data)
        for name in old_pages - new_pages:
            candidate = OUTPUT / name
            if candidate.parent == OUTPUT and candidate.suffix in {'.png', '.webp'}:
                candidate.unlink(missing_ok=True)
    return {'prototypes': len(catalog), 'pages': len(new_pages),
            'lessons': len(mapping), 'bytes': sum((OUTPUT / name).stat().st_size for name in new_pages)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-dir', type=Path, required=True)
    args = parser.parse_args()
    print(json.dumps(build(args.source_dir), ensure_ascii=False))


if __name__ == '__main__':
    main()
