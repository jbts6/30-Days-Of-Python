import type { Catalog, Chapter, SaveSnapshot, SelectHandler } from './shared/contracts.js';
import { $, element, button } from './dom.js';
import { chapterFor, chapters, chapterTarget, lessonNumber } from './chapters/registry.js';
import { homeward, maps } from './chapters/maps.js';
import { lessonOpen } from './shared/lesson-access.js';
import { reviewDate } from './learning-play/progress.js';
import { parseWorkspace } from './project-workspace.js';

const volumeSections: [string, number, number, string][] = [
  ["一 · 漂来的木箱", 1, 10, "一场风暴把你送上林肯岛。潮水又送来一封没有落款的求救信。"],
  ["二 · 墙外的电报线", 11, 18, "溪谷的木桩上还挂着半截线。顺着它走，能找到当年的巡线人吗？"],
  ["三 · 海底来电", 19, 25, "短，短，长。河堤尽头的中继站里，有人在等一声答复。"],
  ["四 · 过河的名单", 26, 46, "西渡口的船早拆了。可每到夜里，海上总会收到一份新的乘客名单。"],
  ["五 · 另一扇窗", 47, 55, "一截旧绳，一封家书。跟小禾一起，找回风暴那晚散失的几页纸。"],
  ["六 · 第十二个座位", 56, 74, "开往东岸的船就要到港。有人收拾行李，有人提着灯，往桥下走去。"],
  ["七 · 天亮以前", 75, 75, "船只停一夜。谁接过钥匙，谁就来开明早的第一道门。"],
];

// 只有整段输入都是章号时才走精确匹配，UTF-8 等仍按课程内容搜索。
function parseChapterNumber(input: string): number | null {
  const value = input.trim().normalize('NFKC').replace(/^第\s*/, '').replace(/\s*章$/, '');
  if (/^\d+$/.test(value)) return Number(value);
  const digits = '零一二三四五六七八九';
  if (value.length === 1 && digits.includes(value)) return digits.indexOf(value);
  const parts = /^([一二三四五六七八九]?)十([一二三四五六七八九]?)$/.exec(value);
  if (!parts) return null;
  return digits.indexOf(parts[1] || '一') * 10 + digits.indexOf(parts[2] || '零');
}

/** 按章节顺序展示地图地点、简介和开放状态。 */
export class ChapterIndex {
  visit;
  dialog;
  list;
  trigger;
  previous;
  next;
  toggle;
  search = element('input');
  searchStatus = element('p', 'chapter-search-empty');
  resume = element('section', 'chapter-resume');
  portfolio = element('section', 'chapter-resume camp-portfolio');
  key = '';
  neighbors: Chapter[] = [];
  jumpButton = $('chapter-jump-button');
  jumpDialog = $('chapter-jump');
  jumpNumber = $('chapter-jump-number');
  jumpStatus = $('chapter-jump-status');
  jumpOrder: { chapter: Chapter; available: boolean }[] = [];
  activeNumber = 0;

  constructor(visit: SelectHandler, toggleTest: () => unknown, private openLesson = visit) {
    this.visit = visit;
    this.dialog = $("chapter-index");
    this.list = $("chapter-index-list");
    this.trigger = $("chapter-index-button");
    this.previous = $("previous-chapter");
    this.next = $("next-chapter");
    this.toggle = $("test-mode");
    const filter = element('label', 'chapter-search', '找课程');
    this.search.type = 'search';
    this.search.placeholder = '输入关卡编号（如 8-4）、章名或知识点';
    filter.append(this.search);
    this.searchStatus.setAttribute('role', 'status');
    this.searchStatus.hidden = true;
    this.list.before(filter, this.resume, this.portfolio, this.searchStatus);
    this.search.addEventListener('input', () => this.filter());
    this.trigger.addEventListener("click", () => this.open());
    $("chapter-index-close").addEventListener("click", () => this.dialog.close());
    this.dialog.addEventListener("close", () => this.trigger.focus({ preventScroll: true }));
    this.toggle.addEventListener("click", toggleTest);
    this.previous.addEventListener("click", () => visit(this.neighbors[0].id));
    this.next.addEventListener("click", () => visit(this.neighbors[1].id));
    this.jumpButton.addEventListener('click', () => {
      this.jumpNumber.value = '';
      this.showJumpError();
      this.jumpDialog.showModal();
    });
    this.jumpNumber.addEventListener('input', () => this.showJumpError());
    $('chapter-jump-cancel').addEventListener('click', () => this.jumpDialog.close());
    $('chapter-jump-form').addEventListener('submit', event => {
      event.preventDefault();
      this.submitJump();
    });
  }
  private showJumpError(message = '') {
    this.jumpStatus.textContent = message;
    if (message) this.jumpNumber.setAttribute('aria-invalid', 'true');
    else this.jumpNumber.removeAttribute('aria-invalid');
  }
  private submitJump() {
    const number = parseChapterNumber(this.jumpNumber.value) ?? 0;
    const destination = this.jumpOrder[number - 1];
    if (!destination) return this.showJumpError(`请输入 1 到 ${this.jumpOrder.length} 的章号。`);
    if (!destination.available) return this.showJumpError(`${destination.chapter.number}尚未解锁。可在章节目录开启测试模式。`);
    this.jumpDialog.close();
    if (number !== this.activeNumber) this.visit(destination.chapter.id);
  }

