import type { Point } from './shared/world.js';
import type { MapCamera } from './camera.js';
import type { WalkingCompanion } from './companion.js';
/** 地图输入只在场景内部处理，不占用代码编辑器的按键。 */
import { $, requiredNode, toast } from './dom.js';
import { groundTarget } from './navigation.js';
export class MapInput {
  viewport;
  camera;
  companion;
  gesture: { id: number; x: number; y: number; lastX: number; lastY: number; dragged: boolean } | null;

  constructor(viewport: HTMLElement, camera: MapCamera, companion: WalkingCompanion) {
    this.viewport = viewport;
    this.camera = camera;
    this.companion = companion;
    this.gesture = null;
    viewport.addEventListener('pointerdown', event => this.start(event));
    viewport.addEventListener('pointermove', event => this.move(event));
    viewport.addEventListener('pointerleave', () => viewport.classList.remove('over-ground'));
    viewport.addEventListener('pointerup', event => this.end(event));
    viewport.addEventListener('pointercancel', () => this.cancel());
    viewport.addEventListener('lostpointercapture', () => this.cancel());
    viewport.addEventListener('keydown', event => this.key(event));
    $('zoom-in').addEventListener('click', () => camera.zoomBy(1.25));
    $('zoom-out').addEventListener('click', () => camera.zoomBy(0.8));
    $('map-overview').addEventListener('click', () => camera.overview());
    $('follow-robot').addEventListener('click', () => camera.follow());
    const speedButton = $('walk-speed');
    const speedLabel = requiredNode(speedButton, 'span');
    speedButton.addEventListener('click', () => {
      const fast = companion.speedMultiplier === 1;
      companion.speedMultiplier = fast ? 2 : 1;
      speedLabel.textContent = companion.speedMultiplier + '×';
      speedButton.setAttribute('aria-pressed', String(fast));
    });
  }
  start(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element) || event.target.closest('button,input,.scene-object-dock,[data-supply-unit],[data-supply-count]')) return;
    this.gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY, dragged: false };
    this.viewport.setPointerCapture(event.pointerId);
    this.viewport.focus({ preventScroll: true });
  }
  move(event: PointerEvent) {
    const gesture = this.gesture;
    if (!gesture && this.viewport.dataset.navigation === 'floor' && event.pointerType === 'mouse') {
      const canWalk = !!groundTarget(this.camera.toWorld(event.clientX, event.clientY));
      this.viewport.classList.toggle('over-ground', canWalk);
    }
    if (!gesture || event.pointerId !== gesture.id) return;
    if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 7) gesture.dragged = true;
    if (!gesture.dragged) return;
    this.camera.panBy(event.clientX - gesture.lastX, event.clientY - gesture.lastY);
    this.viewport.classList.add('dragging');
    gesture.lastX = event.clientX;
    gesture.lastY = event.clientY;
  }
  end(event: PointerEvent) {
    const gesture = this.gesture;
    if (!gesture || event.pointerId !== gesture.id) return;
    const dragged = gesture.dragged;
    this.cancel();
    if (this.viewport.hasPointerCapture(event.pointerId)) this.viewport.releasePointerCapture(event.pointerId);
    if (!dragged) this.walk(this.camera.toWorld(event.clientX, event.clientY));
  }
  cancel() {
    this.gesture = null;
    this.viewport.classList.remove('dragging');
  }
  walk(point: Point) {
    if (!this.companion.awake) return toast('先叫醒工作台上的小灯，它就能陪你散步了。');
    const mode = this.viewport.dataset.navigation;
    const target = groundTarget(point, mode === 'trail' ? 28 : 90);
    if (!target) return toast(mode === 'floor' ? '这里不能落脚。请点轮廓内的地面。' : '请点小路，或直接点设施前往。');
    this.companion.goTo(target, mode === 'floor' ? '选中的地面' : '小路上');
  }
  key(event: KeyboardEvent) {
    if (!(event.target instanceof Element) || event.target.closest('.scene-object-dock,.scene-station')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.companion.stop(true);
      return;
    }
    if (!(event.target instanceof Element) || event.target.closest('button')) return;
    const delta = { ArrowLeft: [-90, 0], ArrowRight: [90, 0], ArrowUp: [0, -90], ArrowDown: [0, 90] }[event.key];
    if (!delta) return;
    event.preventDefault();
    this.walk({ x: this.companion.position.x + delta[0], y: this.companion.position.y + delta[1] });
  }
}
