import { $, button, element, icon, requiredNode } from '../dom.js';
import type { Lesson, RunResult, SaveSnapshot } from '../shared/contracts.js';
import { currentExperiment } from '../shared/experiment.js';
import { maps } from '../chapters/maps.js';
import { FocusView } from './view.js';
import { closeup } from './closeup.js';

type Context = { lesson: Lesson; save: SaveSnapshot; result?: RunResult; dirty: boolean };
type Phase = 'prepare' | 'code' | 'review' | 'complete';

function codeReference(title: string, source: string, open: boolean) {
  const details = element('details');
  details.open = open;
  details.append(element('summary', '', title), element('pre', '', source));
  return details;
}

/** 将原任务的现场控件和输出挂到工位，选择条件、试用与进度仍由对应章节管理。 */
export class FocusWorkspace extends FocusView {
  private readonly photo = element('div', 'cf-photo station-photo');
  private readonly field = element('div', 'station-field');
  private readonly validator = element('div', 'station-validator');
  private readonly preview = element('div', 'station-preview');
  private readonly detail = element('details', 'station-conditions');
  private readonly readout = element('pre', 'station-readout');
  private readonly receipt = element('span', 'cf-confirm');
  private context?: Context;
  private editing = false;
  private verified = false;

  constructor() {
    super(editing => { this.editing = editing; this.paint(); }, 'data-station');
    this.root.classList.add('camp-focus');
    this.station.prepend(this.photo);
    this.station.insertBefore(this.preview, this.inspection.panel);
    this.detail.append(element('summary', '', '查看运行前的检查条件'));
    this.inputs.append(this.field);
    this.report.prepend(this.readout);
    this.controls.append(button('回到代码', 'text-button', () => { this.editing = true; this.paint(); }));
    this.receipt.setAttribute('role', 'status');
    $('learning-play').addEventListener('camp:edit', () => { this.editing = true; this.paint(); });
    $('game').addEventListener('camp:task-open', () => this.paint());
    $('game').addEventListener('camp:task-close', () => this.close());
  }

  /** 在另一章接管同一个编辑器前恢复原位。 */
  select(id: string, save: SaveSnapshot) {
    if (this.context?.lesson.id === id && this.context.save.generation === save.generation) return;
    this.close();
    this.context = undefined;
  }

  /** 服务更新和草稿修改都从此处刷新，避免输入时重建编辑器。 */
  render(lesson: Lesson, save: SaveSnapshot, result: RunResult | undefined, dirty: boolean) {
    if (lesson.chapter === 'classification') return;
    this.context = { lesson, save, result, dirty };
    this.paint();
  }

  override close() {
    if (!this.root.isConnected) return;
    super.close();
    this.validator.remove();
    this.editing = this.verified = this.detail.open = false;
    this.photo.replaceChildren();
    delete this.root.dataset.phase;
  }

  private mount(lesson: Lesson) {
    this.open();
    this.root.dataset.lesson = lesson.id;
    const map = maps[lesson.chapter];
    this.location.textContent = map.place + '　/　' + lesson.name;
    const landscape = closeup(map, lesson.id);
    this.photo.append(landscape, this.receipt);
    if (lesson.chapter === 'greenhouse' || lesson.chapter === 'waterway' || lesson.id === 'forest_battle') {
      this.borrow($('map-effects'), landscape);
    }
    this.borrow($('installed-parts'), this.photo);
    this.borrow($('preparation'), this.desk);
    this.borrow($('code-goal'), this.code);
    this.code.prepend($('code-goal'));
    this.borrow($('learning-play'), this.field);
    this.borrow($('project-controls'), this.field);
    this.borrow(requiredNode(document, '.experiment-setup'), this.field);
    if (lesson.validator) {
      this.validator.replaceChildren(
        codeReference('系统验证 · test()（只读）', lesson.validator, true),
        codeReference('对照方法框架', lesson.seed, false),
      );
      this.field.prepend(this.validator);
    }
    if (lesson.id === 'packing' || lesson.id === 'handover') {
      this.borrow(requiredNode(this.field, '.pack-interaction'), this.photo);
    }
    this.borrow($('code-story'), this.field);
    this.borrow($('experiment-results'), this.detail);
    this.field.append(this.detail);
    if (lesson.project || lesson.chapter === 'greenhouse') this.borrow($('run-scene'), this.preview);
    this.borrow($('project-results'), this.preview);
    for (const node of document.querySelectorAll<HTMLElement>('#world > :is(.trace-preview, .scenario-preview, .waterway-replay, .battle-replay, .supply-preview)')) {
      this.borrow(node, this.preview);
    }
    this.borrow($('completion'), this.report);
    this.report.prepend($('completion'));
    this.controls.prepend($('activation'));
    this.inspection.scenarios = lesson.scenarios ?? [];
    this.root.toggleAttribute('data-project', !!lesson.project);
    this.root.toggleAttribute('data-materials', !!lesson.materials.length);
  }

