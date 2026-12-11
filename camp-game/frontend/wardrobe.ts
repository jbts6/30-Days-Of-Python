import type { SaveSnapshot } from './shared/contracts.js';
/** 小灯随修复进度获得衣装，完成交接后可在帐篷手动换装。 */
import { $, button, element } from './dom.js';
import { noteScene } from './scene-props.js';

const coats = [
  { id: 'rust', name: '旧外壳', color: '刚见面时的旧围巾和斑斑锈迹' },
  { id: 'clean', name: '修好的小灯', after: 'robot', reason: '充上电、擦掉旧锈', color: '原来的绿围巾' },
  { id: 'polished', name: '星点外壳', after: 'lamp', reason: '修亮营地路灯', color: '擦亮的外壳和金色围巾' },
  { id: 'rain', name: '小调查员雨披', after: 'shade', reason: '照料好温室的遮阳架', color: '蓝雨帽和短雨披' },
  { id: 'courier', name: '山路邮差', after: 'handover', reason: '把补给交给下一位旅人', color: '红围巾和补给背包' },
];
const lookup = Object.fromEntries(coats.map(coat => [coat.id, coat]));
const rainMaps = new Set(['greenhouse', 'waterway', 'archive', 'weather']);

export class Wardrobe {
  dialog;
  robot;
  choice;
  completed = new Set<string>();
  chapter = '';
  key = '';

  constructor() {
    this.dialog = $('wardrobe');
    this.robot = $('walking-robot');
    $('close-wardrobe').addEventListener('click', () => this.dialog.close());
    this.choice = 'auto';
  }
  sync(save: SaveSnapshot, chapter: string) {
    const previous = this.completed;
    this.completed = new Set(save.completed);
    this.chapter = chapter;
    const key = 'camp-wardrobe:' + save.generation;
    if (key !== this.key) {
      this.key = key;
      try { this.choice = localStorage.getItem(key) || 'auto'; }
      catch { this.choice = 'auto'; }
    } else {
      const reward = coats.find(coat => coat.after && this.completed.has(coat.after) && !previous.has(coat.after));
      if (reward) noteScene('小灯获得了「' + reward.name + '」。'
        + (reward.id === 'courier' ? '回营地的帐篷，打开衣箱换装。' : reward.color + '。'));
    }
    this.paint();
  }
  get active() {
    if (!this.completed.has('robot')) return 'rust';
    const selected = Object.hasOwn(lookup, this.choice) && lookup[this.choice];
    if (selected && this.completed.has('handover') && (!selected.after || this.completed.has(selected.after))) {
      return selected.id;
    }
    return this.automatic;
  }
  get automatic() {
    if (rainMaps.has(this.chapter) && this.completed.has('shade')) return 'rain';
    if (this.chapter === 'supply' && this.completed.has('handover')) return 'courier';
    return this.completed.has('lamp') ? 'polished' : 'clean';
  }
  paint() {
    const active = this.active;
    this.robot.dataset.coat = active;
    this.robot.setAttribute('aria-label', '森林维护员小灯 · ' + (lookup[active]?.name || '带锈的旧外壳'));
  }
  open() {
    if (!this.completed.has('handover')) {
      noteScene('帐篷里有一只旧衣箱。等你和小灯完成补给站的交接，就能回来换衣装。');
      return;
    }
    this.renderChoices();
    this.dialog.showModal();
  }
  renderChoices() {
    const automatic = { id: 'auto', name: '随环境换装', color: '让小灯自己挑适合的衣装' };
    $('wardrobe-choices').replaceChildren(...[automatic, ...coats].map(coat => this.option(coat)));
  }
  option(coat: typeof coats[number]) {
    const locked = !!coat.after && !this.completed.has(coat.after);
    const option = button('', 'coat-option', () => this.choose(coat.id));
    option.dataset.coat = coat.id === 'auto' ? this.automatic : coat.id;
    option.dataset.choice = coat.id;
    option.disabled = locked;
    option.setAttribute('aria-pressed', String(this.choice === coat.id));
    const portrait = element('img', 'coat-portrait');
    portrait.src = 'assets/wardrobe/' + option.dataset.coat + '.webp';
    portrait.alt = '';
    portrait.width = 76;
    portrait.height = 100;
    option.append(portrait, element('b', '', coat.name),
      element('small', '', locked ? '还没拿到：' + coat.reason : coat.color));
    return option;
  }
  choose(id: string) {
    this.choice = id;
    try { localStorage.setItem(this.key, id); } catch { /* 本次游玩仍保留选择。 */ }
    this.paint();
    this.renderChoices();
    this.dialog.querySelector<HTMLElement>('[data-choice="' + id + '"]')?.focus();
    $('wardrobe-status').textContent = id === 'auto' ? '小灯会自己挑衣装。' : '小灯穿上了「' + lookup[id].name + '」。';
  }
}
