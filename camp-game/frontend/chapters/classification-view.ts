import type { Check, Scenario, ScenarioLesson } from '../shared/contracts.js';
import { $, button, element, icon, requiredNode } from '../dom.js';
import { pythonValue } from './scenario-lab.js';
import { supplyFor } from './classification-view-data.js';
import type { Workstation } from './classification-view-data.js';
import { ClassificationScene } from './classification-scene.js';

export type Phase = 'prepare' | 'code' | 'review' | 'complete';

interface ViewActions {
  inspect(): Promise<boolean | undefined>;
  change(index: number): void;
  edit(editing: boolean): void;
  next(id: string): void;
}

function showInputs(inputs: Scenario['inputs']) {
  return Object.entries(inputs).map(([key, value]) => key + ' = ' + pythonValue(value)).join('\n');
}

/** 工位打开期间借用原编辑器和运行控件，离开时逐一放回原位置。 */
export class ClassificationView {
  readonly root = element('section', 'classification-focus');
  private readonly scene = new ClassificationScene();
  private readonly location = element('strong');
  private readonly title = element('h2');
  private readonly goal = element('p', 'cf-goal');
  private readonly station = element('div', 'cf-station');
  private readonly inputs = element('div', 'cf-inputs');
  private readonly status = element('p', 'cf-status');
  private readonly code = element('div', 'cf-code');
  private readonly report = element('div', 'cf-report');
  private readonly results = element('div', 'cf-results');
  private readonly inspection = new Inspection();
  private readonly feedbackRow = element('div', 'cf-feedback');
  private readonly controls = element('div', 'cf-controls');
  private readonly returnToReview = button('回到试用', 'button secondary', () => this.actions.edit(false));
  private readonly borrowed = new Map<HTMLElement, Comment>();

  constructor(private readonly actions: ViewActions) {
    this.root.setAttribute('aria-labelledby', 'classification-title');
    this.title.id = 'classification-title';
    this.title.tabIndex = -1;
    this.status.setAttribute('role', 'status');
    this.station.append(this.scene.root, this.inputs, this.inspection.panel);
    this.report.append(this.results, this.controls);
    const desk = element('div', 'cf-desk');
    desk.append(this.title, this.goal, this.status, this.code, this.report);
    const bar = element('header', 'cf-bar');
    bar.append(this.location, button('返回地图', 'text-button', () => $('close-panel').click()));
    const stage = element('div', 'cf-stage');
    stage.append(this.station, desk);
    this.root.append(bar, stage);
    this.root.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      if (event.defaultPrevented) return;
      if (!this.inspection.panel.hidden) this.inspection.toggle(false);
      else $('close-panel').click();
    });
  }

  private borrow(node: HTMLElement, destination: HTMLElement) {
    const marker = document.createComment('分类所工位');
    this.borrowed.set(node, marker);
    node.replaceWith(marker);
    destination.append(node);
  }

  /** 仅在玩家进入工位后接管界面。 */
  open() {
    if (this.root.isConnected) return;
    const editor = requiredNode($('programming'), '.editor-workspace');
    this.borrow($('executor-warning'), this.code);
    this.borrow(editor, this.code);
    this.borrow($('hint-button'), requiredNode(editor, '.editor-actions'));
    this.borrow($('reference-button'), requiredNode(editor, '.editor-actions'));
    this.borrow($('run-message'), this.feedbackRow);
    this.code.append(this.feedbackRow, this.returnToReview);
    this.borrow($('hints'), this.code);
    this.borrow($('lesson-syntax'), this.code);
    for (const note of document.querySelectorAll<HTMLElement>('.learning-guide .extension-reading')) {
      this.code.append(note);
    }
    this.borrow($('run-output'), this.inspection.output);
    this.borrow($('activation'), this.controls);
    $('game').append(this.root);
    $('game').setAttribute('data-classification', '');
  }

  /** 保留编辑器实例和草稿，恢复通用工作区的节点顺序。 */
  close() {
    this.inspection.reset();
    this.scene.clear();
    $('activation').hidden = false;
    for (const [node, marker] of this.borrowed) marker.replaceWith(node);
    this.borrowed.clear();
    for (const note of this.code.querySelectorAll('.extension-reading')) $('hints').after(note);
    this.root.remove();
    $('game').removeAttribute('data-classification');
  }

  /** 仅在工位、阶段或输入组改变时重建近景，打字时保持焦点。 */
  show(phase: Phase, lesson: ScenarioLesson, spec: Workstation, index: number, check: Check | undefined, next?: ScenarioLesson) {
    const scene = lesson.scenarios[index];
    const placed = phase === 'code' && this.root.dataset.phase === 'prepare' && this.root.dataset.lesson === lesson.id;
    this.root.dataset.phase = phase;
    this.root.dataset.lesson = lesson.id;
    this.location.textContent = lesson.name + '　/　' + scene.label;
    this.status.hidden = phase !== 'prepare';
    this.inputs.hidden = this.code.hidden = phase !== 'code';
    this.report.hidden = phase === 'code' || phase === 'prepare';
    this.inspection.reset();
    const destination = phase === 'code' ? this.feedbackRow : this.report;
    destination.append(this.inspection.trigger);
    this.inspection.scenarios = lesson.scenarios;
    if (phase === 'prepare') {
      const item = supplyFor(lesson.id, scene.inputs);
      this.title.textContent = '把' + item.name + '放到' + spec.bench;
      this.goal.textContent = lesson.description;
      this.status.classList.remove('cf-error');
      this.status.textContent = '拖到框内，看到「松手放入」就松手。也可以先点物件，再点目标。';
      this.scene.prepare(spec, lesson.id, scene, this.status, this.actions.inspect);
    } else {
      this.scene.show(spec, lesson.id, scene, phase === 'code' ? undefined : check, phase === 'complete');
      if (placed) {
        const confirmation = element('span', 'cf-confirm', '已放入' + spec.bench);
        confirmation.setAttribute('role', 'status');
        confirmation.prepend(icon('check'));
        this.scene.root.append(confirmation);
      }
      if (phase === 'code') this.program(lesson, spec, index);
      else this.finish(phase, lesson, spec, check, next);
    }
    this.root.scrollTop = 0;
    const target = phase === 'code' ? $('code-input') : this.title;
    target.focus({ preventScroll: true });
  }

  private program(lesson: ScenarioLesson, spec: Workstation, index: number) {
    this.title.textContent = spec.question;
    this.goal.textContent = spec.goal;
    const select = element('select');
    const label = element('label', '', '现场输入');
    select.setAttribute('aria-label', '切换现场条件');
    select.append(...lesson.scenarios.map((s, i) => new Option(s.label, String(i))));
    select.selectedIndex = index;
    select.addEventListener('change', () => this.actions.change(select.selectedIndex));
    label.append(select);
    this.inputs.replaceChildren(label, element('pre', '', showInputs(lesson.scenarios[index].inputs)),
      element('p', '', '变量已提供。每次运行都会核对全部 ' + lesson.scenarios.length + ' 组输入。'));
  }

  private finish(phase: Phase, lesson: ScenarioLesson, spec: Workstation, check?: Check, next?: ScenarioLesson) {
    const complete = phase === 'complete';
    this.title.textContent = complete ? lesson.name + '已启用' : '全部条件都通过了';
    this.goal.textContent = complete ? lesson.done : '看看这组输入的结果，确认后启用' + lesson.name + '。';
    this.results.replaceChildren();
    if (check) {
      const lines = check.actual.split('\n');
      spec.outputs.forEach((label, index) => {
        const row = element('div');
        row.append(element('span', '', label), element('code', '', lines[index]));
        this.results.append(row);
      });
    }
    $('activation').hidden = complete;
    this.controls.replaceChildren($('activation'));
    if (complete) {
      this.controls.append(next ? button('前往' + next.name, 'button', () => this.actions.next(next.id))
        : button('回到分类所', 'button', () => $('close-panel').click()));
    }
    this.controls.append(button('回到代码', 'text-button', () => this.actions.edit(true)));
  }

  /** 运行结束后才提供原始输出与各组检查。 */
  feedback(checks: Check[], show: boolean, canReview: boolean) {
    this.returnToReview.hidden = !canReview;
    this.inspection.update(checks, show);
  }
}

