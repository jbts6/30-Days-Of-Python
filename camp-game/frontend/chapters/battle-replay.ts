import type { Check, Inputs, Scenario } from '../shared/contracts.js';
/** 回合动画只读取真实stdout，不自行模拟成功战斗。 */
import { $, button, element } from '../dom.js';

/** 解析有限的回合日志；不符合格式的输出仍由编辑器原样显示。 */
export function battleFrames(output: string | undefined) {
  const frames = [];
  for (const line of String(output || '').split('\n')) {
    const match = line.match(/^(防御|攻击) (-?\d{1,4}) (\d{1,4})$/);
    if (match) frames.push({ action: match[1], shield: Number(match[2]), barrier: Number(match[3]) });
  }
  return frames.slice(0, 24);
}

export class BattleReplay {
  root!: HTMLElement;
  state!: HTMLParagraphElement;
  playButton!: HTMLButtonElement;
  nextButton!: HTMLButtonElement;
  resetButton!: HTMLButtonElement;
  frames!: ReturnType<typeof battleFrames>;
  private opened = false;
  timer!: ReturnType<typeof setTimeout> | undefined;
  key!: string | null;
  initial!: Inputs;
  position!: number;
  constructor() {
    this.root = element('section', 'battle-replay');
    this.root.id = 'battle-replay';
    this.root.setAttribute('aria-label', '巡林回合演练');
    this.state = element('p');
    this.state.setAttribute('role', 'status');
    this.playButton = button('播放回合', 'text-button', () => this.play());
    this.nextButton = button('下一回合', 'text-button', () => this.next());
    this.resetButton = button('回到起点', 'text-button', () => this.reset());
    this.root.append(this.state, this.playButton, this.nextButton, this.resetButton);
    $('map-stage').after(this.root);
    this.frames = [];
  }
  stop() { clearTimeout(this.timer); this.timer = undefined; this.playButton.textContent = '播放回合'; }
  deactivate() { this.stop(); this.root.hidden = true; }
  render(scenario: Scenario, check: Check | undefined) {
    this.root.hidden = false;
    const key = JSON.stringify([scenario.inputs, check?.actual]);
    if (key === this.key) return;
    this.key = key;
    this.initial = scenario.inputs;
    this.frames = battleFrames(check?.actual);
    this.opened = check?.actual.endsWith('\n通路打开') ?? false;
    this.reset();
  }
  reset() { this.stop(); this.position = 0; this.paint(); }
  next() {
    if (this.position < this.frames.length) this.position++;
    this.paint();
  }
  play() {
    if (this.timer) { this.stop(); return; }
    if (!this.frames.length) return;
    if (this.position === this.frames.length) this.position = 0;
    const step = () => {
      this.next();
      if (this.position < this.frames.length) this.timer = setTimeout(step, 950);
      else this.stop();
    };
    this.playButton.textContent = '暂停回放';
    this.timer = setTimeout(step, 100);
  }
  paint() {
    const frame = this.frames[this.position - 1];
    const shield = frame?.shield ?? 0, barrier = frame?.barrier ?? this.initial?.barrier ?? 0;
    this.state.textContent = this.frames.length
      ? (frame ? '第' + this.position + '回合 · ' + frame.action : '起点') + ' · 护盾 ' + shield + ' · 障碍 ' + barrier + ' / ' + this.initial.barrier
      : '等待真实回合日志 · 先运行代码';
    this.nextButton.disabled = !this.frames.length || this.position >= this.frames.length;
    this.playButton.disabled = !this.frames.length;
    this.resetButton.disabled = !this.frames.length;
    const arena = $('map-effects').classList;
    arena.toggle('battle-strike', frame?.action === '攻击');
    arena.toggle('battle-guard', shield > 0);
    arena.toggle('battle-open', !!frame && this.position === this.frames.length && this.opened);
    const shieldLabel = $('forest-shield-value'), barrierLabel = $('forest-barrier-value');
    if (shieldLabel) shieldLabel.textContent = '护盾 ' + shield;
    if (barrierLabel) barrierLabel.textContent = '障碍 ' + barrier;
  }
}
