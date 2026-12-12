import { homeward } from '../chapters/stories/index.js';
import type { SceneObjectSpec, SaveSnapshot } from '../shared/contracts.js';
import type { ChapterMap } from '../shared/world.js';
import { closeup } from '../focus/closeup.js';
import { dropPreview } from './drop-preview.js';
import { button, element, icon } from '../dom.js';
import { spritePicture as objectPicture } from './sprite-view.js';
import { objectProgress, placementProblem } from './rules.js';
import { bindSceneDial, bindSceneDrag } from './gestures.js';

/** 每个承接框的名称、物件和提示都属于同一个可命中区域。 */
export function station(spec: SceneObjectSpec, save: SaveSnapshot, place: (slot: number) => unknown) {
  const placed = objectProgress(spec, save), done = placed.every(Boolean);
  const group = element('div', 'scene-station scene-station-active');
  group.dataset.objectStation = spec.lesson;
  group.classList.toggle('scene-prepared', done);
  spec.slots.forEach((name, index) => {
    const target = button('', 'scene-receiver', () => { if (!done) place(index); });
    target.dataset.sceneSlot = String(index);
    const received = spec.items.filter((item, i) => placed[i] && item.slot === index);
    const detail = received.length ? ' · 已放入 ' + received.length + ' 件' : ' · 承接位置';
    target.setAttribute('aria-label', name + detail);
    target.append(objectPicture(spec.targetArt, 'scene-receiver-picture'));
    if (received.length) {
      target.append(objectPicture(spec.sourceArt, 'scene-seated-piece'));
      const badge = element('span', 'scene-receipt', spec.mode === 'dial' ? '已校准' : '已放入 ' + received.length + ' 件');
      badge.prepend(icon('check'));
      target.append(badge);
    }
    target.append(element('span', 'scene-slot-label', name));
    group.append(target);
  });
  return group;
}

/** 和编程工位使用相同的场景取景，物件与目标放在一起，说明保留在右侧。 */
export function workbench(spec: SceneObjectSpec, placed: boolean[], map: ChapterMap, layer: HTMLElement,
  callbacks: { close(): void; program(): void; reset(): void }) {
  const dock = element('section', 'classification-focus scene-focus scene-object-dock');
  dock.dataset.lesson = spec.lesson;
  dock.dataset.phase = 'prepare';
  dock.dataset.mode = spec.mode;
  dock.setAttribute('aria-labelledby', 'scene-object-title');
  const bar = element('header', 'cf-bar');
  bar.append(element('strong', '', map.place + '　/　' + map.names[spec.lesson]),
    button('返回地图', 'text-button scene-object-close', callbacks.close));
  const stage = element('div', 'cf-stage');
  const photo = element('div', 'cf-station cf-photo station-photo');
  photo.append(closeup(map, spec.lesson), layer);
  const desk = element('div', 'cf-desk');
  const done = placed.every(Boolean);
  const title = element('h2', '', spec.receiver);
  title.id = 'scene-object-title';
  title.tabIndex = -1;
  const motive = homeward[spec.chapter]?.motives[spec.lesson] ?? spec.purpose;
  const instruction = spec.mode === 'sort' ? '看清物件上的标记，把它们分到对应的位置。'
    : spec.mode === 'fit' ? '把' + spec.name + '装进' + spec.receiver + '。' : spec.instruction;
  desk.append(title, element('p', 'cf-goal', motive), element('p', 'cf-goal', done ? spec.success : instruction));
  const body = element('div', 'scene-object-body');
  body.dataset.objectBody = '';
  (spec.mode === 'dial' ? desk : photo).append(body);
  const status = element('p', 'cf-status scene-object-feedback', '正在准备物件…');
  status.id = 'scene-object-feedback';
  status.setAttribute('role', 'status');
  const footer = element('div', 'cf-controls scene-object-footer');
  const program = button('开始编程', 'button scene-start-program', callbacks.program);
  program.disabled = !done;
  const reset = button('重新操作', 'text-button scene-replay', callbacks.reset);
  reset.disabled = !placed.some(Boolean);
  footer.append(program, reset);
  desk.append(status, footer);
  stage.append(photo, desk);
  dock.append(bar, stage);
  return dock;
}

/** 手边物件支持指针拖放，也支持选择后点击目标。 */
export function pieces(spec: SceneObjectSpec, placed: boolean[], targets: HTMLElement[], callbacks: { select(index: number, keyboard: boolean): void; place(index: number, slot: number): void; feedback(message: string, error?: boolean): void; cancel(message: string): void }, signal: AbortSignal) {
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
      ...dropPreview(targets, image, slot => placementProblem(spec, placed, index, slot), callbacks.feedback),
      select: keyboard => callbacks.select(index, keyboard),
      drop: slot => callbacks.place(index, slot), cancel: callbacks.cancel,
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
