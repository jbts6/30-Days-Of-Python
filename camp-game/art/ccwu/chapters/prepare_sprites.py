"""Extract individually reviewed sprites from a CCWu magenta sheet."""
import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image


def remove_magenta(image):
    """Turn the key color into alpha and reduce color spill around edges."""
    pixels = []
    for red, green, blue in image.convert("RGB").get_flattened_data():
        strength = min(red, blue) - green
        alpha = max(0, min(255, round((140 - strength) * 2.5)))
        if not alpha:
            pixels.append((0, 0, 0, 0))
        elif alpha < 255:
            spill = max(0, strength - 36)
            pixels.append((red - spill, green, blue - spill, alpha))
        else:
            pixels.append((red, green, blue, alpha))
    result = Image.new("RGBA", image.size)
    result.putdata(pixels)
    return result


def make_sprite(atlas, crop, target):
    """Save a trimmed WebP and report its native position on the source sheet."""
    x, y, right, bottom = crop
    if not (0 <= x < right <= atlas.width and 0 <= y < bottom <= atlas.height):
        raise ValueError(f"裁切范围超出素材表：{crop}")
    tile = atlas.crop(crop)
    rect = tile.getbbox()
    if rect is None:
        raise ValueError(f"找不到物件：{target.name}")
    left, top, edge, base = rect
    if left == 0 or top == 0 or edge == tile.width or base == tile.height:
        raise ValueError(f"物件贴到裁切边缘，需要调整范围：{target.name}")
    left, top = max(0, left - 4), max(0, top - 4)
    edge, base = min(tile.width, edge + 4), min(tile.height, base + 4)
    sprite = tile.crop((left, top, edge, base))
    sprite.save(target, lossless=True)
    return [x + left, y + top, sprite.width, sprite.height]


def main():
    """Read crops from the review file and export transparent WebP assets."""
    parser = argparse.ArgumentParser()
    for field in ("source", "review", "output"):
        parser.add_argument(field, type=Path)
    args = parser.parse_args()
    source = args.source.read_bytes()
    review = json.loads(args.review.read_text(encoding="utf-8"))
    with Image.open(args.source) as image:
        atlas = remove_magenta(image)
    args.output.mkdir(parents=True, exist_ok=True)
    result = {"sourceSha256": hashlib.sha256(source).hexdigest(), "atlasSize": list(atlas.size), "sprites": {}}
    atlas.save(args.output / "atlas.webp", lossless=True)
    for name, crop in review["crops"].items():
        target = args.output / f"{name}.webp"
        result["sprites"][name] = {"image": target.name, "rect": make_sprite(atlas, crop, target)}
    (args.output / "sprites.json").write_text(
        json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8",
    )


if __name__ == "__main__":
    main()
