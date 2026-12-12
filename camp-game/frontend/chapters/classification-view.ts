import type { Check, Scenario, ScenarioLesson } from '../shared/contracts.js';
import { $, button, element, requiredNode } from '../dom.js';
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
  private readonly detail = element('details', 'cf-detail');
  private readonly checks = element('div', 'cf-checks');
  private readonly controls = element('div', 'cf-controls');
  private readonly returnToReview = button('回到试用', 'button secondary', () => this.actions.edit(false));
  private readonly borrowed = new Map<HTMLElement, Comment>();

  constructor(private readonly actions: ViewActions) {
    this.root.setAttribute('aria-labelledby', 'classification-title');
    this.title.id = 'classification-title';
    this.title.tabIndex = -1;
    this.status.setAttribute('role', 'status');
    this.station.append(this.scene.root, this.inputs);
    this.detail.append(element('summary', '', '查看输出和逐组检查'), this.checks);
    this.report.append(this.results, this.controls);
    const desk = element('div', 'cf-desk');
    desk.append(this.title, this.goal, this.status, this.code, this.report, this.detail);
    const bar = element('header', 'cf-bar');
    bar.append(this.location, button('返回地图', 'text-button', () => $('close-panel').click()));
    const stage = element('div', 'cf-stage');
    stage.append(this.station, desk);
    this.root.append(bar, stage);
    this.root.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      if (event.defaultPrevented) return;
      if (this.detail.open) {
        this.detail.open = false;
        requiredNode(this.detail, 'summary').focus();
      } else $('close-panel').click();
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
    this.borrow($('run-message'), this.code);
    this.code.append(this.returnToReview);
    this.borrow($('hints'), this.code);
    this.borrow($('lesson-syntax'), this.code);
    for (const note of document.querySelectorAll<HTMLElement>('.learning-guide .extension-reading')) {
      this.code.append(note);
    }
    this.borrow($('run-output'), this.detail);
    this.detail.append(this.checks);
    this.borrow($('activation'), this.controls);
    $('game').append(this.root);
    $('game').setAttribute('data-classification', '');
  }

  /** 保留编辑器实例和草稿，恢复通用工作区的节点顺序。 */
  close() {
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
    this.root.dataset.phase = phase;
    this.root.dataset.lesson = lesson.id;
    this.location.textContent = lesson.name + '　/　' + scene.label;
    this.status.hidden = phase !== 'prepare';
    this.inputs.hidden = this.code.hidden = phase !== 'code';
    this.report.hidden = phase === 'code' || phase === 'prepare';
    this.detail.open = false;
    if (phase === 'prepare') {
      const item = supplyFor(lesson.id, scene.inputs);
      this.title.textContent = '把' + item.name + '放到' + spec.bench;
      this.goal.textContent = lesson.description;
      this.status.classList.remove('cf-error');
      this.status.textContent = '拖动物件，或先点物件再点放置位置。';
      this.scene.prepare(spec, lesson.id, scene, this.status, this.actions.inspect);
    } else {
      this.scene.show(spec, lesson.id, scene, phase === 'code' ? undefined : check, phase === 'complete');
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
    this.detail.hidden = !show;
    if (!show) this.detail.open = false;
    this.checks.replaceChildren(...checks.map(check => {
      const row = element('section');
      row.append(element('b', check.passed ? 'success' : 'error', check.passed ? '符合' : '再看看'),
        element('pre', '', showInputs(check.inputs)),
        element('pre', '', '预期　' + check.expected + '\n实际　' + (check.actual || '没有输出')));
      return row;
    }));
  }
}
