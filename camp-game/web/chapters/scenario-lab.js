/** 后续章节共用公开条件、渐进提示外的输入说明与真实检查。 */
import { $, button, element } from '../dom.js';

/** 将公开输入显示为合法的 Python 字面量。 */
export function pythonValue(value) {
  if (value === null) return 'None';
  if (typeof value === 'boolean') return value ? 'True' : 'False';
  if (Array.isArray(value)) return '[' + value.map(pythonValue).join(', ') + ']';
  if (typeof value === 'object') return '{' + Object.entries(value).map(([k, v]) => JSON.stringify(k) + ': ' + pythonValue(v)).join(', ') + '}';
  return JSON.stringify(value);
}

export class ScenarioLab {
  constructor(action, id, scene) {
    this.action = action;
    this.id = id;
    this.scene = scene;
    this.pending = Promise.resolve();
    this.root = element('div', 'chapter-controls scenario-controls');
    this.root.dataset.chapter = id;
    this.root.append(element('h3', '', '先选择一组现场条件'));
    this.choices = element('div', 'scenario-choices');
    this.buttons = [];
    this.summary = element('p', 'caption');
    this.root.append(this.choices, this.summary);
    $('experiment-controls').append(this.root);
    if (!document.querySelector('link[href="/styles/scenarios.css"]')) {
      const style = element('link');
      style.rel = 'stylesheet'; style.href = '/styles/scenarios.css';
      document.head.append(style);
    }
  }

  change(scenario) {
    const target = this.current;
    this.pending = this.pending.then(() => this.action({ type: 'scenario', target, scenario }));
  }

  flush() { return this.pending; }
  deactivate() { this.scene.deactivate(); }

  render(save, catalog, id, result, dirty = false) {
    const lesson = catalog[id];
    if (!lesson.scenarios) return;
    this.current = id;
    const state = save.chapters[this.id];
    const scenario = lesson.scenarios[state.scenario];
    if (this.buttons.length !== lesson.scenarios.length) {
      this.choices.replaceChildren();
      this.buttons = lesson.scenarios.map((_, index) => {
        const choice = button('', 'scenario-choice', () => this.change(index));
        choice.dataset.scenario = index;
        this.choices.append(choice);
        return choice;
      });
    }
    this.summary.textContent = '运行会核对全部' + lesson.scenarios.length + '组公开条件。切换只改变现场输入，保留你的代码。';
    for (const key of ['experiment-controls', 'sensor-input', 'experiment-results', 'run-scene']) $(key).hidden = false;
    this.buttons.forEach((node, index) => {
      node.textContent = lesson.scenarios[index].label;
      node.setAttribute('aria-pressed', String(index === state.scenario));
    });
    $('sensor-input').querySelector('.caption').textContent = '现场已经提供这些变量 · 直接使用，不用重复赋值';
    $('sensor-source').textContent = Object.entries(scenario.inputs).map(([key, value]) => '# ' + lesson.roles[key] + '\n' + key + ' = ' + pythonValue(value)).join('\n');
    const proof = dirty ? null : save.ready[id];
    const experiment = !dirty && !result?.stale && result?.experiment?.revision === state.revision ? result.experiment : null;
    const checks = experiment?.checks || proof?.checks || [];
    this.renderChecks(lesson, checks);
    this.scene.render(lesson, scenario, checks[0], save.completed, !experiment?.rule_message);
    $('run-scene').textContent = checks.length ? '左侧现场采用当前条件的实际输出。其他公开条件的检查如下。' : '先看清输入，再运行；实际输出会出现在与代码同高的窗口中。';
  }

  renderChecks(lesson, checks) {
    $('experiment-check-title').textContent = checks.length ? '同一个工具，换组条件再核对' : '运行前公开的' + lesson.scenarios.length + '组条件';
    $('experiment-checks').replaceChildren();
    if (!checks.length) {
      for (const scenario of lesson.scenarios) {
        const row = element('li', 'scenario-check');
        row.append(element('strong', '', scenario.label), element('span', '', Object.entries(scenario.inputs).map(([k, v]) => k + ' = ' + pythonValue(v)).join('\n')));
        $('experiment-checks').append(row);
      }
      return;
    }
    for (const check of checks) {
      const row = element('li', 'scenario-check');
      row.append(element('strong', '', Object.entries(check.inputs).map(([k, v]) => k + ' = ' + pythonValue(v)).join('\n')));
      row.append(element('span', '', '预期：' + check.expected), element('span', '', '实际：' + (check.actual || '没有输出')));
      row.append(element('b', check.passed ? 'success' : 'error', check.passed ? '符合' : '再看看'));
      $('experiment-checks').append(row);
    }
  }
}
