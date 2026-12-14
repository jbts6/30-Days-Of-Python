import type { Point } from './shared/world.js';
import type { MapCamera } from './camera.js';
type Arrival = (isCurrent: () => boolean) => unknown;
/** 小灯只有表现状态，学习进度始终由服务维护。 */
import { $ } from './dom.js';
import { FACILITY_POINTS, findPath, advanceAlong } from './navigation.js';

const WALK_PIXELS_PER_SECOND = 165;
const DORMANT_POSITION = { x: 365, y: 583 };

export class WalkingCompanion {
  camera;
  node;
  position;
  route: Point[];
  frame;
  awake;
  speedMultiplier;
  command;
  generation: string | null;
  reducedMotion;
  destination!: Point;
  label = '';
  onArrival: Arrival | null = null;
  previousTime: number | null = null;

  constructor(camera: MapCamera) {
    this.camera = camera;
    this.node = $('walking-robot');
    this.position = { ...DORMANT_POSITION };
    this.route = [];
    this.frame = 0;
    this.awake = false;
    this.speedMultiplier = 1;
    this.command = 0;
    this.generation = null;
    this.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion.addEventListener('change', () => { if (this.reducedMotion.matches && this.route.length) this.arriveImmediately(); });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && this.route.length && !this.frame) this.schedule();
    });
  }
  restore(awake: boolean, selected: string, generation: string, start = DORMANT_POSITION, sameScene = false) {
    if (this.generation === generation && this.awake === awake) return;
    const stayInPlace = sameScene && this.awake === awake;
    this.stop();
    this.generation = generation;
    this.awake = awake;
    const useStart = ['floor', 'trail'].includes($('map-stage').dataset.navigation || '');
    if (!stayInPlace) this.position = { ...(awake && !useStart ? FACILITY_POINTS[selected] || start : start) };
    this.node.classList.toggle('dormant', !awake);
    $('follow-robot').disabled = !awake;
    this.status(awake ? '小灯准备好了。' : '小灯还在工作台上。先给它装上电池吧。');
    this.paint();
  }
  status(message: string) { $('walk-status').textContent = message; }
  goTo(point: Point, label = '小路上', onArrival: Arrival | null = null) {
    if (!this.awake) return;
    const visible = this.node.getClientRects().length > 0;
    this.stop();
    this.label = label;
    this.onArrival = onArrival;
    if (!visible) {
      this.destination = point;
      return this.arriveImmediately();
    }
    this.route = findPath(this.position, point);
    this.destination = this.route.at(-1) || { ...this.position };
    if (this.reducedMotion.matches || !this.route.length) return this.arriveImmediately();
    this.status('小灯正前往' + label + '。');
    this.node.classList.add('walking');
    this.markRoute();
    this.schedule();
  }
  schedule() {
    this.previousTime = null;
    this.frame = requestAnimationFrame(time => this.tick(time));
  }
  tick(time: number) {
    this.frame = 0;
    if (document.hidden) { this.previousTime = null; return; }
    const elapsed = this.previousTime === null ? 0 : Math.min((time - this.previousTime) / 1000, 0.05);
    this.previousTime = time;
    const next = advanceAlong(this.position, this.route, elapsed * WALK_PIXELS_PER_SECOND * this.speedMultiplier);
    const dx = next.position.x - this.position.x;
    if (Math.abs(dx) > 0.01) this.node.classList.toggle('facing-left', dx < 0);
    this.position = next.position;
    this.route = next.remaining;
    this.paint();
    if (!this.route.length) return this.finish();
    this.frame = requestAnimationFrame(nextTime => this.tick(nextTime));
  }
  paint() {
    this.node.style.left = this.position.x + 'px';
    this.node.style.top = this.position.y + 'px';
    this.node.dataset.x = this.position.x.toFixed(2);
    this.node.dataset.y = this.position.y.toFixed(2);
    this.camera.track(this.position);
  }
  markRoute() {
    const points = [this.position, ...this.route];
    $('walking-route').setAttribute('d', points.map((p, i) => (i ? 'L' : 'M') + p.x + ' ' + p.y).join(' '));
    $('walk-destination').style.left = this.destination.x + 'px';
    $('walk-destination').style.top = this.destination.y + 'px';
    $('walk-destination').hidden = false;
  }
  arriveImmediately() {
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.position = { ...this.destination };
    this.paint();
    this.finish();
  }
  finish() {
    const callback = this.onArrival;
    this.stop();
    this.status('小灯到了' + this.label + '。');
    const arrivedCommand = this.command;
    callback?.(() => this.command === arrivedCommand);
  }
  stop(announce = false) {
    this.command++;
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.route = [];
    this.onArrival = null;
    this.node.classList.remove('walking');
    $('walk-destination').hidden = true;
    $('walking-route').setAttribute('d', '');
    if (announce) this.status('小灯停下来等你。');
  }
}
