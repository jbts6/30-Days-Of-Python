"""由环境母版、家具图集和章节布局生成场景，不重复烘焙PNG。"""
import argparse
from copy import deepcopy
import json
from tempfile import TemporaryDirectory
from hashlib import sha256
from pathlib import Path
from PIL import Image

from .build import ROOT, read_json, write_json
from .packing import pack_sprites

ART = ROOT / 'art/shared-scenes'
OUTPUT = ROOT / 'web/assets/shared'
LAYOUTS = [
    [(270, 390), (840, 365), (330, 610), (890, 615), (585, 470)],
    [(285, 355), (650, 350), (925, 520), (325, 615), (650, 625)],
    [(235, 440), (590, 345), (935, 425), (435, 625), (825, 635)],
    [(270, 350), (900, 350), (275, 610), (900, 610), (585, 470)],
]


def rectangle(left, top, right, bottom):
    return [{'x': left, 'y': top}, {'x': right, 'y': top},
            {'x': right, 'y': bottom}, {'x': left, 'y': bottom}]


def runtime_sprite(sprite):
    return {key: value for key, value in sprite.items() if key != 'sourceHash'}


def background_name(family):
    """获取共享底图的发布文件名。"""
    return f'room-{family}.webp'


def map_previews(chapters, objects, mapping, output):
    """为地图上的小尺寸道具单独打包，工作台继续使用原生图集。"""
    keys = {mapping[lesson]['targetSprite'] for chapter in chapters for lesson in chapter['furniture']}
    keys.update(item['sprite'] for chapter in chapters for item in chapter.get('landmarks', []))
    entries, pages = [], {}
    with TemporaryDirectory() as directory:
        for key in sorted(keys):
            sprite = objects[key]
            url = sprite['url']
            if url not in pages:
                with Image.open(output / Path(url).name) as page:
                    pages[url] = page.convert('RGBA')
            x, y, width, height = sprite['frame']
            preview = Image.new('RGBA', tuple(sprite['sourceSize']))
            preview.paste(pages[url].crop((x, y, x + width, y + height)), tuple(sprite['offset']))
            preview.thumbnail((144, 144), Image.Resampling.LANCZOS)
            path = Path(directory) / (key + '.png')
            preview.save(path, 'PNG')
            entries.append({'id': key, 'path': path})
        return pack_sprites(entries, output, prefix='map-props', size=2048)['sprites']


def chapter_scene(chapter, furniture, objects, mapping, surfaces, floors):
    """桌面热点、脚前停靠点和家具障碍共用同一布局坐标。"""
    placements, points, anchors, holes = [], {}, {}, []
    used = set()
    for position, (lesson, key) in enumerate(chapter['furniture'].items()):
        index = chapter.get('slots', {}).get(lesson, position)
        if 'fixtures' in chapter:
            key = chapter['fixtures'][index]
        cx, cy = LAYOUTS[chapter['layout']][index]
        width, height = 224, 208
        x, y = cx - width // 2, cy - height // 2
        surface = surfaces[key]
        center = [(surface[0] + surface[2]) / 2, (surface[1] + surface[3]) / 2]
        placements.append({'lesson': lesson, 'x': x, 'y': y, 'width': width, 'height': height,
                           'art': runtime_sprite(furniture[key]),
                           'object': runtime_sprite(objects[mapping[lesson]['targetSprite']]),
                           'surface': center})
        if 'fixtures' in chapter:
            placements[-1]['slot'] = index
        anchors[lesson] = {'x': cx, 'y': round(y + height * center[1])}
        points[lesson] = {'x': cx, 'y': y + height + 18}
        if index not in used:
            holes.append(rectangle(x + 30, cy + 6, x + width - 30, y + height - 10))
            used.add(index)
    start = {'x': 600, 'y': 815}
    outline = floors.get(chapter['family'])
    floor = [{'x': x, 'y': y} for x, y in outline] if outline else rectangle(125, 300, 1075, 840)
    landmarks = [{**item, 'art': runtime_sprite(objects[item['sprite']])} for item in chapter.get('landmarks', [])]
    for item in landmarks:
        del item['sprite']
    mist = ('<ellipse class="map-scene-mist" cx="870" cy="186" rx="304" ry="142"/>'
            if chapter.get('mist') else '')
    result = {'art': chapter.get('art', '/assets/shared/' + background_name(chapter['family'])), 'overlay': mist,
            'start': start, 'points': points, 'anchors': anchors,
            'nodes': [start, *points.values()],
            'edges': [[0, index + 1] for index in range(len(points))],
            'floor': [floor, *holes], 'furniture': placements}
    if landmarks:
        result['landmarks'] = landmarks
    return result


