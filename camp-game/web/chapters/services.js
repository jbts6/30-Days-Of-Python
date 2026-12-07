/** 以真实WSGI响应展示指南，绝不把代码当HTML执行。 */
import { $, element } from '../dom.js';
import { ScenarioLab } from './scenario-lab.js';

class ServicesScene {
  constructor() {
    this.root = element('section', 'scenario-preview services-preview');
    this.root.id = 'services-preview';
    this.heading = element('strong');
    this.route = element('p');
    this.payload = element('pre');
    this.payload.setAttribute('role', 'status');
    this.note = element('p', 'caption', '进程内服务试验 · 没有开放网络端口');
    this.root.append(this.heading, this.route, this.payload, this.note);
    $('map-stage').after(this.root);
  }
  deactivate() { this.root.hidden = true; }
  render(lesson, scenario, check, completed, ruleSatisfied) {
    this.root.hidden = false;
    this.heading.textContent = lesson.id === 'camp_guide' ? '旅人指南 · ' + scenario.inputs.theme : lesson.name + ' · 真实返回';
    this.route.textContent = '访问入口：' + (scenario.inputs.request_paths?.join(' → ') || scenario.inputs.request_path || '/');
    this.payload.textContent = check ? check.actual || '没有输出' : '等待运行后显示响应';
    this.root.classList.toggle('successful', !!check?.passed && ruleSatisfied);
    const finished = completed.includes('camp_guide');
    $('map-stage').classList.toggle('services-complete', finished);
    for (const item of document.querySelectorAll('[data-service-lamp]')) {
      item.classList.toggle('lit', completed.includes(item.dataset.serviceLamp));
    }
    if (finished) this.heading.textContent = '第一段旅程完成 · 营地指南已经就绪';
  }
}

export default class ServicesLab extends ScenarioLab {
  constructor(action) { super(action, 'services', new ServicesScene()); }
}
