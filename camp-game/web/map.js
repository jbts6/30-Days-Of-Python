/** 场景只反映服务确认过的进度。 */
import { $, toast } from "./dom.js";
import { MapCamera } from './camera.js';
import { WalkingCompanion } from './companion.js';
import { MapInput } from './map-input.js';
import { FACILITY_POINTS } from './navigation.js';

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
    if (!this.walker.awake) {
      if (id !== 'robot') return toast('先叫醒工作台上的小灯，它会陪你继续探索。');
      return this.onSelect(id);
    }
    const names = { robot: '旧工作台', lamp: '营地路灯', radio: '广播小屋' };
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
    const count = complete.size;
    $("camp-progress").lastElementChild.textContent = count + " / 3 处设施已恢复";
    [...document.querySelectorAll(".progress-dots i")].forEach((dot, index) => dot.classList.toggle("done", index < count));
    $("companion").classList.toggle("awake", complete.has("robot"));
    if (count === 3) {
      $("world-title").textContent = "灯亮了。\n这里又有了家的样子。";
      $("world-description").textContent = "你的第一段 Python，留在了这座营地里。";
      $("companion-message").textContent = "今天的修复完成了。小路亮着，广播里是你写下的欢迎词。歇一会儿吧。";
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
    const target = this.lastHotspot || document.querySelector('[data-facility="' + (this.save?.selected || "robot") + '"]');
    target?.focus({ preventScroll: true });
    if (matchMedia("(max-width: 820px)").matches) scrollTo({ top: 0 });
  }
}
