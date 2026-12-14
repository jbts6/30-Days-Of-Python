import { robotStep } from './editor/robot-step.js';
import { renderResult } from './editor/result-view.js';
import { errorMessage, ServiceError } from './shared/errors.js';
import { $, button, requiredNode, toast } from './dom.js';
import type { Catalog, Draft, Executor, RunResult, SaveSnapshot } from './shared/contracts.js';
type ActiveRun = Draft & { id: string; runId: string; generation: string; experimentRevision: number };
/** 保留光标的草稿编辑与串行保存，以及真实执行状态。 */
import { request } from "./api.js";
import { chapterFor, stateRevision } from './chapters/registry.js';
import { explainFailure } from './error-explainer.js';
import { ProjectEditor } from './project-editor.js';
import { ProjectResults } from './project-results.js';
import { parseWorkspace, validateWorkspace } from './project-workspace.js';

export { showOutput } from './editor/result-view.js';

export class CodeEditor {
  private readonly reuseButton = button('沿用上一关代码', 'text-button', () => this.reusePreviousCode());
  onSave;
  onStatus;
  drafts;
  results;
  current: string | null;
  active: ActiveRun | null;
  chain: Promise<void>;
  timer: number | undefined;
  blocked;
  projectEditor;
  projectResults;
  catalog!: Catalog;
  executor!: Executor;
  save!: SaveSnapshot;
  beforeRun?: () => Promise<unknown>;
  onRunStarted?: () => void;
  onRunFinished?: () => void;

