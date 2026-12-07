/** 根据当前条件的真实输出逐步回放；切章或改代码停止。 */
import { $, element, button } from '../dom.js';

export class WaterwayReplay {
  constructor(showStep) {
    this.showStep = showStep;
    this.key = null; this.steps = []; this.index = 0; this.timer = null; this.moving = false; this.sequence = 0;
    this.root = element('section', 'waterway-replay');
    this.root.id = 'waterway-replay';
    this.root.setAttribute('aria-label', '程序执行回放');
    this.status = element('p', '', '运行代码后，可以在这里逐步查看。');
    this.status.setAttribute('role', 'status');
    this.next = button('下一步', 'map-tool', () => this.advance());
    this.play = button('播放', 'map-tool', () => this.toggle());
    this.reset = button('回到起点', 'map-tool', () => { this.stop(); this.index = 0; this.paint(); });
    this.root.append(this.status, this.play, this.next, this.reset);
    $('map-stage').after(this.root);
  }
  render(id, output, save, key) {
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
    const initial = this.save?.chapters.waterway.initial_water || 0;
    const tank = $('waterway-level');
    if (tank) {
      const value = this.id === 'reservoir' && step !== null && Number.isFinite(Number(step)) ? Number(step) : initial;
      tank.setAttribute('height', String(Math.max(0,Math.min(100,value)) * 1.2));
      tank.setAttribute('y', String(685 - Math.max(0,Math.min(100,value)) * 1.2));
    }
    document.querySelectorAll('.waterway-gate').forEach((gate, i) => {
      gate.style.display = i < this.save.chapters.waterway.gate_count ? '' : 'none';
      gate.classList.toggle('opened', this.id === 'gates' ? this.steps.slice(0,this.index).includes(String(i+1)) : this.save.completed.includes('gates'));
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
    clearTimeout(this.timer); this.timer = null; this.moving = false; this.play.textContent = '播放';
    this.showStep(null);
    if (this.save) this.paint();
  }
}
