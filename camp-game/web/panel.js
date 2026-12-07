/** 查看、取物、安装和现场试用；不要求输入游戏指令。 */
import { $, button, element, icon, toast } from "./dom.js";
import { isGreenhouse, chapterOneComplete, greenhouseTarget, lessonOpen } from './greenhouse.js';
import { LessonReference } from './reference.js';

export class TaskPanel {
  constructor(onAction, onSelect) {
    this.onAction = onAction;
    this.onSelect = onSelect;
    this.selectedItem = null;
    this.reference = new LessonReference();
  }

  render(save, catalog, id) {
    this.save = save;
    this.catalog = catalog;
    this.id = id;
    const lesson = catalog[id];
    this.reference.select(id, lesson);
    const inspected = save.inspected.includes(id);
    const ready = inspected && lesson.materials.every(m => save.installed.includes(id + ":" + m.id));
    const done = save.completed.includes(id);
    $("lesson-number").textContent = lesson.number;
    $("lesson-location").textContent = lesson.label;
    $("task-title").textContent = lesson.title;
    $("preparation").replaceChildren();
    $("activation").replaceChildren();
    $("programming").hidden = !ready || !lesson.goal;
    this.renderSteps(!inspected ? 0 : !ready ? 1 : save.ready[id] || done ? 3 : 2);
    this.renderPreparation(lesson, inspected, ready);
    this.renderInventory();
    if (ready && lesson.goal) this.renderCode(lesson);
    if (done) this.renderComplete(lesson);
    else if (save.ready[id]) this.renderActivate(lesson);
  }

  renderSteps(step) {
    [...$("step-indicator").children].forEach((node, index) => {
      node.classList.toggle("active", index === step);
      node.classList.toggle("done", index < step);
      if (index === step) node.setAttribute("aria-current", "step");
      else node.removeAttribute("aria-current");
    });
  }

  action(type, target = this.id, item) {
    return this.onAction({ type, target, ...(item ? { item } : {}) });
  }

  renderPreparation(lesson, inspected, ready) {
    $("preparation").hidden = ready;
    if (ready) return;
    const section = element("section", "observation");
    if (!inspected) {
      const preview = element("div", "scene-object");
      preview.append(icon(this.id === "robot" ? "robot" : "slot"));
      section.append(preview, element("p", "", lesson.description));
      section.append(button("走近看看", "button", () => this.action("inspect")));
    } else if (!ready) {
      section.append(element("p", "clue-note", lesson.clue || "先查看设备上的线索。"));
      if (this.id === "robot" && !this.save.inspected.includes("toolbox")) {
        section.append(button("打开旁边的工具箱", "button secondary", () => this.action("inspect", "toolbox")));
      } else this.renderMaterials(section, lesson);
    }
    $("preparation").append(section);
  }

  renderMaterials(section, lesson) {
    const materials = element("div", "materials");
    const slots = element("div", "slots");
    for (const material of lesson.materials) {
      const installed = this.save.installed.includes(this.id + ":" + material.id);
      const carried = this.save.inventory.includes(material.id);
      if (!installed && !carried) {
        const row = element("div", "material-row");
        const image = element("span", "material-icon");
        image.append(icon(material.id === "antenna" ? "antenna" : "battery"));
        const copy = element("div", "material-copy");
        copy.append(element("strong", "", material.name), element("small", "", material.detail));
        row.append(image, copy, button("取出", "button secondary", () => this.action("collect", this.id, material.id)));
        materials.append(row);
      }
      const slot = button("", "slot" + (installed ? " installed" : ""), () => this.install(material, installed));
      slot.id = "slot-" + material.id;
      slot.append(icon(installed ? "check" : "slot"));
      const label = element("span");
      label.append(element("strong", "", material.slot), element("small", "", installed ? material.name + " · 已装好" : "选择工具栏物件，再点击这里安装"));
      slot.append(label);
      slot.setAttribute("aria-label", material.slot + (installed ? "，已装好" : "，安装物件"));
      slots.append(slot);
    }
    section.append(materials, slots);
  }

  install(material, installed) {
    if (installed) return toast("这件物品已经装好啦。");
    if (!this.selectedItem) return toast("先点击工具栏里的物件，把它拿在手里。");
    this.action("install", this.id, this.selectedItem);
  }

