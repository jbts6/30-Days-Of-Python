import type { ActionHandler, Chapter, Catalog, SaveSnapshot, SelectHandler } from './shared/contracts.js';
import type { ChapterMap } from './shared/world.js';
/** 场景和地图热点只反映服务确认的章节状态。 */
import { $, requiredNode, element, button, toast } from './dom.js';
import { MapCamera } from './camera.js';
import { WalkingCompanion } from './companion.js';
import { MapInput } from './map-input.js';
import { setNavigation } from './navigation.js';
import { walkOverlay } from './walk-overlay.js';
import { chapters, chapterFor, chapterTarget, lessonNumber, lessonOpen } from './chapters/registry.js';
import { availableScenes, homeward, maps } from './chapters/maps.js';
import { inspectCampSign, mountScene, prepareScene, StoryEncounters } from './scene-props.js';
import { Wardrobe } from './wardrobe.js';
import { SceneObjects } from './scene-objects/index.js';
import { visibleFurniture } from './scene-furniture.js';

export class CampMap {
  onSelect;
  browseChapter;
  camera;
  walker;
  encounters;
  input;
  wardrobe;
  objects;
  chapter: string | null;
  lastHotspot: HTMLButtonElement | null;
  replayResolve: (() => void) | null = null;
  save!: SaveSnapshot;
  catalog!: Catalog;

