"""按独立轮廓分离图集，处理绳结等跨象限但互不相接的物件。"""
from array import array
from collections import deque

from PIL import Image


def _label(alpha, width, height, threshold):
    labels = array('I', [0]) * len(alpha)
    groups = []
    for start, value in enumerate(alpha):
        if value <= threshold or labels[start]:
            continue
        key = len(groups) + 1
        labels[start] = key
        pending = deque([start])
        count, sx, sy = 0, 0, 0
        while pending:
            index = pending.popleft()
            x, y = index % width, index // width
            count, sx, sy = count + 1, sx + x, sy + y
            neighbors = []
            if x: neighbors.append(index - 1)
            if x + 1 < width: neighbors.append(index + 1)
            if y: neighbors.append(index - width)
            if y + 1 < height: neighbors.append(index + width)
            for other in neighbors:
                if not labels[other] and alpha[other] > threshold:
                    labels[other] = key
                    pending.append(other)
        groups.append({'id': key, 'count': count, 'x': sx / count, 'y': sy / count})
    return labels, groups


def component_cells(image):
    """保持每个非透明像素，只把四个独立轮廓分别放进透明画布。"""
    width, height = image.size
    alpha = image.getchannel('A').tobytes()
    for threshold in (8, 32, 64, 128):
        labels, groups = _label(alpha, width, height, threshold)
        major = sorted(groups, key=lambda item: item['count'], reverse=True)[:4]
        quadrants = {(item['x'] >= width / 2, item['y'] >= height / 2) for item in major}
        if len(quadrants) == 4 and min(item['count'] for item in major) >= 100:
            break
    else:
        raise ValueError('无法确认四件独立物件，需人工检查母版')
    major.sort(key=lambda item: (item['y'] >= height / 2, item['x']))
    def closest(x, y):
        return min(range(4), key=lambda n: (major[n]['x'] - x) ** 2 + (major[n]['y'] - y) ** 2)
    owners = {item['id']: closest(item['x'], item['y']) for item in groups}
    channels = [bytearray(len(alpha)) for _ in range(4)]
    for index, value in enumerate(alpha):
        if value:
            owner = owners[labels[index]] if labels[index] else closest(index % width, index // width)
            channels[owner][index] = value
    result = []
    for channel in channels:
        cell = image.copy()
        cell.putalpha(Image.frombytes('L', image.size, bytes(channel)))
        result.append(cell)
    return result
