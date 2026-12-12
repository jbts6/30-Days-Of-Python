import { element } from '../dom.js';
import type { ChapterMap } from '../shared/world.js';
import { furnitureView } from '../scene-furniture.js';

/** 按设施锚点取景。整张地图与工位使用同一幅画和同一件家具。 */
export function closeup(map: ChapterMap, id: string) {
  const crop = element('div', 'station-landscape');
  const anchor = map.anchors[id];
  const width = 560;
  const x = Math.max(0, Math.min(1200 - width, anchor.x - width / 2));
  const y = Math.max(0, Math.min(900 - width, anchor.y - width / 2));
  const image = element('img', 'station-art');
  image.src = map.art;
  image.alt = '';
  image.draggable = false;
  crop.setAttribute('aria-hidden', 'true');
  Object.assign(crop.style, { left: -100 * x / width + '%', top: -100 * y / width + '%', width: 120000 / width + '%' });
  crop.append(image);
  const prop = map.furniture?.find(item => item.lesson === id);
  if (prop) {
    const furniture = furnitureView(prop);
    Object.assign(furniture.style, { left: prop.x / 12 + '%', top: prop.y / 9 + '%',
      width: prop.width / 12 + '%', height: prop.height / 9 + '%' });
    crop.append(furniture);
  }
  return crop;
}
