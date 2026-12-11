import type { Check, SupplyState } from '../shared/contracts.js';
/** 木牌展开为可阅读的便条，不改变课程选择和玩家存档。 */
import { $, element, button } from '../dom.js';
import { rescueNote } from './supply-data.js';

export class SupplyNotice {
  trigger!: HTMLElement | SVGElement | null;
  sheet!: HTMLElement;
  title!: HTMLHeadingElement;
  recipient!: HTMLParagraphElement;
  body!: HTMLParagraphElement;
  raw!: HTMLParagraphElement;
  label!: HTMLParagraphElement;
  manifest!: HTMLUListElement;
  closeButton!: HTMLButtonElement;
  constructor() {
    this.trigger = null;
    this.sheet = element('section', 'supply-notice');
    this.sheet.id = 'supply-notice';
    this.sheet.hidden = true;
    this.sheet.tabIndex = -1;
    this.sheet.setAttribute('aria-labelledby', 'supply-notice-title');
    this.title = element('h3', '', '补给箱里的求救纸条');
    this.title.id = 'supply-notice-title';
    this.recipient = element('p', 'supply-notice-recipient');
    this.body = element('p');
    this.raw = element('p', 'supply-notice-original');
    this.label = element('p', 'supply-notice-label');
    this.manifest = element('ul', 'supply-notice-manifest');
    this.closeButton = button('收起便条', 'supply-notice-close', () => this.close());
    this.sheet.append(this.title, element('p', '', rescueNote),
      this.recipient, this.body, this.raw, this.manifest, this.label, this.closeButton);
    this.sheet.addEventListener('pointerdown', event => event.stopPropagation());
    this.sheet.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      event.preventDefault(); event.stopPropagation(); this.close();
    });
  }
  bind(trigger: HTMLElement | SVGElement | null) {
    if (!trigger || trigger === this.trigger) return;
    this.trigger = trigger;
    trigger.setAttribute('aria-controls', 'supply-notice');
    trigger.addEventListener('click', () => this.open());
    this.close(false);
  }
  render(state: SupplyState, labelCheck: Check | undefined, completed: string[]) {
    this.bind($('supply-board'));
    if (!this.sheet.isConnected) $('map-stage').append(this.sheet);
    const name = state.visitor_name.trim();
    this.recipient.textContent = name + '要带的补给';
    this.body.textContent = '照清单装一份。包上写「' + name + '」，放进交接柜。';
    this.raw.textContent = '便条上的署名：' + JSON.stringify(state.visitor_name);
    this.manifest.replaceChildren(...Object.entries(state.manifest).map(([good, count]) =>
      element('li', '', good + '　' + count + ' 份')));
    const verified = labelCheck?.passed && labelCheck.inputs?.visitor_name === state.visitor_name;
    this.label.textContent = verified ? '已写好的标签：' + labelCheck.actual
      : completed.includes('parcel_label') ? '换了取包人，可以在「来访便条」重写标签。'
      : '到「来访便条」工位去掉署名两头的空格，再写标签。';
  }
  open() {
    this.sheet.hidden = false;
    this.trigger?.setAttribute('aria-expanded', 'true');
    this.sheet.focus({ preventScroll: true });
  }
  close(restoreFocus = true) {
    const hadFocus = this.sheet.contains(document.activeElement);
    this.sheet.hidden = true;
    this.trigger?.setAttribute('aria-expanded', 'false');
    if (restoreFocus && hadFocus) this.trigger?.focus({ preventScroll: true });
  }
  deactivate() {
    this.close(false);
  }
}
