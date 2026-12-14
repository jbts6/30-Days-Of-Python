import type { ActionHandler, Catalog, Check, JsonValue, RunResult, SaveSnapshot, ScenarioLesson, ScenarioScene } from '../shared/contracts.js';
/** 后续章节共用公开条件、渐进提示外的输入说明与真实检查。 */
import { $, element, experimentPanels, requiredNode } from '../dom.js';

import { currentExperiment, scenarioLesson } from '../shared/experiment.js';
/** 将公开输入显示为合法的 Python 字面量。 */
export function pythonValue(value: JsonValue): string {
  if (value === null) return 'None';
  if (typeof value === 'boolean') return value ? 'True' : 'False';
  if (Array.isArray(value)) return '[' + value.map(pythonValue).join(', ') + ']';
  if (typeof value === 'object') return '{' + Object.entries(value).map(([k, v]) => JSON.stringify(k) + ': ' + pythonValue(v)).join(', ') + '}';
  return JSON.stringify(value);
}

/** 把嵌套课程数据缩写为记录数，避免输入面板重复展开整份教材数据。 */
export function scenarioInputNotes(inputs: Record<string, JsonValue>, roles: Record<string, string> = {}) {
  return Object.entries(inputs).map(([key, value]) => {
    if (key === 'countries' && Array.isArray(value)) {
      return '# ' + (roles[key] || key) + '，共 ' + value.length + ' 条记录；代码中可直接使用 ' + key;
    }
    return '# ' + (roles[key] || key) + '\n' + key + ' = ' + pythonValue(value);
  }).join('\n');
}

export class ScenarioLab {
  action!: ActionHandler;
  id!: string;
  scene!: ScenarioScene;
  pending!: Promise<unknown>;
  root!: HTMLDivElement;
  choices = element('select');
  summary!: HTMLParagraphElement;
  current!: string | null;
  private confirmed = 0;
  constructor(action: ActionHandler, id: string, scene: ScenarioScene) {
    this.action = action;
    this.id = id;
    this.scene = scene;
    this.pending = Promise.resolve();
    this.root = element('div', 'chapter-controls scenario-controls');
    this.root.dataset.chapter = id;
    const label = element('label', '', '现场输入');
    this.choices.setAttribute('aria-label', '切换现场条件');
    this.choices.addEventListener('change', () => this.change(this.choices.selectedIndex));
    label.append(this.choices);
    this.summary = element('p', 'caption');
    this.root.append(label, this.summary);
    $('experiment-controls').append(this.root);
    if (!document.querySelector('link[href="/styles/scenarios.css"]')) {
      const style = element('link');
      style.rel = 'stylesheet'; style.href = '/styles/scenarios.css';
      document.head.append(style);
    }
  }

  change(scenario: number) {
    const target = this.current;
    if (!target) return;
    this.pending = this.pending.then(async () => {
      if (!await this.action({ type: 'scenario', target, scenario }) && this.current === target) {
        this.choices.selectedIndex = this.confirmed;
      }
    });
  }

  flush() { return this.pending; }
  deactivate() { this.scene.deactivate(); }

  render(save: SaveSnapshot, catalog: Catalog, id: string, result: RunResult | null | undefined, dirty = false) {
    const lesson = scenarioLesson(catalog, id);
    if (!lesson) return;
    if (this.current !== id) {
      this.choices.replaceChildren(...lesson.scenarios.map((entry, index) => new Option(entry.label, String(index))));
    }
    this.current = id;
    const state = save.chapters[this.id];
    this.confirmed = state.scenario ?? 0;
    this.choices.selectedIndex = this.confirmed;
    const scenario = lesson.scenarios[this.choices.selectedIndex];
    this.summary.textContent = '每次运行都会核对全部 ' + lesson.scenarios.length + ' 组输入。'
      + (lesson.validator ? '判断正确就算通过，不必每组都打开通路。' : '');
    experimentPanels(true);
    requiredNode($('sensor-input'), '.caption').textContent = lesson.validator
      ? '以下输入由 test() 读取。方法里请使用传入的参数和对象属性。'
      : '现场已经提供这些变量 · 直接使用，不用重复赋值';
    $('sensor-source').textContent = scenarioInputNotes(scenario.inputs, lesson.roles);
    const { experiment, checks } = currentExperiment(save, id, this.id, result, dirty);
    this.renderChecks(lesson, checks);
    this.scene.render(lesson, scenario, checks[0], save.completed, !experiment?.rule_message);
    $('run-scene').textContent = checks.length ? '左侧现场采用当前条件的实际输出。其他公开条件的检查如下。' : '先看清输入，再运行；实际输出会出现在与代码同高的窗口中。';
  }

  renderChecks(lesson: ScenarioLesson, checks: Check[]) {
    $('experiment-check-title').textContent = checks.length ? '同一个工具，换组条件再核对' : '运行前公开的' + lesson.scenarios.length + '组条件';
    $('experiment-checks').replaceChildren();
    if (!checks.length) {
      for (const scenario of lesson.scenarios) {
        const row = element('li', 'scenario-check');
      row.append(element('strong', '', scenario.label), element('span', '', scenarioInputNotes(scenario.inputs, lesson.roles)));
        $('experiment-checks').append(row);
      }
      return;
    }
    for (const check of checks) {
      const row = element('li', 'scenario-check');
    row.append(element('strong', '', scenarioInputNotes(check.inputs, lesson.roles)));
      row.append(element('span', '', '预期：' + check.expected), element('span', '', '实际：' + (check.actual || '没有输出')));
      row.append(element('b', check.passed ? 'success' : 'error', check.passed ? '符合' : '再看看'));
      $('experiment-checks').append(row);
    }
  }
}
