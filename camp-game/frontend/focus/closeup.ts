import { button, element } from '../dom.js';
import type { ChapterMap } from '../shared/world.js';
import { furnitureView } from '../scene-furniture.js';

/** 按设施锚点取景。整张地图与工位使用同一幅画和同一件家具。 */
export function closeup(map: ChapterMap, id: string) {
  const crop = element('div', 'station-landscape');
  const anchor = map.anchors[id];
  const width = 560;
  const x = Math.max(0, Math.min(1200 - width, anchor.x - width / 2));
  // 图像等比缩放，纵向位置需按图宽换算，再按当前窗口高度限制取景边界。
  const verticalCenter = 100 * (id === 'forest_battle' ? 275 : anchor.y) / width;
  const height = 100 * 900 / width;
  const image = element('img', 'station-art');
  image.addEventListener('error', () => {
    const retry = button('重新加载近景', 'cf-retry', () => { retry.remove(); image.src = map.art; });
    crop.parentElement?.append(retry);
  });
  image.src = map.art;
  image.alt = '';
  image.draggable = false;
  crop.setAttribute('aria-hidden', 'true');
  Object.assign(crop.style, {
    left: -100 * x / width + '%', width: 100 * 1200 / width + '%',
    top: `clamp(100% - ${height}cqw, 50% - ${verticalCenter}cqw, 0px)`,
  });
  crop.append(image);
  // 早期章节的设施是独立透明图层；近景与全景共用同一幅前景。
  if (map.foreground) {
    const foreground = element('img', 'station-art');
    foreground.src = map.foreground;
    foreground.alt = '';
    foreground.draggable = false;
    crop.append(foreground);
  }
  const prop = map.furniture?.find(item => item.lesson === id);
  if (prop) {
    const furniture = furnitureView(prop);
    Object.assign(furniture.style, { left: prop.x / 12 + '%', top: prop.y / 9 + '%',
      width: prop.width / 12 + '%', height: prop.height / 9 + '%' });
    crop.append(furniture);
  }
  return crop;
}
