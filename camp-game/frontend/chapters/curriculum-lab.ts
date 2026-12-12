import type { ActionHandler, Catalog, Check, RunResult, SaveSnapshot, ScenarioLesson } from '../shared/contracts.js';
/** 普通补课复用公开条件；项目课展示真实文件断言而不预播正确结果。 */
import { $, element, requiredNode } from '../dom.js';
import { ScenarioLab } from './scenario-lab.js';
import { AlgorithmScene } from './algorithm-scene.js';
import { currentExperiment } from '../shared/experiment.js';
import { objectProgress } from '../scene-objects/rules.js';

export class CurriculumLab extends ScenarioLab {
  project!: boolean;
  constructor(action: ActionHandler, id: string, project: boolean) {
    const scene = project ? { render() {}, deactivate() {} } : new AlgorithmScene(id);
    super(action, id, scene);
    this.project = project;
  }

  render(save: SaveSnapshot, catalog: Catalog, id: string, result: RunResult | null | undefined, dirty = false) {
    super.render(save, catalog, id, result, dirty);
    if (!this.project) return;
    const lesson = catalog[id];
    const scenario = lesson.scenarios?.[save.chapters[this.id].scenario ?? 0];
    if (!scenario) return;
    const spec = lesson.scene_object;
    const dial = spec?.dial;
    const calibrated = dial && spec && objectProgress(spec, save).every(Boolean);
    const setting = calibrated ? '工位已校准 · ' + dial.label + ' ' + dial.goal + ' ' + dial.unit + '。' : '';
    requiredNode($('sensor-input'), '.caption').textContent = setting + '本组数据写入 input.json。';
    $('sensor-source').textContent = JSON.stringify(scenario.inputs, null, 2)
      + (scenario.stdin !== undefined ? String.fromCharCode(10) + '标准输入：' + JSON.stringify(scenario.stdin) : '');
    const { checks } = currentExperiment(save, id, this.id, result, dirty);
    const check = checks[save.chapters[this.id].scenario ?? 0];
    const feedback = this.projectScene(id, check) || (checks.length ? setting : setting + '运行后，在这里查看文件、服务回复或图表。');
    $('run-scene').replaceChildren(feedback);
    $('run-scene').hidden = !feedback;
  }
  projectScene(id: string, check: Check | undefined) {
    const actual = check?.assertions?.find(assertion => assertion.id === 'result')?.actual;
    if (id === 'numpy_reshape_copy' && Array.isArray(actual) && Array.isArray(actual[0])) {
      const [matrix, copy, original] = actual;
      const tray = element('span', 'reshape-tray');
      tray.append(element('span', '', '苗盘 ' + matrix.length + ' 行 × ' + (Array.isArray(matrix[0]) ? matrix[0].length : check?.inputs.cols ?? 0) + ' 列。'));
      for (const row of matrix.slice(0, 6)) {
        if (!Array.isArray(row)) continue;
        const cells = element('span', 'reshape-row');
        cells.append(...row.slice(0, 8).map(value => element('code', '', JSON.stringify(value))));
        tray.append(cells);
      }
      tray.append(element('span', '', '副本 ' + JSON.stringify(copy) + '，原始读数 ' + JSON.stringify(original) + '。'));
      return tray;
    }
    if (id === 'matplotlib_histogram' && Array.isArray(actual) && Array.isArray(actual[0]) && Array.isArray(actual[1])) {
      return '分布展示框 · 区间边界 ' + actual[1].join(' / ') + '，每箱计数 ' + actual[0].join(' / ') + '。';
    }
    return '';
  }

  renderChecks(lesson: ScenarioLesson, checks: Check[]) {
    if (!this.project || !checks.length) return super.renderChecks(lesson, checks);
    $('experiment-check-title').textContent = '项目检查 · 四组输入';
    const list = $('experiment-checks');
    list.replaceChildren();
    for (const check of checks) {
      const row = element('li', 'scenario-check');
      row.append(element('strong', '', check.case_id || '项目检查'));
      for (const assertion of check.assertions || []) {
        row.append(element('span', '', assertion.id + '：预期 ' + JSON.stringify(assertion.expected)
          + '；实际 ' + JSON.stringify(assertion.actual)));
      }
      row.append(element('b', check.passed ? 'success' : 'error', check.passed ? '符合' : '需要调整'));
      list.append(row);
    }
  }
}
