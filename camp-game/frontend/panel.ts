import type { ActionHandler, Catalog, Lesson, SaveSnapshot, SelectHandler } from './shared/contracts.js';
import type { Homeward } from './shared/world.js';
/** 查看、安装和现场试用；不要求输入游戏指令。 */
import { requiredNode, $, button, element, icon, lessonDetails, setInstruction } from "./dom.js";
import { materialBoard } from "./material-board.js";
import { chapterFor, lessonNumber, lessonOpen } from './chapters/registry.js';
import { homeward } from "./chapters/maps.js";
import { LessonReference } from './reference.js';
import { LearningPlay } from './learning-play/index.js';
import { WorkspaceLayout } from './editor/workspace-layout.js';

const goalTerms: Record<string, string[]> = {
  robot: ["print", "括号", "带引号的问候"],
  lamp: ["总电量", "结果等于 5"],
  radio: ["+", "camp_name", "木路牌"],
  type_desk: ["分两行打印", "# 写一行注释"],
  parcel_label: ["首尾的空格", "给姓名的补给"],
  stockroom: ["取出数量并打印"],
  packing: ["减去 quantity", "写回字典", "打印更新后的数量"],
  handover: ["逐项打印", "中间一个空格", "每项占一行"],
};

export class TaskPanel {
  onAction;
  onSelect;
  reference;
  learning;
  workspace;
  save!: SaveSnapshot;
  catalog!: Catalog;
  id = '';
  story!: Homeward;

  constructor(onAction: ActionHandler, onSelect: SelectHandler) {
    this.onAction = onAction;
    this.onSelect = onSelect;
    this.reference = new LessonReference();
    this.learning = new LearningPlay(onAction);
    this.workspace = new WorkspaceLayout();
    const syntax = $('lesson-syntax');
    syntax.addEventListener('toggle', () => {
      if (syntax.open) syntax.scrollIntoView({ block: 'nearest' });
    });
  }

  render(save: SaveSnapshot, catalog: Catalog, id: string) {
    const changed = this.id !== id;
    this.save = save;
    this.catalog = catalog;
    this.id = id;
    const lesson = catalog[id];
    this.reference.select(id, lesson);
    const inspected = save.inspected.includes(id);
    const ready = !!lesson.learning_play || inspected && lesson.materials.every(m => save.installed.includes(id + ":" + m.id));
    const done = save.completed.includes(id);
    this.story = homeward[chapterFor(id).id];
    $("code-story").textContent = this.story.motives[id];
    $("lesson-number").textContent = lessonNumber(lesson);
    $("lesson-location").textContent = lesson.label;
    $("task-title").textContent = lesson.title;
    $("preparation").replaceChildren();
    $("activation").replaceChildren();
    $("completion").replaceChildren();
    $("programming").hidden = !ready || !lesson.goal;
    this.workspace.select(id, !$("programming").hidden,
      !!(lesson.learning_play || lesson.project || chapterFor(id).experiment), !!save.ready[id], !!lesson.project);
    const observed = inspected || lesson.materials.length > 0;
    this.renderSteps(!observed ? 0 : !ready ? 1 : save.ready[id] || done ? 3 : 2);
    this.renderPreparation(lesson, inspected, ready);
    this.renderInstalled(lesson, ready);
    if (ready && lesson.goal) this.renderCode(lesson);
    this.learning.render(save, lesson, id);
    if (done) this.renderComplete(lesson);
    else if (save.ready[id]) this.renderActivate(lesson);
    if (changed) {
      // 切换地点时面板尚未展开，等它可见后再复位独立滚动区域。
      requestAnimationFrame(() => {
        if (this.id !== id) return;
        requiredNode(document, '.learning-guide').scrollTop = 0;
        requiredNode(document, '.results-body').scrollTop = 0;
      });
    }
  }

  renderSteps(step: number) {
    [...$("step-indicator").children].forEach((node, index) => {
      node.classList.toggle("active", index === step);
      node.classList.toggle("done", index < step);
      if (index === step) node.setAttribute("aria-current", "step");
      else node.removeAttribute("aria-current");
    });
  }

  action(type: 'fit' | 'activate' | 'inspect' | 'hint', target = this.id, item?: string) {
    if (type === 'fit') return item ? this.onAction({ type, target, item }) : undefined;
    return this.onAction({ type, target });
  }

  renderPreparation(lesson: Lesson, inspected: boolean, ready: boolean) {
    $("preparation").hidden = ready;
    if (ready) return;
    const section = element("section", "observation");
    if (lesson.materials.length) {
      const [instruction, terms] = this.id === "robot"
        ? ["把电池拖进仓里，或直接点一下电池。", ["拖进"]]
        : ["把零件拖到对应位置，或直接点一下零件。", ["拖到对应位置"]];
      section.append(element("p", "task-story", this.story.motives[this.id]),
        element("p", "clue-note", lesson.clue || lesson.description),
        setInstruction(element("p", "fit-instruction"), instruction, terms),
        materialBoard(lesson.materials, this.id, this.save, item => this.action("fit", this.id, item)));
    } else if (!inspected) {
      const preview = element("div", "scene-object");
      preview.append(icon("slot"));
      section.append(preview, element("p", "task-story", this.story.motives[this.id]),
        element("p", "", lesson.description),
        button("走近看看", "button", () => this.action("inspect")));
    }
    $("preparation").append(section);
  }

