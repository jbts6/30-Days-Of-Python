import type { Check, RunResult, ScenarioLesson } from '../shared/contracts.js';
import { $, button, element, icon, lessonDetails } from '../dom.js';
import { FocusView } from '../focus/view.js';
import { showInputs } from '../focus/inspection.js';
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

/** 分类所的独立物件、现场输入与结果。 */
export class ClassificationView extends FocusView {
  private readonly scene = new ClassificationScene();

  constructor(private readonly actions: ViewActions) {
    super(actions.edit, 'data-classification');
    this.station.prepend(this.scene.root);
  }

  override close() {
    this.scene.clear();
    super.close();
  }

  /** 仅在工位、阶段或输入组改变时重建近景，打字时保持焦点。 */
  show(phase: Phase, lesson: ScenarioLesson, spec: Workstation, index: number, check: Check | undefined, next?: ScenarioLesson) {
    const scene = lesson.scenarios[index];
    const placed = phase === 'code' && this.root.dataset.phase === 'prepare' && this.root.dataset.lesson === lesson.id;
    this.root.dataset.phase = phase;
    this.root.dataset.lesson = lesson.id;
    this.showLocation(lesson, scene.label);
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
    this.goal.replaceChildren(lessonDetails(spec.goal));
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
  feedback(checks: Check[], show: boolean, canReview: boolean, result?: RunResult | null) {
    this.returnToReview.hidden = !canReview;
    this.inspection.update(checks, show, result);
  }
}
