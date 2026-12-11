"""共享美术清单解析；课程状态与素材文件分离。"""
from pathlib import Path
from copy import deepcopy
import json

ROOT = Path(__file__).resolve().parents[1]


def load_sprites():
    """读取正式图集描述；迁移前允许清单尚未创建。"""
    path = ROOT / 'web/assets/shared/objects.json'
    if not path.exists():
        return {}
    return json.loads(path.read_text(encoding='utf-8'))['sprites']


SPRITES = load_sprites()


def resolve_art(spec):
    """解析共享素材ID，拒绝缺失资源，不改变课程与存档ID。"""
    for role in ('source', 'target'):
        key = spec.get(role + 'Sprite')
        if key is not None:
            if key not in SPRITES:
                raise ValueError('未知共享素材：' + key)
            spec[role + 'Art'] = deepcopy(SPRITES[key])
    return spec


def art_url(art):
    """取直接图片或图集的正式静态路径。"""
    return art if isinstance(art, str) else art['url']


def scene_urls():
    """列出正式场景清单声明的静态图片，保持HTTP白名单。"""
    path = ROOT / 'web/assets/shared/scenes.json'
    if not path.exists():
        return []
    data = json.loads(path.read_text(encoding='utf-8'))
    return [*data['backgrounds'], *data.get('previews', []), *(sprite['url'] for sprite in data['sprites'].values()),
            *(scene['art'] for scene in data['maps'].values())]
