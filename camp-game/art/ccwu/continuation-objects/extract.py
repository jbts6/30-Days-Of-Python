"""将已生成源图裁为独立透明PNG，保留哈希、背景处理与裁切证据。"""
import argparse
import hashlib
import json
from collections import deque
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
GAME = ROOT.parents[2]
GENERATED = GAME / '.test-artifacts/continuation-objects/generated'
ASSETS = GAME / 'web/assets/continuation/objects'


def read_json(file):
    """读取可审查的制图元数据。"""
    return json.loads(file.read_text(encoding='utf-8'))


def transparent(image):
    """保留真实透明通道；只去除明确的棋盘格或单色抠像背景。"""
    rgba = image.convert('RGBA')
    alpha = rgba.getchannel('A').histogram()
    if sum(alpha[:16]) > image.width * image.height * .1:
        rgba.putalpha(rgba.getchannel('A').point(lambda a: 0 if a < 24 else a))
        return rgba, '保留原始透明通道，移除低透明度背景噪声'
    data = list(rgba.get_flattened_data())
    corners = [rgba.getpixel((x, y)) for x, y in [(0, 0), (image.width - 1, 0),
               (0, image.height - 1), (image.width - 1, image.height - 1)]]
    neutral = all(max(p[:3]) - min(p[:3]) < 25 and min(p[:3]) > 95 for p in corners)
    magenta = all(p[0] > p[1] + 65 and p[2] > p[1] + 65 for p in corners)
    if not neutral and not magenta:
        raise ValueError('无可靠透明通道或纯背景，需人工复核源图')
    candidates = bytearray((max(r, g, b) - min(r, g, b) < 8 and min(r, g, b) > 95)
                           if neutral else (r > g + 65 and b > g + 65) for r, g, b, a in data)
    queue = deque()
    width, height = rgba.size
    for y in range(height):
        for x in ([0, width - 1] if y not in (0, height - 1) else range(width)):
            index = y * width + x
            if candidates[index] == 1:
                candidates[index] = 2
                queue.append(index)
    while queue:
        index = queue.popleft()
        neighbors = [index - width, index + width]
        if index % width:
            neighbors.append(index - 1)
        if index % width < width - 1:
            neighbors.append(index + 1)
        for other in neighbors:
            if 0 <= other < len(data) and candidates[other] == 1:
                candidates[other] = 2
                queue.append(other)
    cleaned = [(r, g, b, 0 if candidates[i] == 2 else a) for i, (r, g, b, a) in enumerate(data)]
    rgba.putdata(cleaned)
    return rgba, '移除无彩色棋盘格背景' if neutral else '移除纯品红抠像背景'


def clean_fragments(crop):
    """去除扩展裁切边缘的邻格碎片，保留多部件物品。"""
    width, height = crop.size
    alpha = bytearray(crop.getchannel('A').tobytes())
    visited = bytearray(len(alpha))
    components = []
    for start, value in enumerate(alpha):
        if value <= 24 or visited[start]:
            continue
        queue, component = deque([start]), []
        visited[start] = 1
        while queue:
            index = queue.popleft()
            component.append(index)
            neighbors = [index - width, index + width]
            if index % width:
                neighbors.append(index - 1)
            if index % width < width - 1:
                neighbors.append(index + 1)
            for other in neighbors:
                if 0 <= other < len(alpha) and alpha[other] > 24 and not visited[other]:
                    visited[other] = 1
                    queue.append(other)
        components.append(component)
    largest = max(map(len, components), default=0)
    threshold = max(80, largest * .025)
    mask = bytearray(len(alpha))
    for component in components:
        edge = any(index < width or index >= len(alpha) - width or index % width in (0, width - 1)
                   for index in component)
        if len(component) >= threshold and (not edge or len(component) >= largest * .5):
            for index in component:
                mask[index] = alpha[index]
    crop.putalpha(Image.frombytes('L', crop.size, bytes(mask)))
    return crop


