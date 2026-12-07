/** 场景只反映服务确认过的进度。 */
import { $, toast } from "./dom.js";
import { MapCamera } from './camera.js';
import { WalkingCompanion } from './companion.js';
import { MapInput } from './map-input.js';
import { FACILITY_POINTS } from './navigation.js';
import { chapterOneComplete, greenhouseTarget, isGreenhouse } from './greenhouse.js';

export class CampMap {
  constructor(onSelect) {
    this.save = null;
    this.lastHotspot = null;
    this.onSelect = onSelect;
    this.camera = new MapCamera($('map-stage'), $('map-world'));
    this.walker = new WalkingCompanion(this.camera);
    this.input = new MapInput($('map-stage'), this.camera, this.walker);
    for (const hotspot of document.querySelectorAll("[data-facility]")) {
      hotspot.addEventListener("click", () => {
        this.lastHotspot = hotspot;
        this.visit(hotspot.dataset.facility);
      });
    }
  }

  visit(id) {
    if (!this.save) return toast('正在连接营地，请稍等。');
    if (id === 'greenhouse') id = isGreenhouse(this.save.selected) ? this.save.selected : greenhouseTarget(this.save);
    if (isGreenhouse(id) && !chapterOneComplete(this.save)) return toast('先恢复营地的路灯与广播，再和小灯去温室。');
    if (!this.walker.awake) {
      if (id !== 'robot') return toast('先叫醒工作台上的小灯，它会陪你继续探索。');
      return this.onSelect(id);
    }
    const names = { robot: '旧工作台', lamp: '营地路灯', radio: '广播小屋', water: '林间温室', irrigation: '林间温室', shade: '林间温室' };
    this.walker.goTo(FACILITY_POINTS[id], names[id], isCurrent => this.onSelect(id, isCurrent));
  }

  render(save, current) {
    this.save = save;
    const complete = new Set(save.completed);
    this.walker.restore(complete.has('robot'), save.selected, save.generation);
    for (const id of ["robot", "lamp", "radio"]) {
      const hotspot = document.querySelector('[data-facility="' + id + '"]');
      const open = id === "robot" || complete.has("robot");
      hotspot.setAttribute("aria-disabled", String(!open));
      hotspot.classList.toggle("done", complete.has(id));
      hotspot.classList.toggle("active", current === id);
      hotspot.querySelector("small").textContent = complete.has(id) ? "已修复 · 走过去看看" : open ? "走过去探索" : "等待小灯醒来";
      $("map-stage").classList.toggle("repaired-" + id, complete.has(id));
    }
    const firstCount = ['robot', 'lamp', 'radio'].filter(id => complete.has(id)).length;
    const greenhouseOpen = chapterOneComplete(save);
    const greenhouseHotspot = document.querySelector('[data-facility="greenhouse"]');
    greenhouseHotspot.hidden = !greenhouseOpen;
    $('greenhouse-map-art').hidden = !greenhouseOpen;
    $('greenhouse-progress-dot').hidden = !greenhouseOpen;
    $('greenhouse-map-sprout').hidden = !complete.has('shade');
    greenhouseHotspot.classList.toggle('done', complete.has('shade'));
    greenhouseHotspot.classList.toggle('active', isGreenhouse(current));
    greenhouseHotspot.querySelector('small').textContent = complete.has('shade') ? '新芽醒来了 · 可继续实验' : '第二章 · 温室醒来';
    const count = firstCount + Number(complete.has('shade'));
    $('camp-progress').lastElementChild.textContent = count + ' / ' + (greenhouseOpen ? 4 : 3) + ' 处设施已恢复';
    [...document.querySelectorAll(".progress-dots i")].forEach((dot, index) => dot.classList.toggle("done", index < count));
    $("companion").classList.toggle("awake", complete.has("robot"));
    document.querySelector('.chapter-label').textContent = isGreenhouse(current) ? '第二章' : '第一章';
    document.querySelector('.chapter').lastElementChild.textContent = isGreenhouse(current) ? '温室醒来' : '营地的第一盏灯';
    document.title = '重启营地 · ' + (isGreenhouse(current) ? '温室醒来' : '营地的第一盏灯');
    if (complete.has('shade')) {
      $('world-title').textContent = '新芽醒了。这里多了一点生机。';
      $('world-description').textContent = '第一片种植区恢复了。你随时可以回温室继续实验。';
      $('companion-message').textContent = '小灯在新芽旁留了一个标记：它会被好好照料。水渠的事，我们下一段旅程再看。';
    } else if (firstCount === 3) {
      $("world-title").textContent = "灯亮了。\n这里又有了家的样子。";
      $("world-description").textContent = "广播的旧消息里，提到一座等待照料的温室。";
      $("companion-message").textContent = "小路和广播都修好了。沿着新亮起来的小路，我们去温室看看那些留下的种子吧。";
    } else if (complete.has("robot")) {
      $("world-title").textContent = "有人陪你了。\n继续修好这座营地吧。";
      $("world-description").textContent = "路灯和广播，先去哪一处都可以。";
      $("companion-message").textContent = complete.has("lamp") ? "小路亮了！广播小屋里，还有一句欢迎在等你写。" : complete.has("radio") ? "欢迎词已经留好了。我们再把回家的小路照亮吧。" : "我是小灯。我们先修路灯，或者去广播小屋看看？";
    } else {
      $("world-title").textContent = "天色暗了。\n我们从一盏灯开始。";
      $("world-description").textContent = "先看看旧工作台上的小机器人。";
      $("companion-message").textContent = "它的名字好像叫“小灯”。先给它装上电池吧。";
    }
  }

  open() {
    this.walker.stop();
    $("game").classList.remove("panel-closed");
    $("game").classList.add("has-panel");
    $("task-title").focus({ preventScroll: true });
    if (matchMedia("(max-width: 820px)").matches) scrollTo({ top: 0 });
  }

  close() {
    $("game").classList.remove("has-panel");
    $("game").classList.add("panel-closed");
    const selected = this.save?.selected || 'robot';
    const target = this.lastHotspot || document.querySelector('[data-facility="' + (isGreenhouse(selected) ? 'greenhouse' : selected) + '"]');
    target?.focus({ preventScroll: true });
    if (matchMedia("(max-width: 820px)").matches) scrollTo({ top: 0 });
  }
}