  open() {
    this.search.value = '';
    this.filter();
    this.dialog.showModal();
    const active = this.list.querySelector('[aria-current="step"]');
    if (active) {
      const entry = active.getBoundingClientRect();
      const list = this.list.getBoundingClientRect();
      if (entry.top < list.top || entry.bottom > list.bottom) this.list.scrollTop += entry.top - list.top - 40;
    }
  }

  close() { if (this.dialog.open) this.dialog.close(); }

  status(message = "") {
    const status = $("chapter-index-status");
    status.textContent = message;
    status.hidden = !message;
  }

  render(save: SaveSnapshot | null, catalog: Catalog, target: string, testMode: boolean) {
    this.trigger.disabled = !save && !testMode;
    this.jumpButton.disabled = !save;
    this.toggle.disabled = !save && !testMode;
    this.toggle.setAttribute("aria-pressed", String(testMode));
    this.trigger.dataset.testing = String(testMode);
    $("test-mode-note").textContent = testMode
      ? "已开启 · 可直接进入任意章节，试玩记录和正式进度分开。"
      : "开启后可试玩任意章节，正式存档不受影响。";
    if (!save) return;
    const active = chapterFor(target);
    const due = Object.entries(save.learning || {}).flatMap(([id, record]) => {
      const date = reviewDate(record);
      return date && date <= Date.now() && !record?.review?.last?.correct ? [id] : [];
    });
    const portfolioRevisions = chapters.complete_capstone.ids.map(id => save.drafts[id]?.revision);
    const key = [save.generation, active.id, testMode, ...save.completed, '复习', ...due, ...portfolioRevisions].join(":");
    if (key === this.key) return;
    this.key = key;
    const order = Object.values(chapters).filter(chapter => chapter.ids.every(id => catalog[id]));
    const index = order.indexOf(active);
    const completed = new Set(save.completed);
    const canEnter = (chapter: Chapter) => testMode || (!!chapterTarget(chapter, save, catalog)
      && (chapter.id === "camp" || completed.has("robot")));
    this.neighbors = [order[index - 1], order[index + 1]];
    this.jumpOrder = order.map(chapter => ({ chapter, available: canEnter(chapter) }));
    this.activeNumber = index + 1;
    $("chapter-page-number").textContent = active.number;
    this.jumpButton.setAttribute('aria-label', `${active.number}，跳转章节`);
    this.jumpNumber.placeholder = `1–${order.length}`;
    for (const [i, control] of [this.previous, this.next].entries()) {
      const chapter = this.neighbors[i];
      control.disabled = !chapter || !canEnter(chapter);
      control.title = chapter ? (control.disabled ? chapter.title + " · 尚未开放" : chapter.title) : "";
    }

    this.renderResume(order, active, save, catalog, due);
    this.renderPortfolio(order, save, catalog);
    this.list.replaceChildren(...volumeSections.flatMap(([title, first, last, goal]) => {
      const list = order.slice(first - 1, last);
      if (!list.length) return [];
      const group = element("section", "chapter-volume");
      const heading = element("h3", "", title);
      heading.append(element("span", "", String(first).padStart(2, "0") + " – " + (first + list.length - 1)));
      group.append(heading, element('p', 'chapter-volume-goal', goal), ...list.map(chapter => {
        const missing = catalog[chapter.ids[0]].prerequisites.filter(id => !completed.has(id));
        const isCurrent = chapter === active;
        const state = isCurrent ? "当前章节" : chapter.ids.every(id => completed.has(id)) ? "已完成"
          : canEnter(chapter) ? (testMode ? "可试玩" : "可进入") : "未开放";
        const label = state === "未开放" && missing.length
          ? state + " · 先完成" + missing.map(id => catalog[id].name).join("、") : state;
        return this.entry(chapter, catalog, canEnter(chapter), isCurrent, label);
      }));
      return group;
    }));
    this.filter();
  }
  filter() {
    const query = this.search.value.trim().toLowerCase();
    const code = query.normalize('NFKC').match(/^(\d+)\s*-\s*(\d+)$/);
    const lesson = code ? Number(code[1]) + '-' + Number(code[2]) : null;
    const number = parseChapterNumber(query);
    const label = number === null ? null : '第' + number + '章';
    let visible = 0;
    for (const group of this.list.querySelectorAll<HTMLElement>('.chapter-volume')) {
      let count = 0;
      for (const row of group.querySelectorAll<HTMLElement>('.chapter-entry')) {
        if (lesson) row.hidden = !row.dataset.lessonNumbers?.split(' ').includes(lesson);
        else row.hidden = label === null ? !row.dataset.search?.includes(query) : row.dataset.chapterNumber !== label;
        if (!row.hidden) count++;
      }
      group.hidden = count === 0;
      visible += count;
    }
    this.searchStatus.textContent = query && !visible ? '没有找到课程。可以试章号或更短的关键词。' : '';
    this.searchStatus.hidden = !this.searchStatus.textContent;
  }