  private paint() {
    if (!this.context || !$('game').classList.contains('has-panel')) return;
    const { lesson, save, result, dirty } = this.context;
    if (!this.root.isConnected) this.mount(lesson);
    const { proof, checks } = currentExperiment(save, lesson.id, lesson.chapter, result, dirty);
    const done = save.completed.includes(lesson.id);
    const ready = !!proof && proof.state_revision === save.chapters[lesson.chapter].revision &&
      proof.checks.every(check => check.passed) && !result?.stale && result?.status !== 'running';
    if (ready && !this.verified) this.editing = false;
    this.verified = ready;
    const phase = !$('preparation').hidden ? 'prepare' : this.editing ? 'code'
      : done ? 'complete' : ready ? 'review' : 'code';
    const ran = !!result && !dirty && !result.stale && result.status !== 'running';
    if (this.root.dataset.phase !== phase) this.transition(lesson, phase);
    this.showExpected(save.expectedOutput, lesson.validator ? '预期回合' : undefined);
    this.returnToReview.hidden = !done && !ready;
    this.returnToReview.textContent = done ? '查看完成记录' : '回到试用';
    this.detail.hidden = $('experiment-results').hidden || !!checks.length;
    this.inspection.update(checks, phase !== 'prepare' && (ran || ready), phase === 'code' && !lesson.project ? result : null);
    this.preview.hidden = phase === 'prepare' || !(ran || ready);
    if (this.photo.contains($('map-effects'))) {
      for (const effect of ['is-watering', 'is-shaded', 'has-sprout', 'waterway-restored']) {
        this.photo.classList.toggle(effect, $('map-stage').classList.contains(effect));
      }
    }
    this.readout.hidden = !(ready || ran);
    if (!this.readout.hidden) {
      const output = $('run-output').textContent ?? '';
      const images = $('project-artifacts').querySelectorAll('summary');
      const onlyCaseLabels = !output.replace(/^\[case-\d+\]\s*$/gm, '').trim();
      this.readout.textContent = images.length && onlyCaseLabels
        ? Array.from(images, node => node.textContent).join('\n') : output;
    }
    if (phase === 'prepare') {
      this.photo.querySelector('.fit-board:not(.fit-complete)')?.remove();
      const board = $('preparation').querySelector('.fit-board');
      if (board) this.photo.append(board);
    }
  }

  private transition(lesson: Lesson, phase: Phase) {
    this.root.dataset.phase = phase;
    this.inspection.reset();
    const coding = phase === 'code';
    const complete = phase === 'complete';
    this.inputs.hidden = this.code.hidden = !coding;
    this.report.hidden = coding || phase === 'prepare';
    this.status.hidden = true;
    this.goal.hidden = coding || phase === 'prepare' || complete;
    if (lesson.learning_play) {
      if (coding) this.field.prepend($('learning-play'));
      else this.controls.before($('learning-play'));
    }
    this.goal.textContent = '核对这次运行的结果，确认后再试用' + lesson.name + '。';
    this.title.textContent = complete ? lesson.name + '已启用' : phase === 'review' ? '检查通过了' : lesson.title;
    this.photo.querySelector('.fit-board:not(.fit-complete)')?.remove();
    const confirmed = complete || phase !== 'prepare' && !!lesson.materials.length;
    this.receipt.hidden = !confirmed;
    this.receipt.replaceChildren(icon('check'), complete ? lesson.name + '已启用' : '已装好');
    (coding ? this.feedbackRow : this.report).append(this.inspection.trigger);
    this.root.scrollTop = this.station.scrollTop = this.desk.scrollTop = 0;
    this.inputs.scrollTop = this.preview.scrollTop = 0;
    (coding ? $('code-input') : this.title).focus({ preventScroll: true });
  }
}
