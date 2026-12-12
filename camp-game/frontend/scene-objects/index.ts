import { pictureUrl } from './sprite-view.js';
import type { Action, ActionHandler, Catalog, Chapter, SaveSnapshot, SceneObjectSpec, SelectHandler } from '../shared/contracts.js';
import type { ChapterMap, Point } from '../shared/world.js';
import { $, button, element } from '../dom.js';
import { lessonOpen } from '../chapters/registry.js';
import { objectProgress, placementProblem } from './rules.js';
import { calibration, pieces, station, workbench } from './view.js';

/** 管理当前章的物件层、手势寿命和服务确认后的反馈。 */
export class SceneObjects {
  action;
  program;
  focus;
  layer;
  readyImages;
  active: string | null;
  session;
  busy;
  specs: SceneObjectSpec[] = [];
  key: string | null = null;
  selected: number | null = null;
  failedSave = false;
  dock: HTMLElement | null = null;
  abort?: AbortController;
  restoreFocus = false;
  save!: SaveSnapshot;
  catalog!: Catalog;
  chapter!: Chapter;
  map!: ChapterMap;

  constructor(action: ActionHandler, program: SelectHandler, focus: (point: Point) => void) {
    this.action = action;
    this.program = program;
    this.focus = focus;
    this.layer = element('div', 'scene-object-layer');

    this.readyImages = new Set<string>();
    this.active = null;
    this.session = '';
    this.busy = false;
  }

  sync(save: SaveSnapshot, current: string, catalog: Catalog, chapter: Chapter, map: ChapterMap) {
    const session = save.generation + ':' + chapter.id;
    if (session !== this.session) {
      this.close(false);
      this.readyImages.clear();
    }
    this.session = session;
    Object.assign(this, { save, catalog, chapter, map });
    this.specs = chapter.ids.map(id => catalog[id]?.scene_object).filter((spec): spec is SceneObjectSpec => !!spec);
    this.layer.hidden = !this.specs.length;
    $('map-stage').classList.toggle('has-continuation-objects', !!this.specs.length);
    const key = JSON.stringify([session, save.installed, save.completed, this.active]);
    if (key === this.key) return;
    this.key = key;
    this.draw();
  }

  open(id: string) {
    const spec = this.catalog?.[id]?.scene_object;
    if (!spec || spec.chapter !== this.chapter.id) return false;
    if (!lessonOpen(this.save, this.catalog, id)) return false;
    if (this.catalog[id].learning_play) {
      this.close(false);
      this.program(id);
      return true;
    }
    this.active = id;
    this.selected = null;
    this.failedSave = false;
    this.key = null;
    this.focus(this.map.anchors[id]);
    this.draw();
    this.dock?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    return true;
  }

  close(restoreFocus = true) {
    this.abort?.abort();
    this.dock?.remove();
    this.dock = null;
    $('game').removeAttribute('data-object-focus');
    const previous = this.active;
    this.active = null;
    this.selected = null;
    this.key = null;
    $('map-stage').classList.remove('objects-working');
    if (this.specs) this.drawStations();
    if (restoreFocus) document.querySelector<HTMLElement>('[data-facility="' + previous + '"]')?.focus({ preventScroll: true });
  }

  drawStations() {
    document.querySelectorAll<HTMLElement>('.shared-furniture').forEach(node => {
      node.classList.toggle('is-active', node.dataset.lesson === this.active);
    });
    this.layer.replaceChildren(...this.specs.filter(spec => spec.lesson === this.active).map(spec => {
      const node = station(spec, this.save, slot => this.place(this.selected, slot));
      const locked = !lessonOpen(this.save, this.catalog, spec.lesson);
      node.classList.toggle('scene-station-locked', locked);
      node.querySelectorAll('button').forEach(control => { control.disabled = locked || this.busy || node.classList.contains('scene-prepared') || spec.mode === 'dial'; });
      return node;
    }));
  }