  constructor(onSelect: (id: string, isCurrent?: () => boolean) => void | Promise<void>, browseChapter: SelectHandler | null, action: ActionHandler) {
    this.onSelect = onSelect;
    this.browseChapter = browseChapter;
    this.camera = new MapCamera($('map-stage'), $('map-world'));
    this.walker = new WalkingCompanion(this.camera);
    this.encounters = new StoryEncounters(this.walker, id => this.visit(id));
    this.input = new MapInput($('map-stage'), this.camera, this.walker);
    this.wardrobe = new Wardrobe();
    this.objects = new SceneObjects(action, id => this.onSelect(id), point => {
      this.walker.stop();
      this.closePanel();
      this.camera.frame({ x: point.x, y: point.y + 105 }, 1.2);
    });
    $('camp-sign-read').addEventListener('click', inspectCampSign);
    document.getElementById('onboarding-start')?.addEventListener('click', () => {
      document.getElementById('onboarding-dialog')?.addEventListener('close', () => this.showFirstWorkbench(), { once: true });
    });
    this.chapter = null;
    this.lastHotspot = null;
  }
  private showFirstWorkbench() {
    if (this.chapter !== 'camp' || !this.save || this.save.completed.includes('robot')) return;
    const entry = $('map-hotspots').querySelector<HTMLButtonElement>('[data-facility="robot"]');
    if (!entry) return;
    entry.focus({ preventScroll: true });
    entry.classList.add('onboarding-highlight');
    setTimeout(() => entry.classList.remove('onboarding-highlight'), 1800);
  }
  visit(target: string) {
    let id: string | undefined = target;
    if (!this.save) return toast('正在连接营地，请稍等。');
    const chapter = chapterFor(id);
    if (chapter && chapter.id !== this.chapter && this.browseChapter) return this.browseChapter(chapter.id);
    if (id === chapter?.id) id = chapterTarget(chapter, this.save, this.catalog);
    if (!id) return toast('先完成前面的设施，再来这里探索。');
    if (!lessonOpen(this.save, this.catalog, id)) return toast(this.lockedLabel(id));
    if (this.objects.open(id)) return;
    if (chapterFor(id).id !== this.chapter || !this.walker.awake) return this.onSelect(id);
    const map = maps[this.chapter];
    this.walker.goTo(map.points[id], map.names[id], isCurrent => this.onSelect(id, isCurrent));
  }
  prepare(chapter: Chapter) {
    const map = maps[chapter.id];
    if (this.chapter === chapter.id) return Promise.resolve();
    return prepareScene(chapter.id, map.art, visibleFurniture(map.furniture || [], chapter.ids), map.landmarks);
  }
  mount(chapter: Chapter) {
    this.replayResolve?.();
    this.replayResolve = null;
    this.walker.stop();
    this.chapter = chapter.id;
    this.lastHotspot = null;
    const map = maps[chapter.id];
    setNavigation(map.points, map.nodes, map.edges, map.floor);
    const furniture = visibleFurniture(map.furniture || [], chapter.ids);
    mountScene(chapter.id, map.art, id => this.visit(id), () => this.wardrobe.open(), furniture, map.landmarks);
    $('map-stage').dataset.chapter = chapter.id;
    $('map-stage').dataset.navigation = map.floor ? 'floor'
      : map.art.startsWith('/assets/continuation/') ? 'trail' : 'path';
    $('map-stage').classList.remove('over-ground');
    $('walk-help').textContent = map.floor
      ? '亮色轮廓内可自由走动 · 点设施操作 · 点场景微光看对白 · 拖动查看边缘 · 方向键移动，Esc 停下'
      : '点小路走动 · 点设施操作 · 点场景微光看对白 · 拖动地图 · 方向键移动，Esc 停下';
    $('map-stage').setAttribute('aria-label', map.place + ' · 可探索地图');
    $('map-effects').setAttribute('aria-hidden', String(chapter.id !== 'supply'));
    $('map-effects').innerHTML = map.overlay + walkOverlay(map);
    $('map-hotspots').replaceChildren(...chapter.ids.map(id => {
      const anchor = map.anchors[id];
      const arrival = map.points[id];
      const hotspot = button('', 'hotspot', () => { this.lastHotspot = hotspot; this.visit(id); });
      hotspot.dataset.facility = id;
      hotspot.style.left = anchor.x + 'px';
      // 给停在设施前的小灯留出头顶空间，不改变路线和近景的取景中心。
      const aboveLamp = Math.abs(anchor.x - arrival.x) < 82 && anchor.y <= arrival.y;
      hotspot.style.top = (aboveLamp ? Math.min(anchor.y, arrival.y - 104) : anchor.y) + 'px';
      const pin = element('span', 'hotspot-pin');
      pin.append(element('i'));
      const label = element('span', 'hotspot-label');
      label.append(element('b', '', map.names[id]), element('small'));
      hotspot.append(pin, label);
      return hotspot;
    }));
    requiredNode(document, '.journal-content').scrollTop = 0;
    $('journal-list').replaceChildren(...chapter.ids.map(id => {
      const item = element('li');
      const entry = button('', 'journal-entry', () => {
        this.lastHotspot = entry;
        this.visit(id);
      });
      entry.dataset.lesson = id;
      const label = element('span', 'journal-label');
      label.append(element('strong'), element('small'));
      entry.append(element('span', 'journal-mark'), label, element('span', 'journal-arrow', '→'));
      item.append(entry);
      return item;
    }));
    this.camera.changeScene();
  }
  renderSign(map: ChapterMap, sign: SaveSnapshot['chapters']['camp']['sign']) {
    const board = $('camp-sign');
    board.hidden = !map.signAnchor;
    if (!map.signAnchor) return;
    board.style.left = map.signAnchor.x + 'px';
    board.style.top = map.signAnchor.y + 'px';
    const name = $('camp-sign-name'), welcome = $('camp-sign-welcome');
    const nextName = sign?.name || '未命名营地', nextWelcome = sign?.welcome || '';
    if (name.textContent !== nextName) name.textContent = nextName;
    if (welcome.textContent !== nextWelcome) welcome.textContent = nextWelcome;
    welcome.hidden = !nextWelcome;
  }
  render(save: SaveSnapshot, current: string, catalog: Catalog) {
    this.save = save;
    this.catalog = catalog;
    const chapter = chapterFor(current), map = maps[chapter.id];
    const previousMap = this.chapter ? maps[this.chapter] : null;
    const changed = this.chapter !== chapter.id;
    const sameScene = changed && previousMap?.place === map.place;
    if (changed) this.mount(chapter);
    this.renderSign(map, save.chapters.camp.sign);
    const complete = new Set(save.completed);
    this.walker.restore(complete.has('robot'), current, save.generation + ':' + chapter.id, map.start, sameScene);
    if (changed && previousMap && previousMap.place !== map.place) {
      this.walker.status(`从${previousMap.place}来到${map.place}。`);
    }
    if (sameScene) this.walker.status(`仍在${map.place}，接着处理这一章的任务。`);
    this.wardrobe.sync(save, chapter.id);
    const visibleTop = map.floor ? Math.max(0, -this.camera.offset.y / this.camera.scale + 16) : 0;
    this.encounters.sync(chapter, map, complete, save.generation, visibleTop);
    this.objects.sync(save, current, catalog, chapter, map);
    const count = chapter.ids.filter(id => complete.has(id)).length;
    const target = complete.has(current) ? chapterTarget(chapter, save, catalog) : current;
    for (const hotspot of $('map-hotspots').querySelectorAll<HTMLButtonElement>('[data-facility]')) {
      const id = hotspot.dataset.facility ?? '', done = complete.has(id);
      const open = lessonOpen(save, catalog, id);
      hotspot.setAttribute('aria-disabled', String(!open));
      hotspot.classList.toggle('done', done);
      hotspot.classList.toggle('active', target === id);
      requiredNode(hotspot, 'small').textContent = done ? '已恢复 · 可继续实验' : open ? '走过去探索' : this.lockedLabel(id);
      $('map-stage').classList.toggle('repaired-' + id, done);
    }
    const done = count === chapter.ids.length;
    const story = homeward[chapter.id];
    const finale = done ? availableScenes(chapter, complete).find(scene => scene.finale) : null;
    $('world-title').textContent = finale?.title
      || (done ? map.doneTitle : map.title);
    $('world-description').textContent = finale?.lines[0][1] || (done ? story.after : story.open);
    requiredNode(document, '.world-heading .eyebrow').textContent = map.place;
    this.updateJournal(map, target, complete);
    requiredNode(document, '.chapter > :last-child').textContent = chapter.title;
    document.title = '重启营地 · ' + chapter.title;
    $('companion').classList.toggle('awake', complete.has('robot'));
    $('companion-message').textContent = finale?.lines.at(-1)?.[1] || (done ? map.doneDescription : map.description);
    $('camp-progress').textContent = count + ' / ' + chapter.ids.length + ' 处设施已恢复';
  }
  private updateJournal(map: ChapterMap, target: string | undefined, complete: Set<string>) {
    for (const entry of $('journal-list').querySelectorAll<HTMLButtonElement>('.journal-entry')) {
      const id = entry.dataset.lesson!;
      const done = complete.has(id);
      const allowed = lessonOpen(this.save, this.catalog, id);
      entry.disabled = !allowed;
      entry.classList.toggle('done', done);
      entry.setAttribute('aria-current', String(id === target));
      entry.title = allowed ? map.names[id] : this.lockedLabel(id);
      const lesson = this.catalog[id];
      const title = lesson?.title || map.names[id];
      requiredNode(entry, 'strong').textContent = lesson ? lessonNumber(lesson) + '  ' + title : title;
      const status = done ? '已恢复' : allowed ? '前往' : '未解锁';
      requiredNode(entry, 'small').textContent = title === map.names[id]
        ? (allowed && !done ? '前往工位' : status) : status + ' · ' + map.names[id];
    }
  }
  private lockedLabel(id: string) {
    const missing = this.catalog[id]?.prerequisites.filter(key => !this.save.completed.includes(key));
    return missing?.length ? '先完成' + missing.map(key => this.catalog[key]?.name || key).join('、') : '完成前面的设施后开放';
  }
  showStep(value: string | null) {
    this.replayResolve?.();
    this.replayResolve = null;
    if (value === null) { this.walker.stop(); return Promise.resolve(); }
    const point = this.chapter ? maps[this.chapter].checkpoints?.[value] : undefined;
    if (!point) return Promise.resolve();
    return new Promise<void>(resolve => {
      this.replayResolve = resolve;
      this.walker.goTo(point, value, () => { this.replayResolve = null; resolve(); });
    });
  }
  open() {
    this.walker.stop();
    $('game').classList.remove('panel-closed');
    $('game').classList.add('has-panel');
    $('game').dispatchEvent(new Event('camp:task-open'));
    $('task-title').focus({ preventScroll: true });
  }
  close() {
    this.closePanel();
    (this.lastHotspot || document.querySelector('[data-facility="' + this.save?.selected + '"]'))?.focus({ preventScroll: true });
  }
  private closePanel() {
    $('game').classList.remove('has-panel');
    $('game').classList.add('panel-closed');
    $('game').dispatchEvent(new Event('camp:task-close'));
  }
}


export { ChapterIndex } from './chapter-index.js';
