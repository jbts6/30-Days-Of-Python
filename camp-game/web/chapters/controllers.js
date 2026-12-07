/** 按需加载当前章节的操作界面。 */
export class ChapterControllers {
  constructor(action, select, showStep) {
    this.action = action;
    this.showStep = showStep;
    this.select = select;
    this.loaded = new Map();
    this.current = null;
  }
  async prepare(chapter) {
    if (chapter.id === this.current) return;
    this.loaded.get(this.current)?.deactivate?.();
    if (!this.loaded.has(chapter.id) && chapter.controller) {
      const module = await chapter.controller();
      this.loaded.set(chapter.id, new module.default(this.action, this.select, this.showStep));
    }
    this.current = chapter.id;
  }
  flush() { return this.loaded.get(this.current)?.flush() || Promise.resolve(); }
  render(...args) {
    for (const id of ["experiment-controls", "sensor-input", "experiment-results", "run-scene"]) document.getElementById(id).hidden = !this.loaded.has(this.current);
    for (const node of document.querySelectorAll(".chapter-controls")) node.hidden = node.dataset.chapter !== this.current;
    document.getElementById("game").classList.toggle("experiment-mode", this.loaded.has(this.current));
    document.getElementById("game").classList.toggle("greenhouse-mode", this.current === "greenhouse");
    this.loaded.get(this.current)?.render(...args);
  }
}
