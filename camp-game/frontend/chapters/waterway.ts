import type { ActionHandler, Action, Catalog, Check, RunResult, SaveSnapshot, SelectHandler, ShowStep, WaterwayState } from '../shared/contracts.js';
/** 水渠条件与真实执行步骤的可视反馈。 */
import { currentExperiment } from '../shared/experiment.js';
import { $, experimentPanels, requiredNode, button, element } from '../dom.js';
import { WaterwayReplay } from './waterway-replay.js';
const IDS = ['route', 'patrol', 'gates', 'reservoir'];
const FIELDS = { start_index: ['读取位置（从 0 开始）', 0, 2], gate_count: ['闸门数量', 2, 5], initial_water: ['初始水量', 0, 40], target_water: ['目标水量', 50, 90] } as const;

export default class WaterwayLab {
  action!: ActionHandler;
  pending!: Promise<unknown>;
  root!: HTMLDivElement;
  replay!: WaterwayReplay;
  route!: HTMLDivElement;
  inputs!: Record<string, { row: HTMLLabelElement; input: HTMLInputElement }>;
  save!: SaveSnapshot;
  current!: string | null;
  constructor(action: ActionHandler, select: SelectHandler, showStep: ShowStep) {
    this.action = action;
    this.pending = Promise.resolve();
    this.root = element('div', 'chapter-controls');
    this.root.dataset.chapter = 'waterway';
    $('experiment-controls').append(this.root);
    this.replay = new WaterwayReplay(showStep);
    this.build();
  }
  build() {
    this.root.append(element('h3', '', '先看清这次的条件'));
    this.route = element('div', 'route-controls');
    this.root.append(this.route);
    this.inputs = {};
    for (const [key, [label, min, max]] of Object.entries(FIELDS)) {
      const row = element('label', 'waterway-number', label);
      const input = element('input');
      Object.assign(input, { type: 'number', min, max, step: key === 'initial_water' ? 10 : 1, id: 'waterway-' + key });
      input.addEventListener('change', () => {
        if (!input.reportValidity() || input.value === '') return;
        this.update({ [key]: Number(input.value) });
      });
      row.append(input);
      this.root.append(row);
      this.inputs[key] = { row, input };
    }
  }
  update(changes: Partial<Omit<WaterwayState, 'revision'>>) {
    const { revision, ...state } = this.save.chapters.waterway;
    if (!this.current) return;
    const action: Action = { type: 'waterway', target: this.current, ...state, ...changes };
    this.pending = this.pending.then(() => this.action(action));
  }
  flush() { return this.pending; }
  deactivate() { this.replay.stop(); this.replay.root.hidden = true; }
  render(save: SaveSnapshot, catalog: Catalog, id: string, result: RunResult | null | undefined, dirty = false) {
    if (!IDS.includes(id)) return;
    this.save = save; this.current = id;
    const state = save.chapters.waterway;
    experimentPanels(true);
    requiredNode($('sensor-input'), '.caption').textContent = id === 'route'
      ? '两个变量已提供 · 直接使用，不用重新赋值'
      : '现场提供的只读输入 · 在代码中直接使用';
    this.route.hidden = !['route', 'patrol'].includes(id);
    this.route.replaceChildren(...state.checkpoints.map((name, index) => {
      const row = element('div', 'route-stop');
      row.append(element('span', '', index + ' · ' + name));
      const move = button('上移', 'text-button', () => {
        const points = [...state.checkpoints];
        [points[index - 1], points[index]] = [points[index], points[index - 1]];
        this.update({ checkpoints: points });
      });
      move.disabled = index === 0; move.setAttribute('aria-label', '上移' + name);
      row.append(move); return row;
    }));
    const visible = id === 'route' ? ['start_index'] : id === 'gates' ? ['gate_count'] : id === 'reservoir' ? ['initial_water', 'target_water'] : [];
    for (const key of Object.keys(FIELDS) as Array<keyof typeof FIELDS>) {
      const field = this.inputs[key];
      field.row.hidden = !visible.includes(key);
      field.input.value = String(state[key]);
    }
    const inputs = id === 'route' ? { checkpoints: state.checkpoints, start_index: state.start_index } : id === 'patrol' ? { checkpoints: state.checkpoints } : id === 'gates' ? { gate_count: state.gate_count } : { initial_water: state.initial_water, target_water: state.target_water, flow: state.flow };
    $('sensor-source').textContent = Object.entries(inputs).map(([key, value]) => {
      const role = id === 'route' ? (key === 'checkpoints' ? '# 地点清单：有哪些地点\n' : '# 位置编号：这次读哪一项\n') : '';
      return role + key + ' = ' + JSON.stringify(value);
    }).join('\n');
    const { checks } = currentExperiment(save, id, 'waterway', result, dirty);
    const output = checks[0]?.actual || '';
    this.renderChecks(checks, id);
    const valid = checks.length && !dirty && !result?.stale;
    this.replay.render(id, valid ? output : '', save, valid ? JSON.stringify([id, state.revision, output]) : '');
    $('run-scene').textContent = valid ? '现场收到 ' + (output ? output.split('\n').length : 0) + ' 步输出，可在地图下逐步查看。' : '等待运行 · 地图将按真实输出显示执行步骤。';
    $('map-stage').classList.toggle('waterway-restored', save.completed.includes('reservoir'));
  }
  renderChecks(checks: Check[], id: string) {
    $('experiment-check-title').textContent = checks.length ? '同一段代码，换一组条件再看' : '运行前公开的检查条件';
    const descriptions: Record<string, string> = { route: '当前路线和位置；取水口、石桥、水车的原始清单分别读取 0、1、2。', patrol: '当前路线；原始顺序、倒序、石桥→水车→取水口。', gates: '当前数量；分别检查 2、3、5 道闸，编号均从 1 开始。', reservoir: '当前水量；0→50、20→60、40→55，每次增加10，允许最后一步超过目标。' };
    $('experiment-checks').replaceChildren();
    if (!checks.length) return $('experiment-checks').append(element('li', 'caption', descriptions[id]));
    for (const check of checks) {
      const row = element('li', 'waterway-check');
      row.append(element('strong', '', Object.entries(check.inputs).map(([key, value]) => key + '=' + JSON.stringify(value)).join(' · ')));
      row.append(element('span', '', '预期：' + check.expected.replaceAll('\n', ' → ')));
      row.append(element('span', '', '实际：' + (check.actual.replaceAll('\n', ' → ') || '没有输出')));
      row.append(element('b', check.passed ? 'success' : 'error', check.passed ? '符合' : '再看看'));
      $('experiment-checks').append(row);
    }
  }
}
