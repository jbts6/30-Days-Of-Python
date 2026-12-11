import type { SceneObjectSpec, SaveSnapshot } from '../shared/contracts.js';
/** 当前设施的物件准备状态只取自服务返回的安装记录。 */
export function objectProgress(spec: SceneObjectSpec, save: Pick<SaveSnapshot, 'installed'>) {
  const installed = new Set(save?.installed || []);
  return spec.items.map(item => installed.has(spec.lesson + ':' + item.id));
}

/** 为错误操作提供具体指引；服务端仍会重新校验。 */
export function placementProblem(spec: SceneObjectSpec, placed: boolean[], item: number | null, slot: number) {
  const piece = item === null ? undefined : spec.items[item];
  if (!piece || item === null) return '先选择手边的一件物品。';
  if (placed[item]) return '这件物品已经放好了。';
  if (piece.slot !== slot) return piece.label + '应放到“' + spec.slots[piece.slot] + '”。';
  if (spec.mode === 'sequence' && placed.slice(0, item).some(done => !done)) {
    return '先放入“' + spec.items[placed.indexOf(false)].label + '”，再接下一件。';
  }
  return '';
}

/** 按屏幕矩形检测落点，适应相机缩放和拖动。 */
export function targetAt(rects: Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom'>[], x: number, y: number) {
  return rects.findIndex(rect => x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom);
}

/** 将旋钮的水平拖动量化到公开刻度，每五像素一格。 */
export function dialValue(initial: number, movement: number, min: number, max: number) {
  return Math.max(min, Math.min(max, Math.round(initial + movement / 5)));
}
