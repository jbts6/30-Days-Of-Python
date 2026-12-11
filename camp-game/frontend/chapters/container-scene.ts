import type { Check, Lesson, Scenario } from '../shared/contracts.js';
/** 以真实输出复核容器条目；不执行或求值玩家输出。 */
import { $, element } from '../dom.js';
import { pythonValue } from './scenario-lab.js';

/** 根据已核对的输出画条目，原始文本始终留在真实输出窗口。 */
export class ContainerScene {
  id!: string;
  labels!: Record<string, string[]>;
  note!: string;
  root!: HTMLElement;
  heading!: HTMLElement;
  board!: HTMLDivElement;
  status!: HTMLParagraphElement;
  caption!: HTMLParagraphElement;
  constructor(id: string, labels: Record<string, string[]>, note: string) {
    this.id = id; this.labels = labels; this.note = note;
    this.root = element('section', 'scenario-preview container-preview');
    this.root.id = id + '-preview';
    this.root.setAttribute('aria-label', '输入与程序结果对照');
    this.heading = element('strong');
    this.board = element('div', 'container-board');
    this.status = element('p'); this.status.setAttribute('role', 'status');
    this.caption = element('p', 'caption', note);
    this.root.append(this.heading, this.board, this.status, this.caption);
    $('map-stage').after(this.root);
    if (!document.querySelector('link[href="/styles/containers.css"]')) {
      const style = element('link'); style.rel = 'stylesheet'; style.href = '/styles/containers.css';
      document.head.append(style);
    }
  }
  deactivate() { this.root.hidden = true; }
  render(lesson: Lesson, scenario: Scenario, check: Check | undefined, completed: string[], ruleSatisfied: boolean) {
    this.root.hidden = false;
    this.heading.textContent = lesson.name + ' · ' + scenario.label;
    this.board.replaceChildren();
    const labels = this.labels[lesson.id];
    const lines = check?.actual?.split('\n') || [];
    const success = !!check?.passed && ruleSatisfied;
    const expected = check?.expected?.split('\n') || [];
    labels.forEach((label, index) => this.drawRow(label, lines[index], success ? expected[index] : null));
    this.root.classList.toggle('successful', success);
    this.status.textContent = !check ? '等待运行 · 现场会采用你的真实输出。' : success ? '本组结果符合；还需全部公开条件符合后才能启用。' : '结果尚未符合 · 对照公开检查调整，草稿已经保留。';
    for (const lamp of document.querySelectorAll<HTMLElement>('[data-container-light]')) {
      lamp.classList.toggle('lit', completed.includes(lamp.dataset.containerLight ?? ''));
    }
  }
  drawRow(label: string, actual: string | undefined, expected: string | null | undefined) {
    const row = element('div', 'container-row');
    row.append(element('span', 'container-row-label', label));
    const tray = element('div', 'container-tray');
    const shown = this.id === 'classification' && expected != null ? expected : actual;
    if (shown == null || shown === '') tray.append(element('span', 'container-empty', '等待真实结果'));
    else if (/^[\[({]/.test(shown) || shown === 'set()') this.drawItems(tray, shown);
    else tray.append(element('code', 'container-scalar', shown));
    row.append(tray); this.board.append(row);
  }
  drawItems(tray: HTMLElement, text: string) {
    const tokens = text.match(/'[^']*'|"[^"]*"|-?\d+/g) || [];
    if (!tokens.length) tray.append(element('span', 'container-empty', text));
    for (const [index, token] of tokens.entries()) {
      const item = element('span', 'container-item');
      if (this.id !== 'classification') item.append(element('small', '', String(index)));
      item.append(element('code', '', token)); tray.append(item);
    }
    tray.setAttribute('aria-label', text);
  }
}
