import { bindSceneDrag } from './scene-objects/gestures.js';
import { dropPreview } from './scene-objects/drop-preview.js';

/** 维修和装箱保留单击直接放入，同时使用与工位相同的整框预览。 */
export function bindObjectDrop(source: HTMLButtonElement, picture: HTMLImageElement, target: HTMLElement,
  place: () => void, feedback: (text: string, error: boolean) => void, slots = [target]) {
  const reason = (index: number) => target === slots[index] ? '' : '位置不对，请放到' + target.querySelector('strong')?.textContent + '。';
  bindSceneDrag(source, picture, slots, {
    ...dropPreview(slots, picture, reason, feedback),
    select: place,
    start: () => feedback('已拿起，拖到框内再松手。', false),
    drop: index => {
      const message = reason(index);
      if (message) feedback(message, true);
      else place();
    },
    cancel: message => feedback(message, true),
  }, new AbortController().signal);
}

/** 创建拖放用的物件图，避免与浏览器自带的图像拖动冲突。 */
export function objectPicture(url: string, className = "") {
  const img = document.createElement("img");
  Object.assign(img, { src: url, className, alt: "", draggable: false });
  return img;
}
