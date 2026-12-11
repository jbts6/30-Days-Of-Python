import type { Check, Lesson, Scenario } from '../../shared/contracts.js';
/** 通讯站显示离线请求方向及真实收到的响应。 */
import { $, element } from '../../dom.js';

export class SignalScene {
  root!: HTMLElement;
  route!: HTMLParagraphElement;
  response!: HTMLParagraphElement;
  constructor() {
    this.root = element('section', 'scenario-preview signal-preview');
    this.root.id = 'signal-preview';
    this.root.append(element('strong', '', '离线网络课例 · 不访问外网'));
    this.route = element('p');
    this.response = element('p');
    this.response.setAttribute('role', 'status');
    this.root.append(this.route, this.response);
    $('map-stage').after(this.root);
  }
  deactivate() { this.root.hidden = true; }
  render(lesson: Lesson, scenario: Scenario, check: Check | undefined, completed: string[], ruleSatisfied: boolean) {
    this.root.hidden = false;
    const nodes = scenario.inputs.node_urls;
    const urls = (Array.isArray(nodes) ? nodes : [scenario.inputs.node_url]).filter((url): url is string => typeof url === 'string');
    this.route.textContent = '请求顺序：' + urls.map(url => url.split('//')[1]).join(' → ');
    this.response.textContent = check ? '实际收到：' + (check.actual || '没有输出') : '等待运行 · 状态码和内容由预装课例适配器提供。';
    this.root.classList.toggle('successful', !!check?.passed && ruleSatisfied);
    for (const node of document.querySelectorAll<SVGElement>('[data-signal-node]')) {
      node.classList.toggle('selected', urls.some(url => url.includes('//' + node.dataset.signalNode + '.camp')));
    }
    $('map-stage').classList.toggle('signal-received', !!check?.passed && ruleSatisfied);
    $('map-stage').classList.toggle('signal-restored', completed.includes('relay_messages'));
  }
}