  constructor(onSave: (save: SaveSnapshot) => void, onStatus: (message: string, error?: boolean) => void) {
    this.onSave = onSave;
    this.onStatus = onStatus;
    this.drafts = new Map<string, Draft & { dirty: boolean }>();
    this.results = new Map<string, RunResult>();
    this.current = null;
    this.active = null;
    this.chain = Promise.resolve();
    this.timer = undefined;
    this.blocked = false;
    this.projectEditor = new ProjectEditor(() => this.input(), () => this.run(), () => this.lineNumbers());
    this.projectResults = new ProjectResults();
    this.reuseButton.hidden = true;
    $('project-filebar').after(this.reuseButton);
    $("code-input").addEventListener("input", () => this.input());
    $("code-input").addEventListener("scroll", () => { $("line-numbers").scrollTop = $("code-input").scrollTop; });
    $("code-input").addEventListener("keydown", event => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") { event.preventDefault(); this.run(); }
      if (this.current && event.key === 'Tab' && !event.shiftKey && (this.catalog?.[this.current]?.project || chapterFor(this.current)?.experiment)) {
        event.preventDefault();
        const input = $("code-input");
        input.setRangeText('    ', input.selectionStart, input.selectionEnd, 'end');
        this.input();
      }
    });
    $("run-code").addEventListener("click", () => this.run());
    $("cancel-run").addEventListener("click", () => this.cancel());
    $("reset-code").addEventListener("click", () => this.reset());
    $("retry-save").addEventListener("click", () => this.flush().catch(error => toast(errorMessage(error), true)));
    addEventListener("beforeunload", event => {
      if ([...this.drafts.values()].some(d => d.dirty)) { event.preventDefault(); event.returnValue = ""; }
    });
  }

  load(save: SaveSnapshot, catalog: Catalog, executor: Executor) {
    this.catalog = catalog;
    this.executor = executor;
    for (const [id, draft] of Object.entries(save.drafts)) {
      const local = this.drafts.get(id);
      if (!local) this.drafts.set(id, { ...draft, dirty: false });
      else if (!local.dirty) { local.code = draft.code; local.revision = draft.revision; }
      else local.revision = draft.revision;
    }
    $("executor-warning").hidden = executor.available;
    $("executor-warning").textContent = executor.message;
  }

  private draftFor(id: string) {
    const draft = this.drafts.get(id);
    if (!draft) throw new Error("当前课程缺少草稿，请重新连接营地。");
    return draft;
  }

  select(id: string, save: SaveSnapshot) {
    this.save = save;
    const changed = this.current !== id;
    if (changed) this.projectResults.clear();
    this.current = id;
    const lesson = this.catalog[id];
    this.projectEditor.select(id, lesson, this.draftFor(id).code);
    if (lesson.project) {
      if (changed) $("code-input").scrollTop = 0;
    } else if (changed) {
      $("code-input").value = this.draftFor(id).code;
      $("code-input").scrollTop = 0;
    } else if (!this.draftFor(id).dirty && $("code-input").value !== this.draftFor(id).code) {
      $("code-input").value = this.draftFor(id).code;
    }
    this.lineNumbers();
    this.displayResult(save);
    this.buttons();
  }

  input() {
    if (!this.current) return;
    const draft = this.draftFor(this.current);
    draft.code = this.catalog[this.current].project ? this.projectEditor.serialize() : $("code-input").value;
    draft.dirty = true;
    this.keepLastOutput(this.current);
    this.projectResults.clear();
    this.onSave(this.save);
    const invalid = !!this.catalog[this.current].project && !!this.projectEditor.error;
    this.onStatus(invalid ? '尚未保存 · 请检查项目内容' : "正在保存…", invalid);
    this.lineNumbers();
    this.buttons();
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush().catch(error => toast(errorMessage(error), true)), 450);
  }

  private keepLastOutput(id: string) {
    const result = this.results.get(id);
    if (this.catalog[id].project || (result && !['succeeded', 'failed'].includes(result.status))) {
      this.results.delete(id);
      return;
    }
    if (result) {
      result.stale = true;
      return;
    }
    const proof = this.save.ready[id];
    if (proof) {
      this.results.set(id, {
        status: 'succeeded', stale: true, stdout: proof.output,
        experiment: { revision: proof.state_revision, checks: proof.checks },
      });
    }
  }

  lineNumbers() {
    const count = Math.min(600, $("code-input").value.split("\n").length);
    const result = this.current ? this.results.get(this.current) : null;
    const errorLine = this.current && result?.status === "failed" && !result.stale && !this.catalog[this.current]?.project
      ? explainFailure(result, chapterFor(this.current)?.id).line : null;
    const numbers = $("line-numbers");
    numbers.replaceChildren(...Array.from({ length: count }, (_, index) => {
      const line = document.createElement("span");
      line.textContent = String(index + 1);
      if (index + 1 === errorLine) line.classList.add("error-line");
      return line;
    }));
  }

  flush() {
    clearTimeout(this.timer);
    this.chain = this.chain.catch(error => {
      console.warn("上次草稿保存未完成，正在重试：", errorMessage(error));
    }).then(async () => {
      for (const [id, draft] of this.drafts) {
        while (draft.dirty) {
          const code = draft.code;
          try {
            if (this.catalog[id]?.project) validateWorkspace(parseWorkspace(code), this.catalog[id]);
            const data = await request(`/api/drafts/${id}`, "PUT", { code, revision: draft.revision });
            draft.revision = data.save.drafts[id].revision;
            draft.dirty = draft.code !== code;
            this.onSave(data.save);
          } catch (error) {
            if (error instanceof ServiceError) draft.revision = error.draftRevision(id) ?? draft.revision;
            this.onStatus("尚未保存 · 请重试", true);
            throw error;
          }
        }
      }
      this.onStatus("已自动保存");
    });
    return this.chain;
  }

  async run() {
    if (this.active || this.blocked || !this.current) return;
    this.onRunStarted?.();
    this.blocked = true;
    this.buttons();
    const id = this.current;
    this.projectResults.clear();
    if (this.catalog[id].project) { this.results.delete(id); this.displayResult(); }
    try {
      if (this.beforeRun) await this.beforeRun();
      await this.flush();
      const { code, revision } = this.draftFor(id);
      if (!code.trim()) {
        this.results.set(id, {
          status: 'incomplete', stdout: '',
          message: id === 'robot' ? '先写下第一句问候，再运行。' : '先根据题目和提示写好代码，再运行。',
        });
        return;
      }
      const generation = this.save.generation;
      const experimentRevision = stateRevision(this.save, id);
      const started = await request("/api/runs", "POST", { lesson: id, code, revision });
      this.active = { id, runId: started.run_id, code, revision, generation, experimentRevision };
      this.results.set(id, { status: "running", stdout: "", message: this.catalog[id].project ? '正在运行项目，请稍候…' : "Python 正在设备里运行…" });
      if (this.save.ready[id] && this.save.generation === generation) {
        this.onSave({ ...this.save, ready: { ...this.save.ready, [id]: undefined } });
      }
      this.displayResult();
      this.buttons();
      await this.poll();
    } catch (error) {
      this.results.set(id, { status: "unavailable", stdout: "", message: errorMessage(error) });
      toast(errorMessage(error), true);
    } finally {
      this.active = null;
      this.blocked = false;
      this.displayResult();
      this.buttons();
      this.onRunFinished?.();
    }
  }

  async poll() {
    if (!this.active) return;
    const { id, runId, code, revision, generation, experimentRevision } = this.active;
    let failures = 0;
    const attempts = this.catalog[id].project ? 720 : 240;
    for (let attempt = 0; attempt < attempts; attempt++) {
      await new Promise(resolve => setTimeout(resolve, 250));
      let result;
      try { result = await request(`/api/runs/${runId}`); failures = 0; }
      catch (error) { if (++failures >= 3) throw error; continue; }
      const draft = this.drafts.get(id);
      const changedScene = this.save.generation !== generation || stateRevision(this.save, id) !== experimentRevision;
      const outdated = changedScene || this.current !== id || !draft || draft.dirty || draft.code !== code || draft.revision !== revision;
      if (outdated) {
        result.stale = true;
        result.message = "这是先前版本的运行结果，没有改变当前进度。";
      }
      if (changedScene) this.results.delete(id);
      else this.results.set(id, result);
      if (!outdated && result.save) this.onSave(result.save);
      if (result.status !== "running") return;
    }
    throw new Error("运行结果还没有返回。可以停止运行，再重新连接营地。");
  }

  async cancel() {
    if (!this.active) return;
    try {
      await request(`/api/runs/${this.active.runId}`, "DELETE");
      $("run-message").textContent = "正在停止，本次结果不会应用。";
      $("cancel-run").disabled = true;
    } catch (error) { toast(errorMessage(error), true); }
  }

  private previousDraft() {
    const id = this.current;
    if (!id || this.catalog[id].project || this.catalog[id].seed || this.draftFor(id).code !== '') return;
    const order = chapterFor(id).ids;
    const previous = order[order.indexOf(id) - 1];
    if (!previous || !this.catalog[previous] || this.catalog[previous].project) return;
    const code = this.save.drafts[previous]?.code;
    if (!this.save.completed.includes(previous) || !code?.trim()) return;
    return { code, name: this.catalog[previous].name };
  }

  private reusePreviousCode() {
    const input = $('code-input');
    if (this.active || this.blocked || input.value) return;
    const previous = this.previousDraft();
    if (!previous) return;
    input.setRangeText(previous.code, 0, 0, 'start');
    this.input();
    input.focus({ preventScroll: true });
    toast(`已从「${previous.name}」复制代码。这里的修改不会影响上一关。`);
  }

  reset() {
    if (!this.current) return;
    if (this.active || this.blocked) return;
    const draft = this.draftFor(this.current);
    const lesson = this.catalog[this.current];
    const seed = lesson.seed;
    const question = lesson.project
      ? "重置项目代码和运行设置？通关进度会保留。"
      : lesson.validator ? "恢复本关的方法框架？当前草稿会被替换，通关进度会保留。"
      : "清空这一关的代码草稿？通关进度会保留。";
    if (draft.code !== seed && !confirm(question)) return;
    if (lesson.project) this.projectEditor.select(this.current, lesson, seed, true);
    else {
      $("code-input").value = seed;
      $("code-input").scrollTop = 0;
    }
    this.input();
  }

  displayResult(save = this.save) {
    if (!this.current) return;
    const result = this.results.get(this.current);
    const previous = !this.drafts.get(this.current)?.dirty && save?.ready[this.current];
  const step = this.current === 'robot' ? robotStep(result, !!previous,
    !!this.draftFor('robot').code.trim(), this.save.completed.includes('robot')) : null;
    renderResult(this.current, chapterFor(this.current).id, !!this.catalog[this.current].project,
      result, previous, this.save.completed.includes(this.current), this.projectResults, step);
    this.lineNumbers();
  }

  buttons() {
    const running = !!this.active || this.blocked;
    const project = !!this.current && !!this.catalog?.[this.current]?.project;
    const runButton = $("run-code");
    runButton.disabled = running || (project && !!this.projectEditor.error);
    runButton.setAttribute('aria-busy', String(running));
    requiredNode(runButton, "span").textContent = running ? project ? '项目正在运行…' : "Python 正在运行…" : project ? '运行项目' : "运行代码";
    $("cancel-run").hidden = !this.active;
    $("cancel-run").disabled = false;
    $("reset-code").disabled = running;
    this.reuseButton.hidden = !this.previousDraft();
    this.reuseButton.disabled = running;
    this.projectEditor.setDisabled(running);
  }

  discard(save: SaveSnapshot) {
    this.projectResults.clear();
    this.drafts.clear();
    this.results.clear();
    this.current = null;
    this.load(save, this.catalog, this.executor);
  }
}
