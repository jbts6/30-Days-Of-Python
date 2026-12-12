import { homeward } from '../chapters/stories/index.js';
import type { SceneObjectSpec, SaveSnapshot } from '../shared/contracts.js';
import type { Point } from '../shared/world.js';
import { button, element } from '../dom.js';
import { spritePicture as objectPicture } from './sprite-view.js';
import { objectProgress } from './rules.js';
import { bindSceneDial, bindSceneDrag } from './gestures.js';

/** 根据服务状态在原设施锚点画出独立承接器。 */
export function station(spec: SceneObjectSpec, anchor: Point, save: SaveSnapshot, active: boolean, open: (id: string) => unknown, place: (slot: number) => unknown) {
  const placed = objectProgress(spec, save), done = placed.every(Boolean);
  const group = element('div', 'scene-station');
  group.dataset.objectStation = spec.lesson;
  group.classList.toggle('scene-prepared', done);
  group.classList.toggle('scene-station-active', active);
  const names = active && !done ? spec.slots : [spec.receiver];
  const halfWidth = (names.length * 166 + (names.length - 1) * 8) / 2;
  const x = Math.max(halfWidth + 24, Math.min(1176 - halfWidth, anchor.x));
  Object.assign(group.style, { left: x + 'px', top: Math.max(100, anchor.y - 110) + 'px' });
  names.forEach((name, index) => {
    const target = button('', 'scene-receiver', () => active && !done ? place(index) : open(spec.lesson));
    target.dataset.sceneSlot = String(index);
    target.setAttribute('aria-label', name + (done ? ' · 物件已准备' : ' · 承接位置'));
    const image = objectPicture(spec.targetArt, 'scene-receiver-picture');
    target.append(image);
    if (done) target.append(objectPicture(spec.sourceArt, 'scene-seated-piece'));
    if (active) target.append(element('span', 'scene-slot-label', name));
    group.append(target);
  });
  return group;
}

/** 创建地图内操作台，不干扰原编程与输出布局。 */
export function workbench(spec: SceneObjectSpec, placed: boolean[], callbacks: { close(): void; program(): void; reset(): void }) {
  const dock = element('section', 'scene-object-dock');
  dock.setAttribute('aria-label', spec.receiver + ' · 物件操作');
  const top = element('div', 'scene-object-heading');
  const title = element('h3', '', spec.receiver);
  title.id = 'scene-object-title';
  top.append(title, button('收起', 'scene-object-close', callbacks.close));
  const done = placed.every(Boolean);
  const motive = homeward[spec.chapter]?.motives[spec.lesson] ?? spec.purpose;
  const instruction = spec.mode === 'sort' ? '看清物件上的标记，把它们分到对应的位置。'
    : spec.mode === 'fit' ? '把' + spec.name + '装进' + spec.receiver + '。' : spec.instruction;
  dock.append(top, element('p', 'scene-object-instruction', motive),
    element('p', 'scene-object-instruction', done ? spec.success : instruction));
  const body = element('div', 'scene-object-body');
  body.dataset.objectBody = '';
  dock.append(body);
  const status = element('p', 'scene-object-feedback', done ? '准备好了。点「开始编程」试一试。' : '正在准备物件…');
  status.id = 'scene-object-feedback';
  status.setAttribute('role', 'status');
  dock.append(status);
  const footer = element('div', 'scene-object-footer');
  const program = button('开始编程', 'primary scene-start-program', callbacks.program);
  program.disabled = !done;
  const reset = button('重新操作', 'secondary scene-replay', callbacks.reset);
  reset.disabled = !placed.some(Boolean);
  footer.append(reset, program);
  dock.append(footer);
  return dock;
}

/** 手边物件支持指针拖放，也支持选择后点击目标。 */
export function pieces(spec: SceneObjectSpec, placed: boolean[], targets: HTMLElement[], callbacks: { select(index: number, keyboard: boolean): void; place(index: number, slot: number): void; feedback(message: string): void }, signal: AbortSignal) {
  const tray = element('div', 'scene-piece-tray');
  spec.items.forEach((item, index) => {
    const source = button('', 'scene-piece', () => {});
    source.id = 'scene-piece-' + spec.lesson + '-' + index;
    source.dataset.sceneItem = String(index);
    source.disabled = placed[index];
    source.setAttribute('aria-pressed', 'false');
    source.setAttribute('aria-label', item.label + (placed[index] ? ' · 已放好' : ' · 选择或拖动'));
    const image = objectPicture(spec.sourceArt, 'scene-piece-picture');
    source.append(image, element('span', '', item.label), element('small', '', placed[index] ? '已放好' : '拖动或选择'));
    bindSceneDrag(source, image, targets, {
      select: keyboard => callbacks.select(index, keyboard),
      drop: slot => callbacks.place(index, slot), cancel: callbacks.feedback,
    }, signal);
    tray.append(source);
  });
  return tray;
}

/** 旋钮与刻度条始终指向同一个待确认值。 */
export function calibration(spec: Extract<SceneObjectSpec, { mode: 'dial' }>, done: boolean, callbacks: { confirm(value: number): void }, signal: AbortSignal) {
  const box = element('div', 'scene-calibration');
  const dial = spec.dial;
  let value = done ? dial.goal : (dial.goal === dial.min ? dial.max : dial.min);
  const knob = button('', 'scene-knob', () => {});
  const picture = objectPicture(spec.sourceArt, 'scene-knob-picture');
  knob.append(picture);
  knob.setAttribute('role', 'slider');
  knob.setAttribute('aria-label', dial.label + ' · 左右拖动或按方向键');
  knob.setAttribute('aria-valuemin', String(dial.min));
  knob.setAttribute('aria-valuemax', String(dial.max));
  const controls = element('div', 'scene-calibration-controls');
  const label = element('label', '', dial.label);
  const input = element('input');
  Object.assign(input, { type: 'range', id: 'scene-dial-range', min: dial.min, max: dial.max, step: 1 });
  label.htmlFor = input.id;
  const readout = element('output');
  const change = (next: number) => {
    value = next;
    input.value = String(value);
    readout.textContent = value + ' ' + dial.unit;
    knob.setAttribute('aria-valuenow', String(value));
    knob.setAttribute('aria-valuetext', readout.textContent);
    picture.style.transform = 'rotate(' + ((value - dial.min) / (dial.max - dial.min) * 260 - 130) + 'deg)';
  };
  input.addEventListener('input', () => change(Number(input.value)), { signal });
  const confirm = button('确认刻度', 'scene-confirm-dial', () => callbacks.confirm(value));
  input.disabled = knob.disabled = confirm.disabled = done;
  controls.append(label, readout, input, confirm);
  box.append(knob, controls);
  bindSceneDial(knob, dial, () => value, change, signal);
  change(value);
  return box;
}
