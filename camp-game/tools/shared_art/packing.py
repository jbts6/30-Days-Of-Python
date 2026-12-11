"""确定性打包原生像素；只裁透明边，绝不缩放或量化。"""
from pathlib import Path
from hashlib import sha256
from PIL import Image

def _inside(a, b):
    return (a[0] >= b[0] and a[1] >= b[1]
            and a[0]+a[2] <= b[0]+b[2] and a[1]+a[3] <= b[1]+b[3])


def _split(free, used):
    result = []
    x, y, w, h = used
    for a, b, c, d in free:
        if x >= a+c or x+w <= a or y >= b+d or y+h <= b:
            result.append((a, b, c, d))
            continue
        if x > a:
            result.append((a, b, x-a, d))
        if x+w < a+c:
            result.append((x+w, b, a+c-x-w, d))
        if y > b:
            result.append((a, b, c, y-b))
        if y+h < b+d:
            result.append((a, y+h, c, b+d-y-h))
    result = list(dict.fromkeys(result))
    return [r for i, r in enumerate(result) if r[2] > 0 and r[3] > 0
            and not any(i != j and _inside(r, other) for j, other in enumerate(result))]


def _load(entries, size, padding):
    loaded, seen = [], set()
    for item in entries:
        key = item['id']
        if key in seen:
            raise ValueError('素材ID重复：' + key)
        seen.add(key)
        image = Image.open(item['path']).convert('RGBA')
        if not image.getchannel('A').getbbox():
            raise ValueError('素材完全透明：' + key)
        bounds = image.getbbox(alpha_only=False)
        crop = image.crop(bounds)
        if max(crop.size)+padding*2 > size:
            raise ValueError('素材尺寸超过图集，不能自动缩小：' + key)
        loaded.append({**item, 'image': crop, 'bounds': bounds,
                       'sourceSize': list(image.size), 'hash': sha256(image.tobytes()).hexdigest()})
    return sorted(loaded, key=lambda r: (-max(r['image'].size), -r['image'].width*r['image'].height, r['id']))


def _choose(pages, width, height, size):
    options = []
    for number, page in enumerate(pages):
        for rect in page['free']:
            if width <= rect[2] and height <= rect[3]:
                dw, dh = rect[2]-width, rect[3]-height
                options.append((min(dw, dh), max(dw, dh), number, rect))
    if not options:
        pages.append({'free': [(0, 0, size, size)], 'image': Image.new('RGBA', (size, size))})
        return len(pages)-1, (0, 0, size, size)
    _, _, number, rect = min(options)
    return number, rect


def pack_sprites(entries, output, prefix='objects', size=1024, padding=2):
    """将素材无损装入图集页，返回定位清单，不修改源图。"""
    output = Path(output)
    loaded = _load(entries, size, padding)
    pages, sprites = [], {}
    for item in loaded:
        image = item['image']
        width, height = image.width+padding*2, image.height+padding*2
        number, rect = _choose(pages, width, height, size)
        x, y = rect[0]+padding, rect[1]+padding
        page = pages[number]
        page['image'].paste(image, (x, y))
        page['free'] = _split(page['free'], (rect[0], rect[1], width, height))
        name = page_name(prefix, number)
        sprite = {'id': item['id'], 'url': f'/assets/shared/{name}',
            'pageSize': [size, size], 'frame': [x, y, image.width, image.height],
            'sourceSize': item['sourceSize'], 'offset': list(item['bounds'][:2]),
            'sourceHash': item['hash']}
        if 'anchor' in item:
            sprite['anchor'] = item['anchor']
        sprites[item['id']] = sprite
    output.mkdir(parents=True, exist_ok=True)
    for number, page in enumerate(pages):
        target = output / page_name(prefix, number)
        page['image'].save(target, 'WEBP', lossless=True, exact=True)
    return {'version': 1, 'sprites': sprites}


def page_name(prefix, number):
    """获取图集页的发布文件名。"""
    return f'{prefix}-{number + 1:02}.webp'
