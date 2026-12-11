import type { Check, Lesson, Scenario } from '../../shared/contracts.js';
/** 气象曲线来自公开输入；橙色供水线只来自程序实际输出。 */
import { $, element } from '../../dom.js';

import { svgNode } from '../../shared/svg.js';

export class WeatherScene {
  root!: HTMLElement;
  title!: HTMLElement;
  chart!: SVGSVGElement;
  original!: HTMLDetailsElement;
  source!: HTMLPreElement;
  output!: HTMLParagraphElement;
  constructor() {
    this.root = element('section', 'scenario-preview weather-preview');
    this.root.id = 'weather-preview';
    this.title = element('strong');
    this.chart = svgNode('svg', { viewBox: '0 0 560 115', role: 'img' });
    this.original = element('details', 'weather-original');
    this.original.append(element('summary', '', '查看CSV原件'));
    this.source = element('pre');
    this.original.append(this.source);
    this.output = element('p');
    this.output.setAttribute('role', 'status');
    this.root.append(this.title, this.chart, this.original, this.output);
    $('map-stage').after(this.root);
  }
  deactivate() { this.root.hidden = true; }
  render(lesson: Lesson, scenario: Scenario, check: Check | undefined, completed: string[], ruleSatisfied: boolean) {
    this.root.hidden = false;
    const input = scenario.chart || scenario.inputs.temperatures || scenario.inputs.rainfall;
    const values = Array.isArray(input) ? input.filter((n): n is number => typeof n === 'number') : [];
    const unit = lesson.id.startsWith('temperature') ? '气温 °C' : '降雨量';
    this.title.textContent = scenario.label + ' · 蓝线为输入' + unit + (lesson.id === 'water_plan' ? '，橙线为程序补水量' : '');
    const actual = check?.actual?.split('\n').map(Number);
    const supply = lesson.id === 'water_plan' && actual?.length === values.length && actual.every(Number.isFinite) ? actual : [];
    this.draw(values, supply, unit);
    this.original.hidden = !scenario.preview;
    this.source.textContent = scenario.preview || '';
    this.output.textContent = check ? '程序实际结果：' + (check.actual.replaceAll('\n', ' / ') || '没有输出') : '等待运行 · 先观察每个记录，再计算。';
    this.root.classList.toggle('successful', !!check?.passed && ruleSatisfied);
    $('map-stage').classList.toggle('weather-restored', completed.includes('water_plan'));
  }
  draw(values: number[], supply: number[], unit: string) {
    const low = Math.min(0, ...values, ...supply), high = Math.max(1, ...values, ...supply), span = high - low;
    const x = (i: number) => 45 + i * 465 / Math.max(1, values.length - 1), y = (value: number) => 84 - (value - low) / span * 66;
    this.chart.replaceChildren(svgNode('path', { d: 'M40 12V87H528', stroke: '#69877d', fill: 'none' }));
    const line = (points: number[], color: string) => {
      this.chart.append(svgNode('polyline', { points: points.map((value, i) => x(i) + ',' + y(value)).join(' '), fill: 'none', stroke: color, 'stroke-width': 3 }));
      points.forEach((value, i) => this.chart.append(svgNode('circle', { cx: x(i), cy: y(value), r: 4, fill: color })));
    };
    line(values, '#8dccd0');
    if (supply.length) line(supply, '#f1c778');
    values.forEach((value, i) => {
      this.chart.append(svgNode('text', { x: x(i), y: y(value) - 8, 'text-anchor': 'middle', fill: '#d2e1d8', 'font-size': 12 }, value));
      this.chart.append(svgNode('text', { x: x(i), y: 107, 'text-anchor': 'middle', fill: '#a4bcb3', 'font-size': 11 }, '第' + (i + 1) + '天'));
    });
    this.chart.setAttribute('aria-label', unit + '依次为' + values.join('、') + (supply.length ? '；程序补水量依次为' + supply.join('、') : ''));
  }
}
