import type { FurniturePlacement, MapLandmark } from './shared/world.js';
import { element } from './dom.js';
import { spritePicture } from './scene-objects/sprite-view.js';

/** 家具和课用承接器分别来自共享图集，位置由课程布局决定。 */
export function furnitureView(placement: FurniturePlacement): HTMLElement {
  const node = element('div', 'shared-furniture');
  node.dataset.lesson = placement.lesson;
  node.setAttribute('aria-hidden', 'true');
  Object.assign(node.style, {
    left: placement.x + 'px', top: placement.y + 'px',
    width: placement.width + 'px', height: placement.height + 'px',
  });
  const furniture = spritePicture(placement.art, 'shared-furniture-art');
  const object = spritePicture(placement.object, 'shared-furniture-object');
  object.style.left = placement.surface[0] * 100 + '%';
  object.style.top = placement.surface[1] * 100 + '%';
  node.append(furniture, object);
  return node;
}

/** 共用工位优先显示当前章道具，无任务的旧工位仍保留家具。 */
export function visibleFurniture(placements: FurniturePlacement[], lessons: string[]) {
  const slots = new Map<string | number, FurniturePlacement>();
  for (const placement of placements) {
    const key = placement.slot ?? placement.lesson;
    if (!slots.has(key) || lessons.includes(placement.lesson)) slots.set(key, placement);
  }
  return [...slots.values()];
}

/** 在可行走区域边缘显示提示地点用途的陈设。 */
export function landmarkView(landmark: MapLandmark): HTMLElement {
  const node = element('div', 'map-landmark');
  Object.assign(node.style, {
    left: landmark.x + 'px', top: landmark.y + 'px', width: landmark.width + 'px',
  });
  node.append(spritePicture(landmark.art), element('span', 'map-landmark-label', landmark.label));
  return node;
}

/** 只预加载本章使用到的图片页，不保留跨章解码对象。 */
export function furniturePages(placements: FurniturePlacement[], landmarks: MapLandmark[]): string[] {
  return [...new Set([...placements.flatMap(item => [item.art.url, item.object.url]), ...landmarks.map(item => item.art.url)])];
}
