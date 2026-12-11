import type { Point } from './shared/world.js';
import { $ } from './dom.js';
/** 镜头统一管理视口、世界坐标与平移缩放。 */
export class MapCamera {
  viewport;
  world;
  center;
  zoom;
  tracking;
  focus: Point | null;
  width;
  height;
  scale;
  observer;
  offset!: Point;
  private beforeFrame?: { zoom: number; tracking: boolean };

  constructor(viewport: HTMLElement, world: HTMLElement) {
    this.viewport = viewport;
    this.world = world;
    this.center = { x: 600, y: 450 };
    this.zoom = 1;
    this.tracking = false;
    this.focus = null;
    this.width = 1;
    this.height = 1;
    this.scale = 1;
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(viewport);
    this.resize();
  }
  resize() {
    if (!this.viewport.clientWidth || !this.viewport.clientHeight) return;
    this.width = this.viewport.clientWidth;
    this.height = this.viewport.clientHeight;
    this.draw();
  }
  draw() {
    const zoom = this.zoom;
    const overview = zoom === 1 && !this.tracking;
    const availableHeight = overview ? Math.max(1, this.height - 24) : this.height;
    const fit = Math.min(this.width / 1200, availableHeight / 900);
    this.scale = fit * zoom;
    const target = this.tracking && this.focus ? this.focus : this.center;
    const center = { ...target };
    for (const [axis, size, limit] of [['x', this.width, 1200], ['y', this.height, 900]] as const) {
      const half = size / this.scale / 2;
      const extraGround = axis === 'y' && zoom > 1 && !this.tracking ? 130 : 0;
      const maxCenter = limit - half + extraGround;
      center[axis] = half >= limit / 2 ? limit / 2 : Math.max(half, Math.min(maxCenter, target[axis]));
    }
    this.center = center;
    this.offset = { x: this.width / 2 - this.center.x * this.scale, y: this.height / 2 - this.center.y * this.scale };
    this.world.style.transform = 'translate(' + this.offset.x + 'px,' + this.offset.y + 'px) scale(' + this.scale + ')';
    this.viewport.dataset.tracking = String(this.tracking);
    this.viewport.dataset.overview = String(overview);
    this.world.style.setProperty('--label-scale', String(Math.max(1, 0.95 / this.scale)));
    $('follow-robot').setAttribute('aria-pressed', String(this.tracking));
    $('map-overview').setAttribute('aria-pressed', String(overview));
    $('zoom-out').disabled = zoom <= 1;
    $('zoom-in').disabled = zoom >= 2.8;
  }
  track(point: Point) {
    this.focus = { ...point };
    if (this.tracking) this.draw();
  }
  follow() {
    this.beforeFrame = undefined;
    this.tracking = true;
    this.zoom = Math.max(1.6, this.zoom);
    this.draw();
  }

  overview() {
    this.beforeFrame = undefined;
    this.tracking = false;
    this.zoom = 1;
    this.center = { x: 600, y: 450 };
    this.draw();
  }
  /** 换地图后保留镜头模式，重新从新地图中心或小灯位置取景。 */
  changeScene() {
    if (this.beforeFrame) {
      this.zoom = this.beforeFrame.zoom;
      this.tracking = this.beforeFrame.tracking;
      this.beforeFrame = undefined;
    }
    this.focus = null;
    this.center = { x: 600, y: 450 };
    this.draw();
  }

  /** 为近距离地图操作定位镜头。 */
  frame(point: Point, zoom: number) {
    this.beforeFrame ??= { zoom: this.zoom, tracking: this.tracking };
    this.tracking = false;
    this.center = point;
    this.zoom = zoom;
    this.resize();
  }

  zoomBy(factor: number) {
    this.beforeFrame = undefined;
    this.zoom = Math.max(1, Math.min(2.8, this.zoom * factor));
    if (this.zoom === 1) return this.overview();
    this.draw();
  }
  panBy(dx: number, dy: number) {
    this.beforeFrame = undefined;
    this.tracking = false;
    this.center.x -= dx / this.scale;
    this.center.y -= dy / this.scale;
    this.draw();
  }
  toWorld(clientX: number, clientY: number) {
    const box = this.viewport.getBoundingClientRect();
    return { x: (clientX - box.left - this.offset.x) / this.scale, y: (clientY - box.top - this.offset.y) / this.scale };
  }
}
