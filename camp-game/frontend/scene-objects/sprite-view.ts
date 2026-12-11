import type { ImageArt } from '../shared/contracts.js';
import { objectPicture } from '../object-drop.js';

export type SpritePicture = HTMLImageElement | SVGSVGElement;
const SVG = 'http://www.w3.org/2000/svg';

/** 返回实际图片页，供解码缓存与失败重试复用。 */
export function pictureUrl(art: ImageArt): string {
  return typeof art === 'string' ? art : art.url;
}

/** 保持原画布和裁剪偏移，仅显示图集中对应的原生像素区域。 */
export function spritePicture(art: ImageArt, className = ''): SpritePicture {
  if (typeof art === 'string') return objectPicture(art, className);
  const outer = document.createElementNS(SVG, 'svg');
  const crop = document.createElementNS(SVG, 'svg');
  const image = document.createElementNS(SVG, 'image');
  const [x, y, width, height] = art.frame;
  outer.setAttribute('class', className);
  outer.setAttribute('viewBox', `0 0 ${art.sourceSize.join(' ')}`);
  outer.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  outer.setAttribute('aria-hidden', 'true');
  outer.setAttribute('focusable', 'false');
  outer.dataset.sprite = art.id;
  outer.style.aspectRatio = art.sourceSize.join(' / ');
  if (art.anchor) {
    outer.style.setProperty('transform-box', 'view-box');
    outer.style.setProperty('transform-origin', `${art.anchor[0] * 100}% ${art.anchor[1] * 100}%`);
  }
  crop.setAttribute('x', String(art.offset[0]));
  crop.setAttribute('y', String(art.offset[1]));
  crop.setAttribute('width', String(width));
  crop.setAttribute('height', String(height));
  crop.setAttribute('viewBox', `${x} ${y} ${width} ${height}`);
  crop.style.overflow = 'hidden';
  image.setAttribute('href', art.url);
  image.setAttribute('width', String(art.pageSize[0]));
  image.setAttribute('height', String(art.pageSize[1]));
  crop.append(image);
  outer.append(crop);
  return outer;
}