def save_piece(sheet, box, destination):
    """按明确网格取出物件，留安全透明边距且不改变PNG格式。"""
    crop = clean_fragments(sheet.crop(box))
    strong = crop.getchannel('A').point(lambda a: 255 if a > 80 else 0)
    bounds = strong.getbbox()
    if bounds is None:
        raise ValueError('物件裁切后为空：' + str(destination))
    touches = bounds[0] < 2 or bounds[1] < 2 or bounds[2] > crop.width - 2 or bounds[3] > crop.height - 2
    crop = crop.crop((max(0, bounds[0] - 2), max(0, bounds[1] - 2),
                     min(crop.width, bounds[2] + 2), min(crop.height, bounds[3] + 2)))
    scale = 352 / max(crop.size)
    crop = crop.resize((round(crop.width * scale), round(crop.height * scale)), Image.Resampling.LANCZOS)
    output = Image.new('RGBA', (384, 384))
    output.alpha_composite(crop, ((384 - crop.width) // 2, (384 - crop.height) // 2))
    destination.parent.mkdir(parents=True, exist_ok=True)
    output.save(destination, optimize=True)
    return {'file': destination.relative_to(GAME).as_posix(), 'box': box,
            'sha256': hashlib.sha256(destination.read_bytes()).hexdigest(),
            'bytes': destination.stat().st_size, 'edgeReview': touches}


def extract(chapter):
    """检查任务结果后逐课输出源物件与接收器。"""
    overrides = read_json(ROOT / 'generation-overrides.json')
    routing = overrides.get(chapter['id'], {})
    directory = GENERATED / routing.get('directory', chapter['id'])
    record = read_json(directory / 'result.json')
    paths = record.get('downloaded_files', record.get('result', {}).get('downloaded_files', []))
    paths = [Path(p) for p in paths if Path(p).suffix == '.png' and Path(p).exists()]
    if not paths:
        raise ValueError('没有已完成PNG源图')
    original = paths[-1]
    with Image.open(original) as image:
        sheet, method = transparent(image)
    count = len(chapter['lessons'])
    files = []
    for index, spec in enumerate(chapter['lessons']):
        for row, kind in enumerate(['source', 'target']):
            margin = round(sheet.width / count * .05)
            box = [max(0, round(index * sheet.width / count) - margin), max(0, round(row * sheet.height / 2) - margin),
                   min(sheet.width, round((index + 1) * sheet.width / count) + margin),
                   min(sheet.height, round((row + 1) * sheet.height / 2) + margin)]
            files.append(save_piece(sheet, box, ASSETS / chapter['id'] / (spec['lesson'] + '-' + kind + '.png')))
    return {'id': chapter['id'], 'number': chapter['number'], 'source': original.relative_to(GAME).as_posix(),
            'sourceSha256': hashlib.sha256(original.read_bytes()).hexdigest(), 'model': 'gpt-image-2.6',
            'provider': routing.get('provider', 'ccwu' if chapter['number'] % 2 == 0 else '55520'),
            'processing': method, 'sourceSize': list(sheet.size), 'files': files}


def contact_sheet(chapters, first):
    """制作成对物件审查页，只作为验收附件。"""
    canvas = Image.new('RGB', (1100, len(chapters) * 200), '#193537')
    draw = ImageDraw.Draw(canvas)
    font_path = Path('C:/Windows/Fonts/msyh.ttc')
    font = ImageFont.truetype(str(font_path), 16) if font_path.exists() else ImageFont.load_default()
    for row, chapter in enumerate(chapters):
        draw.text((8, row * 200 + 4), str(chapter['number']) + ' ' + chapter['title'], fill='#f4cd83', font=font)
        for col, spec in enumerate(chapter['lessons']):
            for index, kind in enumerate(['source', 'target']):
                file = ASSETS / chapter['id'] / (spec['lesson'] + '-' + kind + '.png')
                if not file.exists():
                    continue
                with Image.open(file) as image:
                    image.thumbnail((105, 120))
                    canvas.paste(image, (col * 220 + index * 106, row * 200 + 36), image)
            draw.text((col * 220 + 4, row * 200 + 156), spec['name'][:12], fill='#edf1e9', font=font)
    output = GAME / '.test-artifacts/continuation-objects' / ('review-' + str(first) + '.png')
    canvas.save(output)
    return output


def main():
    """处理指定十章；缺失和异常明确留在报告，不伪造成功。"""
    parser = argparse.ArgumentParser()
    parser.add_argument('--first', type=int, required=True)
    args = parser.parse_args()
    chapters = read_json(GAME / 'web/chapters/continuation/objects' / f'{args.first}-{args.first + 9}.json')
    evidence = ROOT / 'provenance.json'
    records = {r['id']: r for r in read_json(evidence)} if evidence.exists() else {}
    errors = []
    for chapter in chapters:
        try:
            records[chapter['id']] = extract(chapter)
        except (OSError, ValueError, KeyError) as error:
            errors.append({'chapter': chapter['number'], 'id': chapter['id'], 'error': str(error)})
    evidence.write_text(json.dumps(sorted(records.values(), key=lambda r: r['number']), ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({'chapters': len(records), 'errors': errors, 'contactSheet': str(contact_sheet(chapters, args.first)),
                      'edgeReview': [r['number'] for r in records.values() if any(f['edgeReview'] for f in r['files'])]}, ensure_ascii=False))


if __name__ == '__main__':
    main()
