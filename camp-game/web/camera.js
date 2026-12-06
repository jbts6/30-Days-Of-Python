/** 镜头统一管理视口、世界坐标与平移缩放。 */
export class MapCamera {
  constructor(viewport, world) {
    this.viewport = viewport;
    this.world = world;
    this.center = { x: 600, y: 570 };
    this.zoom = 1.6;
    this.tracking = true;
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
    this.scale = Math.min(this.width / 1200, this.height / 900) * this.zoom;
    for (const [axis, size, limit] of [['x', this.width, 1200], ['y', this.height, 900]]) {
      const half = size / this.scale / 2;
      const maxCenter = limit - half + (axis === 'y' && this.zoom > 1 ? 130 : 0);
      this.center[axis] = half >= limit / 2 ? limit / 2 : Math.max(half, Math.min(maxCenter, this.center[axis]));
    }
    this.offset = { x: this.width / 2 - this.center.x * this.scale, y: this.height / 2 - this.center.y * this.scale };
    this.world.style.transform = 'translate(' + this.offset.x + 'px,' + this.offset.y + 'px) scale(' + this.scale + ')';
    this.viewport.dataset.tracking = String(this.tracking);
    this.viewport.dataset.overview = String(this.zoom === 1);
    this.world.style.setProperty('--label-scale', Math.max(1, 0.95 / this.scale));
    document.getElementById('follow-robot').setAttribute('aria-pressed', String(this.tracking));
    document.getElementById('map-overview').setAttribute('aria-pressed', String(this.zoom === 1));
    document.getElementById('zoom-out').disabled = this.zoom <= 1;
    document.getElementById('zoom-in').disabled = this.zoom >= 2.8;
  }
  track(point) {
    this.focus = { ...point };
    if (!this.tracking) return;
    this.center = { ...point };
    this.draw();
  }
  follow() {
    this.tracking = true;
    this.zoom = Math.max(1.6, this.zoom);
    if (this.focus) this.center = { ...this.focus };
    this.draw();
  }
  overview() {
    this.tracking = false;
    this.zoom = 1;
    this.center = { x: 600, y: 450 };
    this.draw();
  }
  zoomBy(factor) {
    this.zoom = Math.max(1, Math.min(2.8, this.zoom * factor));
    this.draw();
  }
  panBy(dx, dy) {
    this.tracking = false;
    this.center.x -= dx / this.scale;
    this.center.y -= dy / this.scale;
    this.draw();
  }
  toWorld(clientX, clientY) {
    const box = this.viewport.getBoundingClientRect();
    return { x: (clientX - box.left - this.offset.x) / this.scale, y: (clientY - box.top - this.offset.y) / this.scale };
  }
}