  renderInstalled(lesson: Lesson, ready: boolean) {
    const mount = $("installed-parts");
    mount.hidden = !!lesson.learning_play || !ready || !lesson.materials.length;
    mount.replaceChildren();
    if (!mount.hidden) mount.append(materialBoard(lesson.materials, this.id, this.save, null, true));
  }

  renderCode(lesson: Lesson) {
    $("code-goal").replaceChildren(lessonDetails(lesson.goal, goalTerms[this.id]));
    const chapter = chapterFor(this.id);
    $("output-title").textContent = chapter.outputLabel;
    const scaffold = lesson.validator ? '补全方法' : '自己书写';
    requiredNode(document, '.editor-heading label').textContent = scaffold + ' · ' + chapter.editorLabel;
    $("reset-code").textContent = lesson.project ? "重置项目" : lesson.validator ? "恢复框架" : "清空代码";
    setInstruction($('code-help'), chapter.help);
    this.renderSyntax(lesson);
    this.renderHints(lesson);
    this.renderReading(lesson);
  }
  /** 语法讲解随关卡切换，展开状态不受提示和运行结果影响。 */
  renderSyntax(lesson: Lesson) {
    const details = $("lesson-syntax");
    if (details.dataset.lesson === this.id) return;
    details.dataset.lesson = this.id;
    details.open = false;
    details.hidden = !lesson.syntax.length;
    const notes = lesson.syntax.map(note => {
      const row = element("div", "syntax-note");
      row.append(element("code", "", note.code),
        setInstruction(element("span"), note.text, goalTerms[this.id]));
      return row;
    });
    $("syntax-notes").replaceChildren(...notes);
  }

  /** 延伸阅读默认折叠，不改变任务与提示计数。 */
  renderReading(lesson: Lesson) {
    document.querySelectorAll(".extension-reading").forEach(node => node.remove());
    for (const note of lesson.reading || []) {
      const details = element("details", "extension-reading");
      details.append(element("summary", "", note.title),
        setInstruction(element("p"), note.text, goalTerms[this.id]));
      $("hints").after(details);
    }
  }

  /** 沿用存档中的提示次数，逐条展开思路。 */
  renderHints(lesson: Lesson) {
    const count = this.save.hints[this.id] || 0;
    const hints = $("hints");
    hints.replaceChildren();
    for (const text of lesson.hints.slice(0, count)) {
      hints.append(setInstruction(element("p", "hint"), text, goalTerms[this.id]));
    }
    hints.hidden = count === 0;
    const trigger = $("hint-button");
    trigger.setAttribute("aria-expanded", String(count > 0));
    trigger.disabled = count >= lesson.hints.length;
    trigger.textContent = trigger.disabled ? "已展开全部提示" :
      ["给我一点提示", "再给一点提示", "看最后一条提示"][count];
  }

  renderActivate(lesson: Lesson) {
    $("activation").append(button(lesson.activate, "button", () => this.action("activate")));
  }

  renderComplete(lesson: Lesson) {
    const section = element("section", "activation");
    const label = element("div", "done-label", "");
    label.append(icon("check"), element("span", "", lesson.concept));
    section.append(label, element("h3", "", lesson.name), element("p", "", this.story.outcomes[this.id]));
    const next = element("div", "next-facilities");
    const completed = this.save.completed;
    const chapter = chapterFor(this.id);
    if (chapter.ids.every(id => completed.includes(id))) {
      const ending = element("p", "task-story", this.story.after);
      ending.id = "chapter-story-after";
      section.append(ending);
      if (chapter.id === 'complete_capstone') {
        $("activation").append(button('查看结营作品', 'button', () => {
          $("chapter-index-button").click();
          const portfolio = $("chapter-index").querySelector('details');
          if (portfolio) { portfolio.open = true; portfolio.querySelector('summary')?.focus(); }
        }));
      }
    }
    const direct = Object.entries(this.catalog).find(([id, value]) =>
      !completed.includes(id) && value.prerequisites.includes(this.id) && lessonOpen(this.save, this.catalog, id));
    if (direct) $("activation").append(button("去看看" + direct[1].name, "button", () => this.onSelect(direct[0])));
    for (const [id, value] of Object.entries(this.catalog)) {
      if (id === this.id || id === direct?.[0] || !lessonOpen(this.save, this.catalog, id)) continue;
      const done = completed.includes(id);
      if (!done || chapterFor(id).id === chapterFor(this.id).id) next.append(button((done ? "回到" : "去看看") + value.name, "button secondary", () => this.onSelect(id)));
    }
    if (next.childElementCount) {
      const more = element('details', 'station-next');
      more.append(element('summary', '', '查看其他可去的工位'), next);
      section.append(more);
    }
    $("completion").append(section);
  }
}
