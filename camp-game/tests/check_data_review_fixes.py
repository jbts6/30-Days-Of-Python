"""只复验审查发现的三节普通课与本批课程前置顺序。"""
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.curriculum import load_groups
from camp.runner import DockerRunner
from check_lessons import check_lessons

def main():
    """使用隔离容器检查账户、真实日期和同日前置关系。"""
    order = [entry['id'] for group in load_groups() for entry in group['lessons']]
    positions = {target: index for index, target in enumerate(order)}
    for earlier, later in [('xml_tree_reader', 'text_file_statistics'),
                           ('numpy_checkerboard', 'numpy_sequences_complex'),
                           ('numpy_normal_samples', 'matplotlib_histogram')]:
        assert positions[earlier] < positions[later], (earlier, later)
    checked = 0
    for group in load_groups():
        entry = group['lessons'][0]
        objectives = entry.get('objectives', [])
        prerequisite = group.get('prerequisite')
        if any(15 <= int(value[1:3]) <= 25 for value in objectives) and prerequisite in positions:
            assert positions[prerequisite] < positions[entry['id']], group['id']
            checked += 1
    print(f'Day15–25 已核对 {checked} 组课程的前置编号，均小于后继', flush=True)
    runner = DockerRunner(scope='data-review-fixes')
    try:
        check_lessons(runner, ['clock_components', 'date_time_parts', 'person_account_ledger'])
    finally:
        runner.cleanup()

if __name__ == '__main__':
    main()
