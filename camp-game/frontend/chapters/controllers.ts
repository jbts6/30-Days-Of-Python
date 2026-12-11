import type { ActionHandler, Chapter, ChapterController, ControllerConstructor, SelectHandler, ShowStep } from '../shared/contracts.js';
import { $, experimentPanels } from '../dom.js';
/** 按需加载当前章节的操作界面。 */
export class ChapterControllers {
  action!: ActionHandler;
  showStep!: ShowStep;
  select!: SelectHandler;
  loaded!: Map<string, ChapterController>;
  factories!: Map<string, ControllerConstructor>;
  current!: string | null;
  constructor(action: ActionHandler, select: SelectHandler, showStep: ShowStep) {
    this.action = action;
    this.showStep = showStep;
    this.select = select;
    this.loaded = new Map();
    this.factories = new Map();
    this.current = null;
  }
  async preload(chapter: Chapter) {
    if (!this.factories.has(chapter.id) && chapter.controller) {
      const module = await chapter.controller();
      this.factories.set(chapter.id, module.default);
    }
  }
  activate(chapter: Chapter) {
    if (chapter.id === this.current) return;
    const Controller = this.factories.get(chapter.id);
    if (Controller && !this.loaded.has(chapter.id)) {
      this.loaded.set(chapter.id, new Controller(this.action, this.select, this.showStep));
    }
    if (this.current) this.loaded.get(this.current)?.deactivate?.();
    this.current = chapter.id;
  }
  async prepare(chapter: Chapter) {
    await this.preload(chapter);
    this.activate(chapter);
  }
  flush() { return (this.current && this.loaded.get(this.current)?.flush?.()) || Promise.resolve(); }
  render(...args: Parameters<ChapterController['render']>) {
    const controller = this.current ? this.loaded.get(this.current) : undefined;
    experimentPanels(!!controller);
    for (const node of document.querySelectorAll<HTMLElement>(".chapter-controls")) node.hidden = node.dataset.chapter !== this.current;
    $("game").classList.toggle("experiment-mode", !!controller);
    $("game").classList.toggle("greenhouse-mode", this.current === "greenhouse");
    controller?.render(...args);
  }
}
