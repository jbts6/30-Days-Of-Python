import type { Check, RunResult, Scenario } from '../shared/contracts.js';
import { button, element } from '../dom.js';
import { pythonValue } from '../chapters/scenario-lab.js';

/** 以 Python 格式展示运行时实际收到的输入。 */
export function showInputs(inputs: Scenario['inputs']) {
  return Object.entries(inputs).map(([key, value]) => key + ' = ' + pythonValue(value)).join('\n');
}

function scenarioName(scenarios: Scenario[], check: Check, index: number) {
  if (check.case_id) return check.case_id;
  if (check.water_level != null && check.temperature != null) return `水位 ${check.water_level}% · 温度 ${check.temperature}°C`;
  if (check.water_level != null) return `水位 ${check.water_level}%`;
  if (check.temperature != null) return `温度 ${check.temperature}°C`;
  const match = scenarios.find(scene => Object.keys(scene.inputs).every(key =>
    JSON.stringify(scene.inputs[key]) === JSON.stringify(check.inputs?.[key])));
  return match?.label ?? '第 ' + (index + 1) + ' 组';
}

/** 两侧按预期输出的行数对齐，额外输出合在末行，避免为大量打印逐行创建节点。 */
function comparison(check: Check) {
  const grid = element('div', 'cf-compare');
  const expected = check.expected ?? '';
  const lines = expected.split('\n').length;
  grid.style.gridTemplateRows = 'repeat(' + (lines + 1) + ', auto)';
  for (const [title, text] of [['预期输出', expected], ['实际输出', check.actual ?? '']]) {
    const column = element('div');
    column.append(element('span', '', title));
    const values = (text || '没有输出').split('\n');
    for (let i = 0; i < lines; i++) {
      const value = i === lines - 1 ? values.slice(i).join('\n') : values[i];
      column.append(element('pre', '', value ?? ''));
    }
    grid.append(column);
  }
  return grid;
}

/** 左侧检查面板复用工位所占空间，选择检查组不改变本次执行条件。 */
export class Inspection {
  readonly panel = element('section', 'cf-inspection');
  readonly trigger = button('查看输出和逐组检查', 'text-button cf-detail', () => this.toggle(!!this.panel.hidden));
  readonly output = element('details', 'cf-output');
  private readonly title = element('h3');
  private readonly outputLabel = element('summary');
  scenarios: Scenario[] = [];
  private readonly checks = element('div', 'cf-checks');
  private readonly count = element('span', 'cf-count');
  private readonly back = button('返回现场', 'text-button', () => this.toggle(false));
  private previous?: Check[];

  constructor() {
    this.panel.id = 'classification-inspection';
    this.panel.setAttribute('aria-label', '运行检查');
    this.trigger.setAttribute('aria-controls', this.panel.id);
    const heading = element('div', 'cf-inspection-heading');
    heading.append(this.title, this.count, this.back);
    this.output.append(this.outputLabel);
    this.panel.append(heading, this.checks, this.output);
    this.reset();
  }

  /** 收起后保留当前草稿与现场选择，手动关闭时将焦点交还给入口。 */
  toggle(open: boolean, focus = true) {
    this.panel.hidden = !open;
    this.trigger.setAttribute('aria-expanded', String(open));
    this.trigger.textContent = open ? '收起输出和逐组检查' : '查看输出和逐组检查';
    if (open) this.panel.scrollTop = 0;
    if (!focus) return;
    (open ? this.back : this.trigger).focus({ preventScroll: true });
    if (matchMedia('(max-width: 800px), (max-height: 530px)').matches) {
      (open ? this.panel : this.trigger).scrollIntoView({ block: 'nearest' });
    }
  }

  /** 离开工位或切换输入时清除旧检查。 */
  reset() {
    this.toggle(false, false);
    this.previous = undefined;
    this.output.open = false;
    this.checks.replaceChildren();
  }

  /** 直接使用检查记录的输入和输出，默认定位第一组未通过的条件。 */
  update(checks: Check[], show: boolean, result?: RunResult | null) {
    const previousRun = result?.stale && (result.status === 'succeeded' || result.status === 'failed');
    this.trigger.hidden = !show && !previousRun;
    if (this.trigger.hidden) {
      if (this.previous) this.reset();
      return;
    }
    this.title.textContent = previousRun ? '上次运行 · 代码已修改' : '运行检查';
    this.outputLabel.textContent = previousRun ? '上次运行的原始输出' : '本次运行的原始输出';
    if (previousRun) checks = result.experiment?.checks ?? [];
    if (checks === this.previous) return;
    this.previous = checks;
    const passed = checks.filter(check => check.passed).length;
    this.count.textContent = checks.length ? passed + ' / ' + checks.length + ' 组通过' : '未生成逐组结果';
    const first = Math.max(0, checks.findIndex(check => !check.passed));
    this.checks.replaceChildren(...checks.map((check, i) => this.row(check, i, first === i)));
    this.output.open = true;
    this.panel.scrollTop = 0;
  }

  private row(check: Check, index: number, open: boolean) {
    const row = element('details');
    row.name = 'classification-check';
    row.open = open;
    const summary = element('summary');
    summary.append(element('span', '', scenarioName(this.scenarios, check, index)),
      element('b', check.passed ? 'success' : 'error', check.passed ? '已通过' : '未通过'));
    const inputs = element('pre', 'cf-check-inputs', showInputs(check.inputs ?? {}));
    row.append(summary);
    if (inputs.textContent) row.append(inputs);
    if (check.expected || check.actual || !check.assertions?.length) row.append(comparison(check));
    for (const item of check.assertions ?? []) {
      row.append(element('strong', '', item.id), comparison({ ...check,
        expected: pythonValue(item.expected), actual: pythonValue(item.actual) }));
    }
    return row;
  }
}
