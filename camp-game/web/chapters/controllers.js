/** 按需加载当前章节的操作界面。 */
export class ChapterControllers {
  constructor(action, select) {
    this.action = action;
    this.select = select;
    this.loaded = new Map();
    this.current = null;
  }
  async prepare(chapter) {
    if (chapter.id === this.current) return;
    if (!this.loaded.has(chapter.id) && chapter.controller) {
      const module = await chapter.controller();
      this.loaded.set(chapter.id, new module.default(this.action, this.select));
    }
    this.current = chapter.id;
  }
  flush() { return this.loaded.get(this.current)?.flush() || Promise.resolve(); }
  render(...args) {
    for (const controller of this.loaded.values()) controller.render(...args);
  }
}
