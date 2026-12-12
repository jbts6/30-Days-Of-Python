import type { SaveSnapshot, ShowStep, WaterwayState } from '../shared/contracts.js';
/** 根据当前条件的真实输出逐步回放；切章或改代码停止。 */
import { $, element, button, requiredNode } from '../dom.js';

/** 取已回放的有效输出；已恢复的设备在重看时保留恢复状态。 */
export function waterwayPreview(id: string, steps: string[], index: number, state: WaterwayState, completed: string[]) {
  const shown = steps.slice(0, index);
  const openGates = Array.from({ length: state.gate_count }, (_, i) => i + 1)
    .filter(gate => id === 'gates' && steps.length ? shown.includes(String(gate)) : completed.includes('gates'));
  const readings = id === 'reservoir' ? shown.filter(step => /^-?\d+$/.test(step)) : [];
  const restored = completed.includes('reservoir');
  const baseline = restored && !(id === 'reservoir' && steps.length)
    ? state.target_water : state.initial_water;
  const level = Math.max(0, Math.min(100, Number(readings.at(-1) ?? baseline)));
  return { openGates, level, outflow: level >= state.target_water };
}

export class WaterwayReplay {
  showStep!: ShowStep;
  key!: string | null;
  steps!: string[];
  index!: number;
  timer!: ReturnType<typeof setTimeout> | undefined;
  moving!: boolean;
  sequence!: number;
  root!: HTMLElement;
  status!: HTMLParagraphElement;
  next!: HTMLButtonElement;
  play!: HTMLButtonElement;
  reset!: HTMLButtonElement;
  id!: string;
  save!: SaveSnapshot;
  constructor(showStep: ShowStep) {
    this.showStep = showStep;
    this.key = null; this.steps = []; this.index = 0; this.timer = undefined; this.moving = false; this.sequence = 0;
    this.root = element('section', 'waterway-replay');
    this.root.id = 'waterway-replay';
    this.root.setAttribute('aria-label', '程序执行回放');
    this.status = element('p', '', '运行代码后，可以在这里逐步查看。');
    this.status.setAttribute('role', 'status');
    this.next = button('下一步', 'map-tool', () => this.advance());
    this.play = button('播放', 'map-tool', () => this.toggle());
    this.reset = button('重置回放', 'map-tool', () => { this.stop(); this.index = 0; this.paint(); });
    this.root.append(this.status, this.play, this.next, this.reset);
    $('map-stage').after(this.root);
  }
  render(id: string, output: string, save: SaveSnapshot, key: string) {
    this.root.hidden = false; this.id = id; this.save = save;
    if (this.key !== key) {
      this.stop(); this.key = key; this.index = 0;
      this.steps = output.trim() ? output.trim().split('\n').slice(0,80) : [];
    }
    this.paint();
  }
  paint() {
    const step = this.index ? this.steps[this.index - 1] : null;
    this.status.textContent = !this.steps.length ? '运行代码后，可以在这里逐步查看。' : step === null ? '共 ' + this.steps.length + ' 步 · 等待开始' : '第 ' + this.index + ' / ' + this.steps.length + ' 步：' + step;
    this.next.disabled = this.moving || !this.steps.length || this.index >= this.steps.length;
    this.play.disabled = !this.steps.length;
    const state = this.save.chapters.waterway;
    const preview = waterwayPreview(this.id, this.steps, this.index, state, this.save.completed);
    const tank = $('waterway-level');
    if (tank) {
      const height = preview.level * 1.35;
      const y = 627 - height;
      tank.setAttribute('height', String(height));
      tank.setAttribute('y', String(y));
      const surface = requiredNode<SVGElement>(document, '#waterway-surface');
      surface.style.display = preview.level ? '' : 'none';
      surface.setAttribute('transform', 'translate(0 ' + y + ')');
      requiredNode(document, '#waterway-reading').textContent = preview.level + ' / ' + state.target_water;
      $('map-effects').classList.toggle('waterway-outflowing', preview.outflow);
    }
    document.querySelectorAll<SVGElement>('.waterway-gate[data-gate]').forEach(gate => {
      const number = Number(gate.dataset.gate);
      gate.style.display = number <= state.gate_count ? '' : 'none';
      gate.classList.toggle('opened', preview.openGates.includes(number));
    });
  }
  async advance() {
    if (this.moving || this.index >= this.steps.length) return;
    const sequence = this.sequence;
    this.index++;
    this.moving = true;
    this.paint();
    if (['route','patrol'].includes(this.id)) await this.showStep(this.steps[this.index-1]);
    if (sequence !== this.sequence) return;
    this.moving = false;
    this.paint();
  }
  toggle() {
    if (this.timer) return this.stop();
    if (this.index >= this.steps.length) this.index = 0;
    this.play.textContent = '暂停';
    const sequence = this.sequence;
    const tick = async () => {
      await this.advance();
      if (sequence !== this.sequence) return;
      if (this.index < this.steps.length) this.timer = setTimeout(tick, 650);
      else this.stop();
    };
    this.timer = setTimeout(tick, 0);
  }
  stop() {
    this.sequence++;
    clearTimeout(this.timer); this.timer = undefined; this.moving = false; this.play.textContent = '播放';
    this.showStep(null);
    if (this.save) this.paint();
  }
}
