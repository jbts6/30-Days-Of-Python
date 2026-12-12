import type { Check, Scenario } from '../shared/contracts.js';
import { button, element } from '../dom.js';
import { objectPicture } from '../object-drop.js';
import { bindSceneDrag } from '../scene-objects/gestures.js';
import { canPlaceSupply, supplyFor, tagResult } from './classification-view-data.js';
import type { Workstation } from './classification-view-data.js';

const image = (name: string) => '/assets/classification/' + name + '.png';

function pin(node: HTMLElement, [x, y]: number[]) {
  node.style.left = x + '%';
  node.style.top = y + '%';
  return node;
}

function labelBatch(names: string[], empty: string, illustrated = false) {
  const batch = element('div', 'cf-tags');
  const art: Record<string, string> = { 绳子: 'rope', 灯: 'lamp', 毯子: 'blanket' };
  if (!names.length) batch.append(element('span', 'cf-empty', empty));
  for (const name of names) {
    if (illustrated && art[name]) {
      const item = objectPicture(image(art[name]), 'cf-item');
      item.alt = name;
      batch.append(item);
    } else batch.append(element('span', 'cf-tag', name));
  }
  return batch;
}

function showBatch(root: HTMLElement, spec: Workstation, result: Check) {
  const items = tagResult(result, spec.displayLine);
  if (!items) return;
  root.append(labelBatch(items, spec.empty, spec.scene !== 'tags'));
  if (items.length) {
    root.append(element('span', 'cf-caption', spec.outputs[spec.displayLine]));
  }
}

/** 物件与落点独立于底图，切换工位或离开时释放指针监听。 */
export class ClassificationScene {
  readonly root = element('div', 'cf-photo');
  private drag?: AbortController;

  /** 释放未完成的拖动，避免拖影留在下一工位。 */
  clear() {
    this.drag?.abort();
    this.root.replaceChildren();
  }

  private background(spec: Workstation) {
    this.clear();
    const picture = objectPicture(image(spec.scene), 'cf-background');
    picture.addEventListener('error', () => {
      if (!this.root.contains(picture)) return;
      const retry = button('近景加载失败，点此重试', 'cf-retry', () => {
        retry.remove();
        picture.src = image(spec.scene);
      });
      this.root.append(retry);
    });
    this.root.append(picture);
  }

  /** 运行前保留原始输入，核对成功后再用真实结果布置桌面。 */
  show(spec: Workstation, id: string, scene: Scenario, result?: Check, complete = false) {
    this.background(spec);
    if (complete && !result) {
      this.root.append(pin(element('span', 'cf-slip', '已启用'), spec.positions[0]));
      return;
    }
    const supply = supplyFor(id, scene.inputs);
    if (supply.sprite === 'tag') {
      const slip = element('span', 'cf-slip', result ? '已核对' : '待核对');
      this.root.append(pin(slip, spec.positions[0]));
    } else if (!result || spec.scene === 'expedition') {
      const placed = objectPicture(image(supply.sprite), 'cf-placed');
      placed.alt = supply.name + '已放到' + spec.bench;
      this.root.append(pin(placed, spec.positions[0]));
    }
    if (result) showBatch(this.root, spec, result);
    else if (Array.isArray(scene.inputs.labels)) this.root.append(labelBatch(scene.inputs.labels.map(String), spec.empty));
  }

  /** 只有放到本工位的正确位置才保存准备进度。 */
  prepare(spec: Workstation, id: string, scene: Scenario, status: HTMLElement, inspect: () => Promise<boolean | undefined>) {
    this.background(spec);
    this.drag = new AbortController();
    const supply = supplyFor(id, scene.inputs);
    const source = element('button', 'cf-supply');
    source.type = 'button';
    source.setAttribute('aria-label', '拿起' + supply.name);
    const picture = objectPicture(image(supply.sprite), 'scene-piece-picture');
    source.append(picture, element('span', 'cf-piece-name', supply.name));
    if (supply.sprite === 'tag') {
      const labels = scene.inputs.labels;
      const text = Array.isArray(labels) ? labels.length + ' 张' : supply.name;
      source.append(element('span', 'cf-inscription', text));
    }
    let selected = false;
    const cancel = (message: string) => {
      selected = false;
      source.setAttribute('aria-pressed', 'false');
      status.textContent = message;
      status.classList.add('cf-error');
    };
    const place = async (name: string) => {
      if (source.disabled) return;
      if (!selected) return cancel('先拿起' + supply.name + '，再选放置位置。');
      if (!canPlaceSupply(spec, name)) return cancel(name + '不收这件物资。请放到' + spec.bench + '。');
      source.disabled = true;
      status.textContent = '正在放入' + spec.bench + '…';
      if (!await inspect()) {
        source.disabled = false;
        cancel('这次没有保存成功，物件还在手边。请重新放置。');
      }
    };
    const names = [spec.bench, spec.other];
    const targets = names.map((name, i) => pin(button(name, 'cf-target', () => place(name)), spec.positions[i]));
    this.root.append(source, ...targets);
    bindSceneDrag(source, picture, targets, {
      select: keyboard => {
        selected = true;
        source.setAttribute('aria-pressed', 'true');
        status.classList.remove('cf-error');
        status.textContent = '已拿起' + supply.name + '，放到' + spec.bench + '。';
        if (keyboard) targets[0].focus();
      },
      drop: index => place(names[index]), cancel,
    }, this.drag.signal);
  }
}
