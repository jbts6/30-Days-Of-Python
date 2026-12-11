"""续篇物件准备；只记录物件事实，不伪造课程完成或代码证明。"""
from copy import deepcopy
from pathlib import Path
import json
from .shared_art import resolve_art


def _load_specs():
    directory = Path(__file__).resolve().parents[1] / 'web/chapters/continuation/objects'
    specs = {}
    for file in sorted(directory.glob('*.json')):
        for chapter in json.loads(file.read_text(encoding='utf-8')):
            for spec in chapter['lessons']:
                target = spec['lesson']
                if target in specs:
                    raise ValueError('物件课程重复：' + target)
                specs[target] = resolve_art(spec)
    return specs


SPECS = _load_specs()


def public_spec(target):
    """返回可安全交给前端的独立物件副本。"""
    return deepcopy(SPECS.get(target))


def material_targets():
    """把新物件纳入现有安装记录校验，不改变旧存档格式。"""
    return {item['id']: target for target, spec in SPECS.items() for item in spec['items']}


def installed_keys(target):
    """返回一项课程拥有的全部独立安装位。"""
    return [target + ':' + item['id'] for item in SPECS[target]['items']]


def _validate_placement(spec, action, placed):
    fields = {'type', 'target', 'item', 'slot'}
    if spec['mode'] == 'dial':
        fields.add('value')
    if set(action) != fields:
        raise ValueError('物件操作信息不完整，请重新操作。')
    index, slot = action['item'], action['slot']
    if type(index) is not int or not 0 <= index < len(spec['items']):
        raise ValueError('这里没有这件物品。')
    item = spec['items'][index]
    if type(slot) is not int or slot != item['slot']:
        raise ValueError(item['label'] + '应放到“' + spec['slots'][item['slot']] + '”。')
    if spec['mode'] == 'sequence' and any(not done for done in placed[:index]):
        next_index = placed.index(False)
        raise ValueError('先放入“' + spec['items'][next_index]['label'] + '”，再接下一件。')
    if spec['mode'] == 'dial':
        value, dial = action['value'], spec['dial']
        if type(value) is not int or value != dial['goal']:
            raise ValueError('请把' + dial['label'] + '调到 ' + str(dial['goal']) + ' ' + dial['unit'] + '。')
    return index


def apply_scene_action(save, action):
    """校验装配、归类、先后或刻度；成功才写入当前存档副本。"""
    kind, target = action['type'], action['target']
    if kind not in {'scene_object', 'scene_reset'}:
        return False
    spec = SPECS.get(target)
    if spec is None:
        raise ValueError('这处设施没有独立物件操作。')
    keys = installed_keys(target)
    if kind == 'scene_reset':
        if set(action) != {'type', 'target'}:
            raise ValueError('重放操作格式不正确。')
        save['installed'] = [key for key in save['installed'] if key not in keys]
        return True
    placed = [key in save['installed'] for key in keys]
    index = _validate_placement(spec, action, placed)
    if target not in save['inspected']:
        save['inspected'].append(target)
    if keys[index] not in save['installed']:
        save['installed'].append(keys[index])
    return True


def validate_scene_inventory(save):
    """拒绝跳过顺序的存档以及把场景物件混入旧背包的状态。"""
    if any(item in material_targets() for item in save['inventory']):
        raise ValueError('场景物件应留在工位，不放入旧背包。')
    for target, spec in SPECS.items():
        if spec['mode'] != 'sequence':
            continue
        placed = [key in save['installed'] for key in installed_keys(target)]
        if any(placed[index] and not all(placed[:index]) for index in range(len(placed))):
            raise ValueError('场景物件的安装顺序不完整。')