  draw() {
    this.abort?.abort();
    this.abort = new AbortController();
    this.dock?.remove();
    this.drawStations();
    $('map-stage').classList.toggle('objects-working', !!this.active);
    if (!this.active) return;
    const spec = this.catalog[this.active].scene_object;
    if (!spec) return;
    const placed = objectProgress(spec, this.save);
    const active = this.active;
    this.dock = workbench(spec, placed, this.map, this.layer, {
      close: () => this.close(), program: () => { this.close(false); this.program(active); },
      reset: () => this.submit({ type: 'scene_reset', target: active }),
    });
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'keydown']) {
      this.dock.addEventListener(type, event => {
        event.stopPropagation();
        if (event instanceof KeyboardEvent && event.key === 'Escape' && !event.defaultPrevented) this.close();
      }, { signal: this.abort.signal });
    }
    $('game').setAttribute('data-object-focus', '');
    $('game').append(this.dock);
    this.load(spec, placed, this.abort.signal);
  }

  async load(spec: SceneObjectSpec, placed: boolean[], signal: AbortSignal) {
    try {
      await Promise.all([...new Set([spec.sourceArt, spec.targetArt].map(pictureUrl))].map(async url => {
        if (this.readyImages.has(url)) return;
        const image = new Image();
        image.src = url;
        await image.decode();
        this.readyImages.add(url);
      }));
      if (signal.aborted) return;
      this.fill(spec, placed, signal);
    } catch {
      if (signal.aborted) return;
      this.feedback('物件图暂时加载不到，请重试。', true);
      this.dock?.querySelector('[data-object-body]')?.replaceChildren(
        button('重新加载物件图', 'scene-image-retry', () => this.load(spec, placed, signal)));
    }
  }

  fill(spec: SceneObjectSpec, placed: boolean[], signal: AbortSignal) {
    const targets = [...this.layer.querySelectorAll<HTMLButtonElement>('[data-object-station="' + spec.lesson + '"] > button')];
    const body = spec.mode === 'dial'
      ? calibration(spec, placed.every(Boolean), { confirm: value => this.place(0, 0, value) }, signal)
      : pieces(spec, placed, targets, {
        select: (index, keyboard) => this.select(index, keyboard, targets),
        place: (index, slot) => this.place(index, slot),
        feedback: (text, error) => this.feedback(text, error),
        cancel: message => {
          this.selected = null;
          this.dock?.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed', 'false');
          this.feedback(message, true);
        },
      }, signal);
    this.dock?.querySelector('[data-object-body]')?.replaceChildren(body);
    const setting = spec.dial ? spec.dial.label + ' ' + spec.dial.goal + ' ' + spec.dial.unit + '已保存，可在编程时查看。' : '准备好了。点「开始编程」试一试。';
    this.feedback(this.failedSave ? '物件尚未保存，请重新放置或确认刻度。' : placed.every(Boolean) ? setting
      : spec.mode === 'dial' ? '拖动旋钮，或用刻度条和方向键调节。'
        : '可以直接拖动，也可以先点物件，再点要放的位置。', this.failedSave);
    if (this.restoreFocus) {
      const next = body.querySelector<HTMLButtonElement>('.scene-piece:not(:disabled), .scene-knob:not(:disabled)')
        || this.dock?.querySelector<HTMLButtonElement>('.scene-start-program');
      next?.focus({ preventScroll: true });
      this.restoreFocus = false;
    }
  }

  select(index: number, keyboard: boolean, targets: HTMLElement[]) {
    const spec = this.active && this.catalog[this.active].scene_object;
    if (!spec) return;
    this.selected = index;
    this.dock?.querySelectorAll('[data-scene-item]').forEach((node, i) => node.setAttribute('aria-pressed', String(i === index)));
    this.feedback('已拿起“' + spec.items[index].label + '”，请选择承接位置。');
    if (keyboard) targets[0]?.focus({ preventScroll: true });
  }

  feedback(text: string, error = false) {
    const status = this.dock?.querySelector('#scene-object-feedback');
    if (!status) return;
    status.textContent = text;
    status.classList.toggle('scene-object-error', error);
  }

  async place(item: number | null, slot: number, value?: number) {
    if (!this.active || this.busy) return;
    const spec = this.catalog[this.active].scene_object;
    if (!spec) return;
    const problem = placementProblem(spec, objectProgress(spec, this.save), item, slot);
    if (problem || item === null) return this.feedback(problem, true);
    if (spec.mode === 'dial' && value !== spec.dial.goal) {
      return this.feedback('还未对齐：' + spec.dial.label + '需要 ' + spec.dial.goal + ' ' + spec.dial.unit + '。', true);
    }
    const action: Action = { type: 'scene_object', target: this.active, item, slot };
    if (spec.mode === 'dial') action.value = value;
    await this.submit(action);
  }

  async submit(action: Action) {
    if (this.busy) return;
    const session = this.session;
    const restoreFocus = this.dock?.contains(document.activeElement) || this.layer.contains(document.activeElement);
    this.failedSave = false;
    this.busy = true;
    this.dock?.setAttribute('aria-busy', 'true');
    this.dock?.querySelectorAll<HTMLButtonElement | HTMLInputElement>('button:not(.scene-object-close),input').forEach(node => { node.disabled = true; });
    this.feedback('正在保存物件状态…');
    const ok = await this.action(action);
    this.busy = false;
    if (session !== this.session || action.target !== this.active) {
      this.drawStations();
      return;
    }
    this.failedSave = !ok;
    this.restoreFocus = restoreFocus;
    this.selected = null;
    this.draw();
  }
}
