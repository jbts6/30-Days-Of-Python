/** 档案室让玩家先看原始记录，再对照程序提取的结果。 */
import { $, element } from '../dom.js';
import { ScenarioLab } from './scenario-lab.js';

class ArchiveScene {
  constructor() {
    this.root = element('section', 'scenario-preview archive-preview');
    this.root.id = 'archive-preview';
    this.root.setAttribute('aria-label', '档案原件与提取结果');
    this.title = element('strong');
    this.original = element('pre', 'archive-original');
    this.output = element('p');
    this.output.setAttribute('role', 'status');
    this.root.append(this.title, this.original, this.output);
    $('map-stage').after(this.root);
  }
  deactivate() { this.root.hidden = true; }
  render(lesson, scenario, check, completed, ruleSatisfied) {
    this.root.hidden = false;
    this.title.textContent = '档案原件 · ' + scenario.label;
    this.original.textContent = scenario.preview || scenario.inputs.raw_record || scenario.inputs.first_seen + ' → ' + scenario.inputs.last_seen;
    this.output.textContent = check ? '程序提取：' + (check.actual || '没有输出') : '等待运行 · 原件是输入，程序负责提取和处理。';
    this.root.classList.toggle('successful', !!check?.passed && ruleSatisfied);
    for (const id of ['logbook', 'station_record', 'date_trail', 'record_repair']) {
      document.querySelector('[data-archive-light="' + id + '"]')?.classList.toggle('lit', completed.includes(id) || (id === lesson.id && !!check?.passed && ruleSatisfied));
    }
  }
}

export default class ArchiveLab extends ScenarioLab {
  constructor(action) { super(action, 'archive', new ArchiveScene()); }
}