function scenarioName(scenarios: Scenario[], check: Check, index: number) {
  const match = scenarios.find(scene => Object.keys(scene.inputs).every(key =>
    JSON.stringify(scene.inputs[key]) === JSON.stringify(check.inputs[key])));
  return match?.label ?? '第 ' + (index + 1) + ' 组';
}

/** 两侧按预期输出的行数对齐，额外输出合在末行，避免为大量打印逐行创建节点。 */
function comparison(check: Check) {
  const grid = element('div', 'cf-compare');
  const lines = check.expected.split('\n').length;
  grid.style.gridTemplateRows = 'repeat(' + (lines + 1) + ', auto)';
  for (const [title, text] of [['预期输出', check.expected], ['实际输出', check.actual]]) {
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
class Inspection {
  readonly panel = element('section', 'cf-inspection');
  readonly trigger = button('查看输出和逐组检查', 'text-button cf-detail', () => this.toggle(!!this.panel.hidden));
  readonly output = element('details', 'cf-output');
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
    heading.append(element('h3', '', '运行检查'), this.count, this.back);
    this.output.append(element('summary', '', '本次运行的原始输出'));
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

  /** 章节、输入组或代码变化时清除旧检查。 */
  reset() {
    this.toggle(false, false);
    this.previous = undefined;
    this.output.open = false;
    this.checks.replaceChildren();
  }

  /** 直接使用检查记录的输入和输出，默认定位第一组未通过的条件。 */
  update(checks: Check[], show: boolean) {
    this.trigger.hidden = !show;
    if (!show) {
      if (this.previous) this.reset();
      return;
    }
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
    const inputs = element('pre', 'cf-check-inputs', showInputs(check.inputs));
    row.append(summary, inputs, comparison(check));
    return row;
  }
}