  renderResume(order: Chapter[], active: Chapter, save: SaveSnapshot, catalog: Catalog, due: string[]) {
    this.resume.replaceChildren();
    const phase = volumeSections.find(([, start, end]) => {
      const number = order.indexOf(active) + 1;
      return start <= number && number <= end;
    });
    if (phase) this.resume.append(element('p', '', phase[0] + ' · ' + phase[3]));
    const remaining = order.flatMap(chapter => chapter.ids).find(id => !save.completed.includes(id) && lessonOpen(save, catalog, id));
    if (remaining) this.resume.append(this.lessonLink('继续 · ' + catalog[remaining].name, remaining, this.visit));
    for (const id of due) if (catalog[id] && lessonOpen(save, catalog, id)) {
      this.resume.append(this.lessonLink('复习 · ' + catalog[id].name, id));
    }
  }

  renderPortfolio(order: Chapter[], save: SaveSnapshot, catalog: Catalog) {
    const last = order.at(-1);
    const completed = new Set(save.completed);
    this.portfolio.replaceChildren();
    this.portfolio.hidden = last?.id !== 'complete_capstone' || !last.ids.every(id => completed.has(id));
    if (this.portfolio.hidden || !last) return;
    const places = order.filter(chapter => chapter.ids.every(id => completed.has(id))).length;
    const work = element('details');
    work.append(element('summary', '', '结营作品 · ' + last.ids.length + ' 项'),
      element('p', '', places + ' 章全部恢复，完成 ' + completed.size + ' 个任务。保存的项目包含源码、运行命令和标准输入。'));
    for (const id of last.ids) {
      const draft = save.drafts[id];
      const row = element('div', 'portfolio-project');
      row.append(this.lessonLink('打开 · ' + catalog[id].name, id));
      if (draft) {
        const files = Object.keys(parseWorkspace(draft.code).files);
        row.append(element('p', 'caption', files.join(' · ')), button('下载项目草稿', 'text-button', () => {
          const href = URL.createObjectURL(new Blob([draft.code], { type: 'application/json' }));
          const link = element('a');
          link.href = href;
          link.download = id + '.json';
          link.click();
          setTimeout(() => URL.revokeObjectURL(href), 5000);
        }));
      }
      work.append(row);
    }
    this.portfolio.append(work);
  }

  private lessonLink(label: string, id: string, open = this.openLesson) {
    return button(label, 'button secondary', () => {
      this.close();
      open(id);
    });
  }

  entry(chapter: Chapter, catalog: Catalog, open: boolean, current: boolean, state: string) {
    const map = maps[chapter.id];
    const row = button("", "chapter-entry", () => {
      if (!open) return;
      if (current) this.close();
      else this.visit(chapter.id);
    });
    row.dataset.chapter = chapter.id;
    row.dataset.chapterNumber = chapter.number;
    row.dataset.lessonNumbers = chapter.ids.map(id => lessonNumber(catalog[id])).join(' ');
    row.dataset.search = [chapter.number, chapter.title, ...chapter.ids.flatMap(id => {
      const lesson = catalog[id];
      return [lesson.name, lesson.concept, ...(lesson.objectives || []), ...lesson.syntax.map(note => note.code)];
    })].join(' ').toLowerCase();
    row.setAttribute("aria-disabled", String(!open));
    if (current) row.setAttribute("aria-current", "step");
    const info = element("span", "chapter-entry-info");
    info.append(
      element("strong", "", chapter.title),
      element("span", "chapter-entry-place", "地点：" + map.place),
      element("span", "chapter-entry-description", homeward[chapter.id].open),
      element("span", "chapter-entry-state", state),
    );
    row.append(element("span", "chapter-entry-number", chapter.number), info);
    return row;
  }
}
