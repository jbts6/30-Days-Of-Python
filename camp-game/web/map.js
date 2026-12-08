/** 场景和地图热点只反映服务确认的章节状态。 */
import { $, element, button, toast } from './dom.js';
import { MapCamera } from './camera.js';
import { WalkingCompanion } from './companion.js';
import { MapInput } from './map-input.js';
import { setNavigation } from './navigation.js';
import { chapters, chapterFor, chapterTarget, lessonOpen } from './chapters/registry.js';
import { maps } from './chapters/maps.js';

export class CampMap {
  constructor(onSelect) {
    this.onSelect = onSelect;
    this.camera = new MapCamera($('map-stage'), $('map-world'));
    this.walker = new WalkingCompanion(this.camera);
    this.input = new MapInput($('map-stage'), this.camera, this.walker);
    this.chapter = null;
    this.lastHotspot = null;
    this.travelObserver = new ResizeObserver(() => this.revealChapter());
    this.travelObserver.observe($('chapter-travel'));
  }
  visit(id) {
    if (!this.save) return toast('正在连接营地，请稍等。');
    const chapter = chapterFor(id);
    if (id === chapter?.id) id = chapterTarget(chapter, this.save, this.catalog);
    if (!id || !lessonOpen(this.save, this.catalog, id)) return toast('先完成前面的设施，再来这里探索。');
    if (chapterFor(id).id !== this.chapter || !this.walker.awake) return this.onSelect(id);
    const map = maps[this.chapter];
    this.walker.goTo(map.points[id], map.names[id], isCurrent => this.onSelect(id, isCurrent));
  }
  mount(chapter) {
    this.replayResolve?.();
    this.replayResolve = null;
    this.walker.stop();
    this.chapter = chapter.id;
    this.lastHotspot = null;
    const map = maps[chapter.id];
    setNavigation(map.points, map.nodes, map.edges);
    document.querySelector('.camp-art').src = map.art;
    $('map-stage').dataset.chapter = chapter.id;
    $('map-stage').setAttribute('aria-label', map.place + ' · 可探索地图');
    $('map-effects').innerHTML = map.overlay;
    $('map-hotspots').replaceChildren(...chapter.ids.map(id => {
      const point = map.points[id];
      const hotspot = button('', 'hotspot', () => { this.lastHotspot = hotspot; this.visit(id); });
      hotspot.dataset.facility = id;
      hotspot.style.left = point.x + 'px';
      hotspot.style.top = (point.y + 20) + 'px';
      const pin = element('span', 'hotspot-pin');
      pin.append(element('i'));
      const label = element('span', 'hotspot-label');
      label.append(element('b', '', map.names[id]), element('small'));
      hotspot.append(pin, label);
      return hotspot;
    }));
    this.camera.overview();
  }
  render(save, current, catalog) {
    this.save = save;
    this.catalog = catalog;
    const chapter = chapterFor(current), map = maps[chapter.id];
    const changed = this.chapter !== chapter.id;
    if (changed) this.mount(chapter);
    const complete = new Set(save.completed);
    this.walker.restore(complete.has('robot'), current, save.generation + ':' + chapter.id);
    const count = chapter.ids.filter(id => complete.has(id)).length;
    for (const hotspot of $('map-hotspots').children) {
      const id = hotspot.dataset.facility, done = complete.has(id);
      const open = lessonOpen(save, catalog, id);
      hotspot.setAttribute('aria-disabled', String(!open));
      hotspot.classList.toggle('done', done);
      hotspot.classList.toggle('active', current === id);
      hotspot.querySelector('small').textContent = done ? '已恢复 · 可继续实验' : open ? '走过去探索' : '完成前一项后开放';
      $('map-stage').classList.toggle('repaired-' + id, done);
    }
    const done = count === chapter.ids.length;
    $('world-title').textContent = done ? map.doneTitle : map.title;
    $('world-description').textContent = done ? map.doneDescription : map.description;
    document.querySelector('.world-heading .eyebrow').textContent = map.place;
    document.querySelector('.map-place').textContent = map.place;
    document.querySelector('.chapter-label').textContent = chapter.number;
    document.querySelector('.chapter').lastElementChild.textContent = chapter.title;
    document.title = '重启营地 · ' + chapter.title;
    $('companion').classList.toggle('awake', complete.has('robot'));
    $('companion-message').textContent = done ? '这里留下了我们一起修好的东西。走远之后，也随时可以回来。' : map.description;
    $('camp-progress').lastElementChild.textContent = count + ' / ' + chapter.ids.length + ' 处设施已恢复';
    document.querySelector('.progress-dots').replaceChildren(...chapter.ids.map(id => {
      const dot = element('i'); dot.classList.toggle('done', complete.has(id)); return dot;
    }));
    this.renderTravel(current);
    if (changed) $('world-title').focus({ preventScroll: true });
  }
  renderTravel(current) {
    const all = Object.values(chapters);
    const travelKey = chapterFor(current).id + ':' + this.save.completed.join(',');
    if (this.travelKey === travelKey) return;
    this.travelKey = travelKey;
    let reason = $('chapter-lock-reason');
    if (!reason) {
      reason = element('p', 'caption'); reason.id = 'chapter-lock-reason';
      reason.setAttribute('role', 'status'); reason.hidden = true;
      $('chapter-travel').after(reason);
    }
    reason.hidden = true;
    $('chapter-travel').replaceChildren(...all.map(chapter => {
      const open = !!chapterTarget(chapter, this.save, this.catalog);
      const required = this.catalog[chapter.ids[0]].prerequisites;
      const names = required.map(id => chapterFor(id).number + ' · ' + this.catalog[id].name);
      const missing = required.filter(id => !this.save.completed.includes(id)).map(id => this.catalog[id].name);
      const guidance = names.length ? '建议前置：' + names.join('、') : '从这里开始';
      const message = guidance + (missing.length ? '。尚需完成：' + missing.join('、') : '。已可进入');
      const choice = button(chapter.number + ' · ' + chapter.title + (open ? '' : ' · 未开放'), 'chapter-destination', () => {
        if (open) this.visit(chapter.id);
        else { reason.textContent = chapter.title + '：' + message; reason.hidden = false; }
      });
      choice.title = message;
      choice.setAttribute('aria-label', chapter.number + ' · ' + chapter.title + '。' + message);
      choice.setAttribute('aria-disabled', String(!open));
      choice.addEventListener('focus', () => {
        reason.hidden = open;
        if (!open) reason.textContent = chapter.title + '：' + message;
      });
      choice.setAttribute('aria-current', String(chapterFor(current).id === chapter.id));
      return choice;
    }));
    $('chapter-travel').hidden = false;
    this.revealChapter();
  }
  revealChapter() {
    requestAnimationFrame(() => {
      const nav = $('chapter-travel'), selected = nav.querySelector('[aria-current="true"]');
      if (!selected) return;
      const box = nav.getBoundingClientRect(), choice = selected.getBoundingClientRect();
      if (choice.right > box.right) nav.scrollLeft += choice.right - box.right;
      else if (choice.left < box.left) nav.scrollLeft += choice.left - box.left;
    });
  }
  showStep(value) {
    this.replayResolve?.();
    this.replayResolve = null;
    if (value === null) { this.walker.stop(); return Promise.resolve(); }
    const point = maps[this.chapter].checkpoints?.[value];
    if (!point) return Promise.resolve();
    return new Promise(resolve => {
      this.replayResolve = resolve;
      this.walker.goTo(point, value, () => { this.replayResolve = null; resolve(); });
    });
  }
  open() {
    this.walker.stop();
    $('game').classList.remove('panel-closed');
    $('game').classList.add('has-panel');
    $('task-title').focus({ preventScroll: true });
  }
  close() {
    $('game').classList.remove('has-panel');
    $('game').classList.add('panel-closed');
    (this.lastHotspot || document.querySelector('[data-facility="' + this.save?.selected + '"]'))?.focus({ preventScroll: true });
  }
}
