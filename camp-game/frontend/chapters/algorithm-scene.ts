import type { Check, Lesson, Scenario } from '../shared/contracts.js';
/** 按实际打印结果逐步回看；不计算或播放正确算法。 */
import { $, element, button } from '../dom.js';

import { svgNode } from '../shared/svg.js';

/** 所有高度都来自当前选中的真实整数列表。 */
export function integerState(line: unknown): number[] | null {
  if (typeof line !== 'string' || line.length > 4000 || !/^\s*\[\s*(?:-?\d+\s*(?:,\s*-?\d+\s*)*)?\]\s*$/.test(line)) return null;
  try {
    const values: unknown = JSON.parse(line);
    return Array.isArray(values) && values.length <= 32 && values.every(Number.isSafeInteger) ? values : null;
  } catch { return null; }
}

export class AlgorithmScene {
  id!: string;
  root!: HTMLElement;
  heading!: HTMLElement;
  board!: HTMLDivElement;
  previous!: HTMLButtonElement;
  next!: HTMLButtonElement;
  position!: HTMLSpanElement;
  controls!: HTMLDivElement;
  status!: HTMLParagraphElement;
  step!: number;
  key!: string | null;
  lesson!: Lesson;
  scenario!: Scenario;
  lines!: string[];
  constructor(id: string) {
    this.id = id;
    this.root = element('section', 'trace-preview');
    this.root.id = id + '-preview';
    this.root.setAttribute('aria-label', '真实执行的逐步记录');
    this.heading = element('strong');
    this.board = element('div', 'trace-board');
    this.board.setAttribute('aria-live', 'polite');
    this.previous = button('上一条', 'trace-step', () => this.move(-1));
    this.next = button('下一条', 'trace-step', () => this.move(1));
    this.position = element('span', 'caption');
    this.controls = element('div', 'trace-controls');
    this.controls.append(this.previous, this.position, this.next);
    this.status = element('p', 'caption');
    this.status.setAttribute('role', 'status');
    this.root.append(this.heading, this.board, this.controls, this.status);
    $('map-stage').after(this.root);
    if (!document.querySelector('link[href="/styles/algorithms.css"]')) {
      const style = element('link'); style.rel = 'stylesheet'; style.href = '/styles/algorithms.css';
      document.head.append(style);
    }
  }
  deactivate() { this.root.hidden = true; }
  render(lesson: Lesson, scenario: Scenario, check: Check | undefined, completed: string[], ruleSatisfied: boolean) {
    this.root.hidden = false;
    this.heading.textContent = lesson.name + ' · ' + scenario.label;
    const key = lesson.id + JSON.stringify(scenario.inputs) + check?.actual;
    if (this.key !== key) { this.step = 0; this.key = key; }
    this.lesson = lesson; this.scenario = scenario;
    this.lines = check?.actual ? check.actual.split('\n') : [];
    this.controls.hidden = lesson.trace_view === 'plain' || this.lines.length < 2;
    this.status.textContent = !check ? '先运行，再查看实际记录。这里不会预播正确过程。'
      : check.passed && ruleSatisfied ? '这组记录符合约定；全部公开条件通过后才能试用。' : '保留这次真实输出，对照右侧公开检查继续调整。';
    this.draw();
    document.querySelectorAll<HTMLElement>('[data-trace-light]').forEach(node => node.classList.toggle('lit', completed.includes(node.dataset.traceLight ?? '')));
  }
  move(delta: number) {
    this.step = Math.max(0, Math.min(this.lines.length - 1, this.step + delta));
    this.draw();
  }
  draw() {
    this.board.replaceChildren();
    this.previous.disabled = this.step === 0;
    this.next.disabled = this.step >= this.lines.length - 1;
    this.position.textContent = this.lines.length ? '实际记录 ' + (this.step + 1) + ' / ' + this.lines.length : '尚无输出';
    if (!this.lines.length) { this.board.append(element('p', 'caption', '等待本次真实执行结果')); return; }
    if (this.lesson.trace_view === 'plain') {
      this.board.append(element('pre', 'trace-text', this.lines.join('\n'))); return;
    }
    const line = this.lines[this.step];
    this.board.append(element('pre', 'trace-text', line));
    const values = integerState(line);
    if (values) this.drawValues(values, null);
    else if (this.lesson.trace_view === 'window') {
      const parts = line.trim().split(/\s+/).map(Number);
      if (parts.length === 3 && parts.every(Number.isSafeInteger)) {
        this.board.append(element('p', 'caption', '条目是现场输入；高亮范围和中点来自本条实际输出。'));
        const items = this.scenario.inputs.items;
        if (Array.isArray(items) && items.every((n): n is number => typeof n === 'number')) this.drawValues(items, parts);
      }
    }
  }
  drawValues(values: number[], window: number[] | null) {
    const svg = svgNode('svg', { viewBox: '0 0 600 170', role: 'img', 'aria-label': '当前条目：' + JSON.stringify(values) });
    if (!values.length) { svg.append(svgNode('text', { x: 25, y: 90, class: 'trace-value' }, '空列表')); }
    const unit = 550 / Math.max(values.length, 1), scale = 65 / Math.max(1, ...values.map(Math.abs));
    values.forEach((value, index) => {
      const x = 25 + unit * index, height = Math.max(2, Math.abs(value) * scale);
      const active = !window || index >= window[0] && index <= window[2];
      svg.append(svgNode('rect', { x, y: value >= 0 ? 90 - height : 90, width: Math.max(8, unit - 10), height, class: 'trace-bar' + (active ? ' active' : '') + (window && index === window[1] ? ' midpoint' : '') }));
      svg.append(svgNode('text', { x: x + (unit - 10) / 2, y: 18, 'text-anchor': 'middle', class: 'trace-value' }, value));
      svg.append(svgNode('text', { x: x + (unit - 10) / 2, y: 165, 'text-anchor': 'middle', class: 'trace-index' }, index));
    });
    this.board.append(svg);
  }
}