def scene_maps(chapters, furniture, objects, mapping, surfaces, floors):
    """共用场景的章节共用完整布景和行走区域，各章只开放自己的课程入口。"""
    layouts = {chapter['id']: deepcopy(chapter)
               for chapter in chapters if 'sameSceneAs' not in chapter}
    for chapter in chapters:
        if parent := chapter.get('sameSceneAs'):
            layouts[parent]['furniture'].update(chapter['furniture'])
            if 'slots' in chapter:
                layouts[parent].setdefault('slots', {}).update(chapter['slots'])
    scenes = {key: chapter_scene(layout, furniture, objects, mapping, surfaces, floors)
              for key, layout in layouts.items()}
    return {chapter['id']: scenes[chapter.get('sameSceneAs', chapter['id'])] for chapter in chapters}


def build_scenes(generated, selected, families=None):
    """复制原生环境并无损打包家具，缺失资源直接报错。"""
    catalog = read_json(ART / 'catalog.json')
    chapters = read_json(ART / 'chapters.json')['chapters']
    if families:
        chapters = [entry for entry in chapters if entry['family'] in families]
    furniture_ids = {key for chapter in chapters for key in [*chapter['furniture'].values(), *chapter.get('fixtures', [])]}
    entries = [{'id': key, 'path': selected / (key + '.png')} for key in sorted(furniture_ids)]
    furniture = pack_sprites(entries, OUTPUT, prefix='furniture', size=2048)
    mapping = read_json(ROOT / 'art/shared-objects/lesson-mapping.json')['lessons']
    surfaces = {entry['id']: entry['surface'] for entry in catalog['furniture']}
    floors = read_json(ART / 'floors.json')
    backgrounds, provenance = [], []
    for family in sorted({chapter['family'] for chapter in chapters}):
        files = sorted((generated / ('background_' + family)).glob('*.png'))
        if len(files) != 1:
            raise ValueError('环境必须有且仅有一个已选定母版：' + family)
        target = OUTPUT / background_name(family)
        with Image.open(files[0]) as source:
            metadata = {key: source.info[key] for key in ('icc_profile', 'exif', 'xmp') if key in source.info}
            source.convert('RGBA').save(target, 'WEBP', lossless=True, exact=True, **metadata)
        backgrounds.append('/assets/shared/' + target.name)
        body = target.read_bytes()
        with Image.open(target) as image:
            size = list(image.size)
        if size[0] * 3 != size[1] * 4 or size[0] < 1200:
            raise ValueError('环境需至少1200×900并保持4:3原生画幅：' + family)
        provenance.append({'id': family, 'url': backgrounds[-1], 'size': size,
                           'bytes': len(body), 'sha256': sha256(body).hexdigest()})
    return write_scenes(chapters, furniture['sprites'], mapping, surfaces, floors, backgrounds, provenance)


def write_scenes(chapters, furniture, mapping, surfaces, floors, backgrounds, provenance):
    """发布场景清单与浏览器布局，复用已打包的家具和物件。"""
    objects = read_json(OUTPUT / 'objects.json')['sprites']
    previews = map_previews(chapters, objects, mapping, OUTPUT)
    maps = scene_maps(chapters, furniture, previews, mapping, surfaces, floors)
    data = {'version': 1, 'backgrounds': backgrounds, 'provenance': provenance,
            'sprites': furniture, 'previews': sorted({sprite['url'] for sprite in previews.values()}), 'maps': maps}
    write_json(OUTPUT / 'scenes.json', data)
    code = "import type { MapArt } from '../../shared/world.js';\n"
    code += '// 由 tools.shared_art.scenes 生成；只记录复用素材与布局，禁止手工烘焙背景。\n'
    code += 'export const sharedScenes: Record<string, MapArt> = ' + json.dumps(maps, ensure_ascii=False, indent=2) + ';\n'
    (ROOT / 'frontend/chapters/continuation/shared-scenes.ts').write_text(code, encoding='utf-8')
    return {'chapters': len(maps), 'backgrounds': len(backgrounds), 'furniture': len(furniture)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--generated', type=Path, required=True)
    parser.add_argument('--selected', type=Path, required=True)
    parser.add_argument('--families', nargs='*')
    args = parser.parse_args()
    print(json.dumps(build_scenes(args.generated, args.selected, args.families), ensure_ascii=False))


if __name__ == '__main__':
    main()
