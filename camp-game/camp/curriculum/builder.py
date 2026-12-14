"""将分主题教学稿编排为已有状态机可识别的课程。"""
from copy import deepcopy
import importlib
import json
import pkgutil

from .introductions import INTRODUCTIONS


def load_groups():
    """按稳定模块名读取已交付课组，不扫描或执行工作区任意文件。"""
    from . import content
    groups = []
    for module in sorted(pkgutil.iter_modules(content.__path__), key=lambda item: item.name):
        if module.name.startswith('d') and module.name[1:3].isdigit():
            loaded = importlib.import_module(content.__name__ + '.' + module.name)
            groups.extend(getattr(loaded, 'GROUPS', ()))
    return groups


def _validate_entry(entry):
    for field in ('id', 'name', 'goal', 'explanation'):
        if not isinstance(entry.get(field), str) or not entry[field].strip():
            raise ValueError('课例缺少教学字段：' + field)
    if len(entry.get('hints', ())) != 3 or not all(entry['hints']):
        raise ValueError(entry['id'] + '需要三条非空提示。')
    if not entry.get('syntax') or any(not item.get('code') or not item.get('explanation')
                                    for item in entry['syntax']):
        raise ValueError(entry['id'] + '缺少语法主题和解释。')
    if len(entry.get('cases', ())) != 4:
        raise ValueError(entry['id'] + '需要四组公开条件。')
    if not entry.get('objectives') or not entry.get('solution'):
        raise ValueError(entry['id'] + '缺少来源目标或参考程序。')


def _reference(entry):
    from pathlib import Path
    day = int(entry['objectives'][0][1:3])
    root = Path(__file__).resolve().parents[3]
    folders = sorted(root.glob(f'{day:02d}_Day_*'))
    sources = sorted(folders[0].glob('*.md')) if folders else []
    return sources[0].relative_to(root).as_posix() if sources else 'readme.md'


def _seed(entry):
    if 'project' not in entry:
        return entry['seed']
    project = entry['project']
    return json.dumps({'version': 1, 'files': project['seedFiles'],
                       'commands': project['commands'], 'stdin': project.get('stdin', '')},
                      ensure_ascii=False)


def _syntax(entry):
    notes = [{'code': note['code'], 'text': note['explanation']} for note in entry['syntax']]
    if notes[0]['text'] != entry['explanation']:
        notes[0]['text'] = entry['explanation'] + '\n\n' + notes[0]['text']
    return notes


def _lesson(entry, group, chapter_number, number):
    title, description = INTRODUCTIONS.get(entry['id'], (entry['name'], entry['explanation']))
    scenarios = [{'id': 'case-' + str(index + 1), 'label': case['label'],
                  'name': case['label'], 'inputs': deepcopy(case['inputs']),
                  **({'stdin': case['stdin']} if 'stdin' in case else {})}
                 for index, case in enumerate(entry['cases'])]
    lesson = {
        'id': entry['id'], 'name': entry['name'], 'title': entry.get('title', title),
        'description': entry.get('description', description),
        'clue': entry.get('clue', entry['explanation']), 'seed': _seed(entry),
        'goal': entry['goal'], 'syntax': _syntax(entry),
        'hints': list(entry['hints']), 'roles': dict(entry.get('roles', {})),
        'scenarios': scenarios, 'concept': '你练习了：' + entry['name'],
        'done': '这几组都试过了，结果都对。可以接着往下走了。',
        'reading': [], 'label': entry['name'], 'chapter': chapter_number,
        'number': str(number), 'trace_view': 'plain', 'materials': [],
        'scaffold': 'write',
        'activate': '启用' + entry['name'],
        'reference': entry.get('reference', _reference(entry)),
        'reference_title': entry.get('reference_title', '原教材 · 对应知识点'),
        'objectives': list(entry['objectives']),
        'course_group': {'id': group['id'], 'title': group['title'],
                         'number': chapter_number, 'map': group.get('map', 'workshop'),
                         'description': group.get('description', '把学过的规则用于新的营地工作。')},
    }
    if 'project' in entry:
        lesson['project'] = deepcopy(entry['project'])
    return lesson


def _chapter(group, chapter_number, start):
    importlib.import_module(__package__.rsplit('.', 1)[0] + '.chapters')
    from .ordinary import SupplementalChapter
    from ..project_chapter import ProjectChapter
    entries = group['lessons']
    modes = {'project' in entry for entry in entries}
    if len(modes) != 1:
        raise ValueError('同一课组不能混合普通与项目课型：' + group['id'])
    chapter = ProjectChapter() if True in modes else SupplementalChapter()
    chapter.id, chapter.title = group['id'], group['title']
    chapter.lessons, chapter.prerequisites, chapter.entries = {}, {}, {}
    chapter.specs = {}
    previous = group.get('prerequisite', 'robot')
    for index, entry in enumerate(entries):
        _validate_entry(entry)
        target = entry['id']
        chapter.lessons[target] = _lesson(entry, group, chapter_number, start + index)
        chapter.prerequisites[target] = (previous,) if isinstance(previous, str) else tuple(previous)
        chapter.entries[target] = entry
        if 'project' in entry:
            chapter.specs[target] = entry['spec']
        previous = target
    return chapter


def build_chapters(groups=None, start_chapter=27, start_lesson=101):
    """创建确定顺序的课组，并拒绝重复编号或不完整的教学内容。"""
    groups = load_groups() if groups is None else groups
    chapters, targets = {}, set()
    number = start_lesson
    for index, group in enumerate(groups):
        ids = [entry['id'] for entry in group['lessons']]
        if group['id'] in chapters or len(ids) != len(set(ids)) or targets.intersection(ids):
            raise ValueError('新课组或任务编号重复：' + group['id'])
        targets.update(ids)
        chapters[group['id']] = _chapter(group, start_chapter + index, number)
        number += len(ids)
    return chapters


def reference_solutions(groups=None):
    """返回私有验收程序；公开课程目录不会读取这一字段。"""
    result = {}
    for group in load_groups() if groups is None else groups:
        for entry in group['lessons']:
            code = entry['solution']
            result[entry['id']] = json.dumps(code, ensure_ascii=False) if isinstance(code, dict) else code
    return result


def retired_project_seeds(groups=None):
    """构造供 revision==0 存档迁移使用的旧项目草稿，只供后端读取。"""
    result = {}
    for group in load_groups() if groups is None else groups:
        for entry in group['lessons']:
            project = entry.get('project')
            old_files = entry.get('_retired_project_seed_files')
            if project is None or old_files is None:
                continue
            previous = json.dumps({
                'version': 1,
                'files': old_files,
                'commands': project['commands'],
                'stdin': project.get('stdin', ''),
            }, ensure_ascii=False)
            result[entry['id']] = (previous,)
    return result
