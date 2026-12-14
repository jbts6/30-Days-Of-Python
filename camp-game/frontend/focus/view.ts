import { $, button, element, requiredNode } from '../dom.js';
import { lessonNumber } from '../chapters/registry.js';
import type { Lesson } from '../shared/contracts.js';
import { Inspection } from './inspection.js';

/** 地图上的工位共用准备、编程和结果版式。原控件只在工位打开时移动。 */
export class FocusView {
  readonly root = element('section', 'classification-focus');
  protected readonly desk = element('div', 'cf-desk');
  private readonly location = element('strong');
  protected readonly title = element('h2');
  protected readonly goal = element('div', 'cf-goal');
  protected readonly station = element('div', 'cf-station');
  protected readonly inputs = element('div', 'cf-inputs');
  private readonly expected = element('section', 'cf-expected');
  private readonly expectedLabel = element('strong');
  private readonly expectedText = element('pre');
  protected readonly status = element('p', 'cf-status');
  protected readonly code = element('div', 'cf-code');
  protected readonly report = element('div', 'cf-report');
  protected readonly results = element('div', 'cf-results');
  protected readonly inspection = new Inspection();
  protected readonly feedbackRow = element('div', 'cf-feedback');
  protected readonly controls = element('div', 'cf-controls');
  protected readonly returnToReview = button('回到试用', 'button secondary', () => this.edit(false));
  protected readonly borrowed = new Map<HTMLElement, Comment>();

  constructor(private readonly edit: (editing: boolean) => void, private readonly attribute: string) {
    this.root.setAttribute('aria-labelledby', 'classification-title');
    this.title.id = 'classification-title';
    this.title.tabIndex = -1;
    this.status.setAttribute('role', 'status');
    this.expectedText.setAttribute('aria-live', 'polite');
    this.expected.append(this.expectedLabel, this.expectedText);
    this.station.append(this.inputs, this.inspection.panel);
    this.report.append(this.results, this.controls);
    const desk = this.desk;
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

  protected showLocation(lesson: Lesson, context: string) {
    this.location.replaceChildren(
      element('span', 'cf-lesson-number', lessonNumber(lesson)),
      ' ' + lesson.name + '　/　' + context,
    );
  }

  /** 仅在目标变化时替换文本，避免自动保存打断选中和复制。 */
  showExpected(output: string | undefined, label = '预期输出') {
    this.expected.hidden = this.code.hidden || output === undefined;
    if (this.expectedLabel.textContent !== label) this.expectedLabel.textContent = label;
    const text = output === '' ? '（无需输出）' : output ?? '';
    if (this.expectedText.textContent !== text) this.expectedText.textContent = text;
  }

  protected borrow(node: HTMLElement, destination: HTMLElement) {
    const marker = document.createComment('工位控件');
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
    requiredNode(editor, '.code-editor').before(this.expected);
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
    $('game').setAttribute(this.attribute, '');
  }

  /** 保留编辑器实例和草稿，恢复通用工作区的节点顺序。 */
  close() {
    this.inspection.reset();
    this.expected.remove();
    $('activation').hidden = false;
    for (const [node, marker] of this.borrowed) marker.replaceWith(node);
    this.borrowed.clear();
    for (const note of this.code.querySelectorAll('.extension-reading')) $('hints').after(note);
    this.root.remove();
    $('game').removeAttribute(this.attribute);
  }

}
