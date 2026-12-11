"""核验正式图集边界与原生源像素，输出实际体积，不产生测试产物。"""
import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image

from .build import ROOT, read_json


def audit(manifest_path, source_dir):
    """逐件重建画布并比较RGBA字节，证明裁切装箱没有重采样。"""
    manifest = read_json(manifest_path)
    pages = {}
    for key, sprite in manifest['sprites'].items():
        url = sprite['url']
        if url not in pages:
            pages[url] = Image.open(ROOT / 'web' / url.lstrip('/')).convert('RGBA')
        page = pages[url]
        if list(page.size) != sprite['pageSize']:
            raise ValueError('图集尺寸不一致：' + url)
        x, y, width, height = sprite['frame']
        if min(x, y) < 0 or x + width > page.width or y + height > page.height:
            raise ValueError('裁切超出图集：' + key)
        restored = Image.new('RGBA', tuple(sprite['sourceSize']))
        restored.paste(page.crop((x, y, x + width, y + height)), tuple(sprite['offset']))
        expected = Image.open(source_dir / (key + '.png')).convert('RGBA')
        if restored.size != expected.size or restored.tobytes() != expected.tobytes():
            raise ValueError('原像素发生变化：' + key)
        if hashlib.sha256(expected.tobytes()).hexdigest() != sprite['sourceHash']:
            raise ValueError('来源哈希不匹配：' + key)
    return {'sprites': len(manifest['sprites']), 'pages': len(pages),
            'bytes': sum((ROOT / 'web' / url.lstrip('/')).stat().st_size for url in pages),
            'pixelEquality': True}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--manifest', type=Path, required=True)
    parser.add_argument('--source-dir', type=Path, required=True)
    args = parser.parse_args()
    print(json.dumps(audit(args.manifest, args.source_dir), ensure_ascii=False))


if __name__ == '__main__':
    main()
