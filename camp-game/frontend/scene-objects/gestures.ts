import type { DialSpec } from '../shared/contracts.js';
import { dialValue, targetAt } from './rules.js';
import type { SpritePicture } from './sprite-view.js';

/** 真实拖动独立物件；点击仅选中，放置须命中承接位置。 */
export function bindSceneDrag(source: HTMLButtonElement, picture: SpritePicture, targets: HTMLElement[], handlers: { select(keyboard: boolean): void; drop(slot: number): void; cancel(message: string): void }, signal: AbortSignal) {
  let press: { id: number; x: number; y: number } | null = null;
  let ghost: SpritePicture | null = null;
  let suppress = false;
  const clear = () => {
    ghost?.remove();
    ghost = null;
    press = null;
    source.classList.remove('scene-held');
    targets.forEach(target => target.classList.remove('scene-over'));
  };
  const locate = (event: PointerEvent) => {
    const index = targetAt(targets.map(target => target.getBoundingClientRect()), event.clientX, event.clientY);
    const hit = document.elementFromPoint(event.clientX, event.clientY);
    return index >= 0 && targets[index].contains(hit) ? index : -1;
  };
  source.addEventListener('pointerdown', event => {
    if (source.disabled || !event.isPrimary || event.button !== 0) return;
    event.stopPropagation();
    suppress = false;
    press = { id: event.pointerId, x: event.clientX, y: event.clientY };
    source.setPointerCapture(event.pointerId);
  }, { signal });
  source.addEventListener('pointermove', event => {
    if (press?.id !== event.pointerId) return;
    event.stopPropagation();
    if (!ghost && Math.hypot(event.clientX - press.x, event.clientY - press.y) < 6) return;
    if (!ghost) {
      handlers.select(false);
      ghost = picture.cloneNode(true) as SpritePicture;
      ghost.setAttribute('class', 'scene-object-ghost');
      ghost.setAttribute('aria-hidden', 'true');
      ghost.style.width = picture.getBoundingClientRect().width + 'px';
      ghost.style.height = picture.getBoundingClientRect().height + 'px';
      document.body.append(ghost);
      source.classList.add('scene-held');
    }
    ghost.style.left = event.clientX + 'px';
    ghost.style.top = event.clientY + 'px';
    const index = locate(event);
    targets.forEach((target, i) => target.classList.toggle('scene-over', index === i));
  }, { signal });
  source.addEventListener('pointerup', event => {
    if (press?.id !== event.pointerId) return;
    event.stopPropagation();
    const dragged = Boolean(ghost), index = locate(event);
    suppress = dragged;
    clear();
    if (source.hasPointerCapture(event.pointerId)) source.releasePointerCapture(event.pointerId);
    if (dragged) index >= 0 ? handlers.drop(index) : handlers.cancel('物件已放回手边，请拖到带名称的承接位置。');
  }, { signal });
  source.addEventListener('click', event => {
    if (!suppress) handlers.select(event.detail === 0);
    suppress = false;
  }, { signal });
  for (const type of ['pointercancel', 'lostpointercapture']) source.addEventListener(type, clear, { signal });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !press) return;
    event.preventDefault();
    suppress = true;
    clear();
    handlers.cancel('已取消拖动，物件仍在手边。');
  }, { signal, capture: true });
  signal.addEventListener('abort', clear, { once: true });
}

/** 在地图上的旋钮直接拖动调节，与原生刻度条同步。 */
export function bindSceneDial(knob: HTMLButtonElement, spec: DialSpec, read: () => number, change: (n: number) => void, signal: AbortSignal) {
  let press: { id: number; x: number; value: number } | null = null;
  knob.addEventListener('pointerdown', event => {
    if (knob.disabled || event.button !== 0 || !event.isPrimary) return;
    event.stopPropagation();
    press = { id: event.pointerId, x: event.clientX, value: read() };
    knob.setPointerCapture(event.pointerId);
  }, { signal });
  knob.addEventListener('pointermove', event => {
    if (press?.id !== event.pointerId) return;
    event.stopPropagation();
    change(dialValue(press.value, event.clientX - press.x, spec.min, spec.max));
  }, { signal });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    knob.addEventListener(type, () => { press = null; }, { signal });
  }
  knob.addEventListener('keydown', event => {
    const delta = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[event.key];
    if (delta === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    change(Math.max(spec.min, Math.min(spec.max, read() + delta)));
  }, { signal });
}
