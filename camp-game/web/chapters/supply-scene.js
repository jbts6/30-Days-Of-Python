/** 物资试配与真实输出分开呈现，旧运行不能继续驱动场景。 */
import { $, element } from '../dom.js';

export class SupplyScene {
  constructor() {
    this.root = element('section', 'supply-preview');
    this.root.id = 'supply-preview';
    this.root.setAttribute('aria-label', '补给站现场');
    this.title = element('strong', '');
    this.output = element('p', 'supply-scene-output');
    this.output.setAttribute('role', 'status');
    this.root.append(this.title, this.output);
    $('map-stage').after(this.root);
  }
  deactivate() { this.root.hidden = true; }
  render(id, state, check, completed, ruleSatisfied) {
    this.root.hidden = false;
    const titles = {
      parcel_label: '便条原文 ' + JSON.stringify(state.visitor_name),
      stockroom: '你选中了「' + state.requested_item + '」那格货架',
      packing: '试配包裹 · ' + state.requested_item + ' × ' + state.quantity + ' 份',
      handover: '待交接 · ' + Object.entries(state.manifest).map(([name, count]) => name + ' × ' + count).join('、'),
    };
    this.title.textContent = titles[id];
    this.output.textContent = check
      ? '程序实际输出：' + (check.actual.replaceAll('\n', ' / ').slice(0, 180) || '没有输出') + (check.passed ? ' · 本组输出符合' : ' · 还需核对')
      : '等待运行 · 修改代码或试配条件后，请重新核对。';
    this.output.classList.toggle('success', !!check?.passed);
    this.output.classList.toggle('error', !!check && !check.passed);
    this.paint(id, state, check, completed, ruleSatisfied);
  }
  paint(id, state, check, completed, ruleSatisfied) {
    for (const shelf of document.querySelectorAll('[data-supply-good]')) {
      shelf.classList.toggle('selected', ['stockroom', 'packing'].includes(id) && shelf.dataset.supplyGood === state.requested_item);
    }
    const label = $('supply-label-text');
    if (label) label.textContent = id === 'parcel_label' && check ? check.actual.slice(0, 24) : completed.includes('parcel_label') ? '名字已写好' : '待整理';
    const counter = $('supply-counter-text');
    if (counter) counter.textContent = ['stockroom', 'packing'].includes(id) && check && /^\d{1,2}$/.test(check.actual)
      ? (id === 'packing' ? '余量 ' : '库存 ') + check.actual : '核对库存';
    $('map-stage').classList.toggle('supply-trial-packed', id === 'packing' && !!check?.passed && ruleSatisfied);
  }
}
