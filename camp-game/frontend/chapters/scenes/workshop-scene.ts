import type { Check, Lesson, Scenario } from '../../shared/contracts.js';
/** 工坊把函数输入、工具与输出连接起来。 */
import { $, element } from '../../dom.js';

export class WorkshopScene {
  root!: HTMLElement;
  input!: HTMLSpanElement;
  tool!: HTMLElement;
  output!: HTMLSpanElement;
  constructor() {
    this.root = element('section', 'scenario-preview workshop-preview');
    this.root.id = 'workshop-preview';
    this.root.setAttribute('aria-label', '工坊工具连接');
    this.input = element('span', '');
    this.tool = element('strong', '');
    this.output = element('span', '');
    this.output.setAttribute('role', 'status');
    this.root.append(this.input, element('span', 'pipeline-arrow', '→'), this.tool, element('span', 'pipeline-arrow', '→'), this.output);
    $('map-stage').after(this.root);
  }
  deactivate() { this.root.hidden = true; }
  render(lesson: Lesson, scenario: Scenario, check: Check | undefined, completed: string[], ruleSatisfied: boolean) {
    this.root.hidden = false;
    this.input.textContent = scenario.label;
    this.tool.textContent = { routine: '检查函数', calibration: '带参数的工具', parts_cost: '交回零件数', measuring: '标准库工具' }[lesson.id] ?? '';
    this.output.textContent = check ? (check.actual || '没有输出') : '等待真实输出';
    this.root.classList.toggle('successful', !!check?.passed && ruleSatisfied);
    for (const id of ['routine', 'calibration', 'parts_cost', 'measuring']) {
      const item = document.querySelector('[data-workshop-tool="' + id + '"]');
      item?.classList.toggle('lit', completed.includes(id) || (id === lesson.id && !!check?.passed && ruleSatisfied));
    }
  }
}
