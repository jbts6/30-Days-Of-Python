"""沿真正透明的分隔带切出共享母版物件，保留所有可见像素。"""
import argparse
import json
from pathlib import Path

from PIL import Image
from .components import component_cells


def empty_cut(alpha, axis):
    """寻找中央无可见轮廓的分隔线；极淡噪点仍随各区域完整保留。"""
    size = alpha.width if axis == 'x' else alpha.height
    candidates = sorted(range(int(size * .35), int(size * .65)),
                        key=lambda n: abs(n - size / 2))
    for n in candidates:
        box = (n, 0, n + 1, alpha.height) if axis == 'x' else (0, n, alpha.width, n + 1)
        if alpha.crop(box).getextrema()[1] <= 8:
            return n
    raise ValueError('物件之间没有完整透明分隔，须重新生成该母版')


def split_sheet(path, ids, output):
    """无损分离四件物件并居中，禁止重采样或丢弃可见像素。"""
    named = [key for key in ids if key is not None]
    if len(ids) != 4 or len(set(named)) != len(named):
        raise ValueError('每张母版需四个格位，素材ID不得重复，空格使用null')
    image = Image.open(path).convert('RGBA')
    alpha = image.getchannel('A')
    try:
        row = empty_cut(alpha, 'y')
        boxes = []
        for top, bottom in ((0, row), (row, image.height)):
            column = empty_cut(alpha.crop((0, top, image.width, bottom)), 'x')
            boxes.extend([(0, top, column, bottom), (column, top, image.width, bottom)])
        cells = [image.crop(box) for box in boxes]
    except ValueError:
        cells = component_cells(image)
        boxes = [(0, 0, image.width, image.height)] * 4
    output = Path(output)
    output.mkdir(parents=True, exist_ok=True)
    records = []
    for key, box, cell in zip(ids, boxes, cells):
        if key is None:
            if cell.getchannel('A').getextrema()[1] > 8:
                raise ValueError('声明为空的格子含可见物件，须重新生成')
            continue
        bounds = cell.getchannel('A').getbbox()
        if not bounds:
            raise ValueError('物件为空：' + key)
        # 服务可能在外缘留下alpha=1的噪点；保留这些像素，仅用可见轮廓判断截断。
        visible = cell.getchannel('A').point(lambda value: 255 if value > 8 else 0).getbbox()
        if not visible:
            raise ValueError('物件没有可见轮廓：' + key)
        global_bounds = (box[0] + visible[0], box[1] + visible[1],
                         box[0] + visible[2], box[1] + visible[3])
        if min(global_bounds[:2]) == 0 or global_bounds[2] == image.width or global_bounds[3] == image.height:
            raise ValueError('物件触及外缘，可能被截断：' + key)
        crop = cell.crop(bounds)
        side = max(crop.size) + 32
        centered = Image.new('RGBA', (side, side))
        centered.paste(crop, ((side - crop.width) // 2, (side - crop.height) // 2))
        centered.save(output / (key + '.png'), 'PNG')
        records.append({'id': key, 'sheetSize': list(image.size), 'region': list(box),
                        'bounds': list(bounds), 'sourceSize': [side, side]})
    return records


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sheets', type=Path, required=True)
    parser.add_argument('--generated', type=Path, required=True)
    parser.add_argument('--output', type=Path, required=True)
    parser.add_argument('--available', action='store_true', help='明确允许只切分已返回的试点母版')
    args = parser.parse_args()
    records, missing = [], []
    sheets = json.loads(args.sheets.read_text(encoding='utf-8'))['sheets']
    for sheet in sheets:
        candidates = sorted((args.generated / sheet['id']).glob('*.png'))
        if not candidates:
            candidates = sorted((args.generated / Path(sheet['prompt']).stem).glob('*.png'))
        if not candidates:
            missing.append(sheet['id'])
            if args.available:
                continue
            raise ValueError('缺少母版：' + sheet['id'])
        if len(candidates) != 1:
            raise ValueError('必须先明确选定母版：' + sheet['id'])
        records.extend(split_sheet(candidates[0], sheet['sprites'], args.output))
    args.output.mkdir(parents=True, exist_ok=True)
    (args.output / 'provenance.json').write_text(
        json.dumps(records, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    if not records:
        raise ValueError('没有找到任何可切分母版')
    print(json.dumps({'sprites': len(records), 'missing': missing, 'output': str(args.output)}, ensure_ascii=False))


if __name__ == '__main__':
    main()
