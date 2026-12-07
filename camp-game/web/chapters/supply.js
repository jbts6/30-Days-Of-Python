/** 只加载当前补给站的试配操作，沿用共用编辑器与输出。 */
import { $, button, element } from '../dom.js';
import { GOODS, IDS, VISITORS, sourceFor, publicConditions } from './supply-data.js';
import { SupplyScene } from './supply-scene.js';

export default class SupplyLab {
  constructor(action) {
    this.action = action;
    this.pending = Promise.resolve();
    this.root = element('div', 'chapter-controls supply-controls');
    this.root.dataset.chapter = 'supply';
    $('experiment-controls').append(this.root);
    const style = document.createElement('link');
    style.rel = 'stylesheet'; style.href = '/styles/supply.css';
    document.head.append(style);
    this.scene = new SupplyScene();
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
    this.manifest = element('div', 'supply-manifest');
    this.manifestRows = GOODS.map((name, index) => this.manifestRow(name, index));
    this.manifest.append(...this.manifestRows.map(row => row.root));
    this.note = element('p', 'caption supply-note');
    this.root.append(this.visitors, this.goods, this.stockRow.root, this.packRow.root, this.manifest, this.note);
  }
  choice(label, key, action) {
    const node = button(label, 'supply-choice', action);
    node.id = 'supply-' + key;
    return node;
  }
  numberRow(label, id, min, max, change) {
    const root = element('label', 'supply-number', label);
    const input = element('input');
    Object.assign(input, { type: 'number', id, min, max, step: 1 });
    input.addEventListener('change', () => { if (input.value !== '' && input.reportValidity()) change(Number(input.value)); });
    root.append(input);
    return { root, input };
  }
  manifestRow(name, index) {
    const root = element('div', 'supply-manifest-row');
    const count = element('output');
    const adjust = delta => this.update(state => {
      const manifest = { ...state.manifest };
      const amount = (manifest[name] || 0) + delta;
      if (amount <= 0 && Object.keys(manifest).length === 1) return { manifest };
      if (amount <= 0) delete manifest[name];
      else manifest[name] = Math.min(3, amount);
      return { manifest };
    });
    const minus = this.choice('−', 'remove-' + index, () => adjust(-1));
    const plus = this.choice('+', 'add-' + index, () => adjust(1));
    minus.setAttribute('aria-label', '从包裹取出一份' + name);
    plus.setAttribute('aria-label', '向包裹放入一份' + name);
    root.append(element('span', '', name), minus, count, plus);
    return { root, name, count, minus, plus };
  }
  update(change) {
    const target = this.current;
    this.pending = this.pending.then(() => {
      const { revision, ...state } = this.save.chapters.supply;
      return this.action({ type: 'supply', target, ...state, ...change(state) });
    });
  }
  flush() { return this.pending; }
  deactivate() { this.scene.deactivate(); }
  render(save, catalog, id, result, dirty = false) {
    if (!IDS.includes(id)) return;
    this.save = save; this.current = id;
    const state = save.chapters.supply;
    this.renderControls(id, state);
    for (const key of ['experiment-controls', 'sensor-input', 'experiment-results', 'run-scene']) $(key).hidden = false;
    $('sensor-input').querySelector('.caption').textContent = id === 'packing' ? '本次库存副本已提供 · 可在程序中更新，不消耗永久物资' : '这些变量已提供 · 直接使用，不用重新赋值';
    $('sensor-source').textContent = sourceFor(id, state);
    const proof = dirty ? null : save.ready[id];
    const experiment = !dirty && !result?.stale && result?.experiment?.revision === state.revision ? result.experiment : null;
    const checks = experiment?.checks || proof?.checks || [];
    this.renderChecks(id, checks);
    this.scene.render(id, state, checks[0], save.completed, !experiment?.rule_message);
    $('run-scene').textContent = checks.length ? '左侧现场显示当前这一组的实际输出；下方核对同一段代码在其他条件下的表现。' : '等待运行 · 程序的真实输出会同步到左侧补给站。';
  }
  renderControls(id, state) {
    this.visitors.hidden = id !== 'parcel_label';
    this.visitorButtons.forEach((node, i) => node.setAttribute('aria-pressed', String(state.visitor_name === VISITORS[i])));
    this.goods.hidden = !['stockroom', 'packing'].includes(id);
    this.goodsButtons.forEach((node, i) => {
      node.textContent = GOODS[i] + ' · ' + state.stock[GOODS[i]] + '份';
      node.setAttribute('aria-pressed', String(state.requested_item === GOODS[i]));
    });
    this.stockRow.root.hidden = this.goods.hidden;
    this.stockRow.input.value = state.stock[state.requested_item];
    this.packRow.root.hidden = id !== 'packing';
    this.packRow.input.value = state.quantity;
    this.manifest.hidden = id !== 'handover';
    for (const row of this.manifestRows) {
      const count = state.manifest[row.name] || 0;
      row.count.textContent = count + '份';
      row.minus.disabled = count === 0 || (count === 1 && Object.keys(state.manifest).length === 1);
      row.plus.disabled = count === 3;
    }
    this.note.textContent = id === 'handover' ? '用 + 放入用品，用 − 取出；按放入清单的顺序交接，至少保留一份。' : id === 'packing' ? '每次运行从这里的原库存开始。试配不会永久扣除物资。' : id === 'stockroom' ? '点一种用品，再用程序查出这一格的数量。' : '换张便条试试；名字中间的空格需要保留。';
  }
  renderChecks(id, checks) {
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
      row.append(element('b', check.passed ? 'success' : 'error', check.passed ? '符合' : '再看看'));
      $('experiment-checks').append(row);
    }
  }
}
