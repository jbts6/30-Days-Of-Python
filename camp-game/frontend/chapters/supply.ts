import type { ActionHandler, Catalog, Check, RunResult, SaveSnapshot, SupplyState } from '../shared/contracts.js';
/** 只加载当前补给站的试配操作，沿用共用编辑器与输出。 */
import { currentExperiment } from '../shared/experiment.js';
import { $, experimentPanels, requiredNode, button, element, setInstruction } from '../dom.js';
import { GOODS, IDS, VISITORS, sourceFor, publicConditions } from './supply-data.js';
import { SupplyScene } from './supply-scene.js';
import { SupplyPacking } from './supply-packing.js';

const interactionNotes: Record<string, [string, string[]]> = {
  handover: ['点物品或拖进纸箱可放入。箱里至少留一份。', ['拖进纸箱', '至少留一份']],
  packing: ['拖进纸箱或点一下，每次放一份。换一种用品会重新试配，不消耗库存。', ['拖进纸箱', '每次放一份']],
  stockroom: ['点一种用品，再用程序查出这一格的数量。', ['点一种用品', '查出这一格的数量']],
  parcel_label: ['换张便条试试；名字中间的空格需要保留。', ['换张便条', '中间的空格']],
};

export default class SupplyLab {
  action!: ActionHandler;
  pending!: Promise<unknown>;
  root!: HTMLDivElement;
  scene!: SupplyScene;
  packing!: SupplyPacking;
  visitors!: HTMLDivElement;
  visitorButtons!: HTMLButtonElement[];
  goods!: HTMLDivElement;
  goodsButtons!: HTMLButtonElement[];
  stockRow!: ReturnType<SupplyLab["numberRow"]>;
  packRow!: ReturnType<SupplyLab["numberRow"]>;
  note!: HTMLParagraphElement;
  save!: SaveSnapshot;
  current!: string | null;
  constructor(action: ActionHandler) {
    this.action = action;
    this.pending = Promise.resolve();
    this.root = element('div', 'chapter-controls supply-controls');
    this.root.dataset.chapter = 'supply';
    $('experiment-controls').append(this.root);
    const style = document.createElement('link');
    style.rel = 'stylesheet'; style.href = '/styles/supply.css';
    document.head.append(style);
    this.scene = new SupplyScene();
    this.packing = new SupplyPacking(name => this.placeGood(name), name => this.removeGood(name));
    this.build();
  }
  build() {
    this.root.append(element('h3', '', '先试配这次的补给'));
    this.visitors = element('div', 'supply-choices');
    this.visitorButtons = VISITORS.map((name, index) => this.choice(name.trim() + '的便条', 'visitor-' + index, () => this.update(() => ({ visitor_name: name }))));
    this.visitors.append(...this.visitorButtons);
    this.goods = element('div', 'supply-choices');
    this.goodsButtons = GOODS.map((name, index) => this.choice(name, 'good-' + index, () => this.update(() => ({ requested_item: name }))));
    this.goods.append(...this.goodsButtons);
    this.stockRow = this.numberRow('这格原有份数', 'supply-stock-count', 3, 12, value => this.update(state => ({ stock: { ...state.stock, [state.requested_item]: value } })));
    this.packRow = this.numberRow('装入包裹的份数', 'supply-quantity', 1, 3, value => this.update(() => ({ quantity: value })));
    this.note = element('p', 'caption supply-note');
    this.root.append(this.visitors, this.goods, this.packing.root, this.note, this.stockRow.root, this.packRow.root);
  }
  choice(label: string, key: string, action: () => void) {
    const node = button(label, 'supply-choice', action);
    node.id = 'supply-' + key;
    return node;
  }
  numberRow(label: string, id: string, min: number, max: number, change: (n: number) => void) {
    const root = element('label', 'supply-number', label);
    const input = element('input');
    Object.assign(input, { type: 'number', id, min, max, step: 1 });
    input.addEventListener('change', () => { if (input.value !== '' && input.reportValidity()) change(Number(input.value)); });
    root.append(input);
    return { root, input };
  }
  private removeGood(name: string) {
    return this.update(state => {
      const manifest = { ...state.manifest };
      const amount = manifest[name] || 0;
      if (amount > 1) manifest[name] = amount - 1;
      else if (Object.keys(manifest).length > 1) delete manifest[name];
      return { manifest };
    });
  }
  placeGood(name: string) {
    const target = this.current;
    return this.update(state => {
      if (target === 'packing') return {
        requested_item: name,
        quantity: name === state.requested_item ? Math.min(3, state.quantity + 1) : 1,
      };
      return { manifest: { ...state.manifest, [name]: Math.min(3, (state.manifest[name] || 0) + 1) } };
    });
  }
  update(change: (state: Omit<SupplyState, 'revision'>) => Partial<Omit<SupplyState, 'revision'>>) {
    const target = this.current;
    if (!target) return Promise.resolve(false);
    this.pending = this.pending.then(() => {
      const { revision, ...state } = this.save.chapters.supply;
      return this.action({ type: 'supply', target, ...state, ...change(state) });
    });
    return this.pending;
  }
  flush() { return this.pending; }
  deactivate() { this.scene.deactivate(); }
  render(save: SaveSnapshot, catalog: Catalog, id: string, result: RunResult | null | undefined, dirty = false) {
    if (!IDS.includes(id)) return;
    this.save = save; this.current = id;
    const state = save.chapters.supply;
    this.renderControls(id, state);
    experimentPanels(true);
    requiredNode($('sensor-input'), '.caption').textContent = id === 'packing' ? '本次库存副本已提供 · 可在程序中更新，不消耗永久物资' : '这些变量已提供 · 直接使用，不用重新赋值';
    $('sensor-source').textContent = sourceFor(id, state);
    const { checks, experiment } = currentExperiment(save, id, 'supply', result, dirty);
    this.renderChecks(id, checks);
    const labelCheck = save.ready.parcel_label?.checks?.[0];
    this.scene.render(id, state, checks[0], save.completed, !experiment?.rule_message, labelCheck);
    $('run-scene').textContent = checks.length ? '左侧现场显示当前这一组的实际输出；下方核对同一段代码在其他条件下的表现。' : '等待运行 · 程序的真实输出会同步到左侧补给站。';
  }
  renderControls(id: string, state: SupplyState) {
    this.visitors.hidden = id !== 'parcel_label';
    this.visitorButtons.forEach((node, i) => node.setAttribute('aria-pressed', String(state.visitor_name === VISITORS[i])));
    this.goods.hidden = id !== 'stockroom';
    this.packing.render(id, state);
    this.goodsButtons.forEach((node, i) => {
      node.textContent = GOODS[i] + ' · ' + state.stock[GOODS[i]] + '份';
      node.setAttribute('aria-pressed', String(state.requested_item === GOODS[i]));
    });
    this.stockRow.root.hidden = !['stockroom', 'packing'].includes(id);
    this.stockRow.input.value = String(state.stock[state.requested_item]);
    this.packRow.root.hidden = id !== 'packing';
    this.packRow.input.value = String(state.quantity);
    const [note, terms] = interactionNotes[id] || interactionNotes.parcel_label;
    if (this.note.textContent !== note) setInstruction(this.note, note, terms);
  }
  renderChecks(id: string, checks: Check[]) {
    $('experiment-check-title').textContent = checks.length ? '换一位旅人，同一段代码还有效吗' : '运行前公开的检查条件';
    $('experiment-checks').replaceChildren();
    if (!checks.length) {
      for (const condition of publicConditions(id)) $('experiment-checks').append(element('li', 'supply-check caption', condition));
      return;
    }
    for (const check of checks) {
      const row = element('li', 'supply-check');
      row.append(element('strong', '', Object.entries(check.inputs).map(([key, value]) => key + ' = ' + JSON.stringify(value)).join('\n')));
      row.append(element('span', '', '预期：' + check.expected.replaceAll('\n', ' / ')));
      row.append(element('span', '', '实际：' + (check.actual.replaceAll('\n', ' / ') || '没有输出')));
      row.append(element('b', check.passed ? 'success' : 'error', check.passed ? '输出符合' : '再看看'));
      $('experiment-checks').append(row);
    }
  }
}
