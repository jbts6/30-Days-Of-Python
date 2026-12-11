import type { Check, SupplyState } from '../shared/contracts.js';
/** 物资试配与真实输出分开呈现，旧运行不能继续驱动场景。 */
import { $, element } from '../dom.js';
import { supplyDisplay } from './supply-display.js';
import { paintSupplyShelves } from './supply-shelves.js';
import { SupplyNotice } from './supply-notice.js';
import { noteScene } from '../scene-props.js';

export class SupplyScene {
  root!: HTMLElement;
  title!: HTMLElement;
  output!: HTMLParagraphElement;
  notice!: SupplyNotice;
  constructor() {
    this.root = element('section', 'supply-preview');
    this.root.id = 'supply-preview';
    this.root.setAttribute('aria-label', '补给站现场');
    this.title = element('strong', '');
    this.output = element('p', 'supply-scene-output');
    this.output.setAttribute('role', 'status');
    this.root.append(this.title, this.output);
    $('map-stage').after(this.root);
    this.notice = new SupplyNotice();
    const inspectGood = (event: Event) => {
      if (!(event.target instanceof Element)) return;
      const item = event.target.closest('[data-supply-unit], [data-supply-count]');
      const count = item?.closest('[data-supply-good]')?.querySelector('[data-supply-count]');
      if (count) noteScene('你看了看货架：' + count.textContent + '。');
    };
    $('map-effects').addEventListener('click', inspectGood);
    $('map-effects').addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); inspectGood(event); }
    });
  }
  deactivate() { this.root.hidden = true; this.notice.deactivate(); }
  render(id: string, state: SupplyState, check: Check | undefined, completed: string[], ruleSatisfied: boolean, labelCheck: Check | undefined) {
    this.root.hidden = id === 'handover' && !check;
    const titles: Record<string, string> = {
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
    this.notice.render(state, id === 'parcel_label' ? check : labelCheck, completed);
  }
  paint(id: string, state: SupplyState, check: Check | undefined, completed: string[], ruleSatisfied: boolean) {
    const display = supplyDisplay(id, state, check, completed, ruleSatisfied);
    const selected = ['stockroom', 'packing'].includes(id) ? state.requested_item : null;
    paintSupplyShelves(display, selected);
    $('map-stage').classList.toggle('supply-trial-packed', display.packed);
    if (display.packed) this.title.textContent += ' · 货架余下 ' + display.stock[state.requested_item] + ' 份';
  }
}
