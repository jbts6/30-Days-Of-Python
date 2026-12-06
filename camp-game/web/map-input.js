/** 地图输入只在场景内部处理，不占用代码编辑器的按键。 */
import { toast } from './dom.js';
import { projectToPath } from './navigation.js';
export class MapInput {
  constructor(viewport, camera, companion) {
    this.viewport = viewport;
    this.camera = camera;
    this.companion = companion;
    this.gesture = null;
    viewport.addEventListener('pointerdown', event => this.start(event));
    viewport.addEventListener('pointermove', event => this.move(event));
    viewport.addEventListener('pointerup', event => this.end(event));
    viewport.addEventListener('pointercancel', () => this.cancel());
    viewport.addEventListener('lostpointercapture', () => this.cancel());
    viewport.addEventListener('keydown', event => this.key(event));
    document.getElementById('zoom-in').addEventListener('click', () => camera.zoomBy(1.25));
    document.getElementById('zoom-out').addEventListener('click', () => camera.zoomBy(0.8));
    document.getElementById('map-overview').addEventListener('click', () => camera.overview());
    document.getElementById('follow-robot').addEventListener('click', () => camera.follow());
  }
  start(event) {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
    this.gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY, dragged: false };
    this.viewport.setPointerCapture(event.pointerId);
    this.viewport.focus({ preventScroll: true });
  }
  move(event) {
    const gesture = this.gesture;
    if (!gesture || event.pointerId !== gesture.id) return;
    if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 7) gesture.dragged = true;
    if (!gesture.dragged) return;
    this.camera.panBy(event.clientX - gesture.lastX, event.clientY - gesture.lastY);
    this.viewport.classList.add('dragging');
    gesture.lastX = event.clientX;
    gesture.lastY = event.clientY;
  }
  end(event) {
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
  walk(point) {
    if (!this.companion.awake) return toast('先叫醒工作台上的小灯，它就能陪你散步了。');
    const target = projectToPath(point);
    if (target.distance > 90) return toast('那里还没有小路。试着点一段路面，或点设施前往。');
    this.companion.goTo(target.point);
  }
  key(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.companion.stop(true);
      return;
    }
    if (event.target.closest('button')) return;
    const delta = { ArrowLeft: [-90, 0], ArrowRight: [90, 0], ArrowUp: [0, -90], ArrowDown: [0, 90] }[event.key];
    if (!delta) return;
    event.preventDefault();
    this.walk({ x: this.companion.position.x + delta[0], y: this.companion.position.y + delta[1] });
  }
}