  renderInventory() {
    const items = this.save.inventory;
    if (!items.includes(this.selectedItem)) this.selectedItem = null;
    $("inventory").hidden = !items.length;
    $("inventory-items").replaceChildren();
    for (const item of items) {
      const material = Object.values(this.catalog).flatMap(x => x.materials).find(m => m.id === item);
      const node = button("", "inventory-item", () => {
        this.selectedItem = item;
        this.renderInventory();
        $("inventory-" + item)?.focus();
      });
      node.id = "inventory-" + item;
      node.classList.toggle("selected", this.selectedItem === item);
      node.setAttribute("aria-pressed", String(this.selectedItem === item));
      node.append(icon(item === "antenna" ? "antenna" : "battery"), element("span", "", material.name));
      $("inventory-items").append(node);
    }
    $("selected-item").textContent = this.selectedItem ? "已选中物件。点击对应安装槽，把它装好。" : "先选物件，再点击安装位置。";
    document.querySelectorAll(".slot:not(.installed)").forEach(s => s.classList.toggle("target", !!this.selectedItem));
  }

  renderCode(lesson) {
    $("code-goal").textContent = lesson.goal;
    $("output-title").textContent = this.id === "lamp" ? "电量检测" : this.id === "radio" ? "欢迎词试播" : "小灯的屏幕";
    if (isGreenhouse(this.id)) $("output-title").textContent = '当前读数下的真实输出';
    const scaffold = { modify: '修改示例', complete: '补全规则', write: '自己书写' }[lesson.scaffold] || '编写代码';
    document.querySelector('.editor-heading label').textContent = scaffold + (isGreenhouse(this.id) ? ' · 控制温室' : ' · Python');
    $('code-help').textContent = isGreenhouse(this.id) ? '读数由传感器提供，不用重复赋值。Tab 输入四个空格；Ctrl / ⌘ + Enter 运行。' : '括号和引号也要保留。Ctrl / ⌘ + Enter 运行。';
    this.renderHints(lesson);
  }

  /** 沿用存档中的提示次数，依次展开观察方向、语法和其他情境的示例。 */
  renderHints(lesson) {
    const count = this.save.hints[this.id] || 0;
    const hints = $("hints");
    hints.replaceChildren();
    lesson.hints.slice(0, count).forEach((text, index) => {
      hints.append(element("p", "hint", text));
      if (index !== 1) return;
      const notes = element("div", "syntax-notes");
      for (const note of lesson.syntax) {
        const node = element("div", "syntax-note");
        node.append(element("code", "", note.code), element("span", "", note.text));
        notes.append(node);
      }
      hints.append(notes);
    });
    hints.hidden = count === 0;
    const trigger = $("hint-button");
    trigger.setAttribute("aria-expanded", String(count > 0));
    trigger.disabled = count >= lesson.hints.length;
    trigger.textContent = trigger.disabled ? "提示都在这里了，按自己的节奏试试" :
      ["给我一点提示", "再给一点：看看语法", "再给一点：看看其他例子"][count];
  }

  renderActivate(lesson) {
    const section = element("section", "activation");
    section.append(element("h3", "", "代码准备好了，来试一试"), element("p", "", "程序已经通过检查。现在亲手按下设备上的开关。"));
    section.append(button(lesson.activate, "button", () => this.action("activate")));
    $("activation").append(section);
  }

  renderComplete(lesson) {
    const section = element("section", "activation");
    const label = element("div", "done-label", "");
    label.append(icon("check"), element("span", "", lesson.concept));
    section.append(label, element("h3", "", "又修好了一点点"), element("p", "", lesson.done));
    const next = element("div", "next-facilities");
    for (const [id, value] of Object.entries(this.catalog)) {
      if (isGreenhouse(this.id) && isGreenhouse(id)) {
        if (id !== this.id && lessonOpen(this.save, this.catalog, id)) next.append(button('回到' + value.name, 'button secondary', () => this.onSelect(id)));
        continue;
      }
      if (isGreenhouse(id) && (!chapterOneComplete(this.save) || id !== greenhouseTarget(this.save))) continue;
      if (id !== this.id && !this.save.completed.includes(id)) next.append(button("去看看" + value.name, "button secondary", () => this.onSelect(id)));
    }
    section.append(next);
    if (this.id === 'shade') section.append(element('p', 'greenhouse-footer', '水箱里的水还不算充足。小灯记下了水渠的位置，下一段旅程将从那里开始。'));
    $("activation").append(section);
  }
}
