/** 保留光标的草稿编辑与串行保存，以及真实执行状态。 */
import { request } from "./api.js";
import { $, toast } from "./dom.js";
import { isGreenhouse } from './greenhouse.js';

export function showOutput(node, output) { node.textContent = output; }

export class CodeEditor {
  constructor(onSave, onStatus) {
    this.onSave = onSave;
    this.onStatus = onStatus;
    this.drafts = new Map();
    this.results = new Map();
    this.current = null;
    this.active = null;
    this.chain = Promise.resolve();
    this.timer = null;
    this.blocked = false;
    $("code-input").addEventListener("input", () => this.input());
    $("code-input").addEventListener("scroll", () => { $("line-numbers").scrollTop = $("code-input").scrollTop; });
    $("code-input").addEventListener("keydown", event => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") { event.preventDefault(); this.run(); }
      if (event.key === 'Tab' && !event.shiftKey && isGreenhouse(this.current)) {
        event.preventDefault();
        const input = $("code-input");
        input.setRangeText('    ', input.selectionStart, input.selectionEnd, 'end');
        this.input();
      }
    });
    $("run-code").addEventListener("click", () => this.run());
    $("cancel-run").addEventListener("click", () => this.cancel());
    $("reset-code").addEventListener("click", () => this.reset());
    $("retry-save").addEventListener("click", () => this.flush().catch(error => toast(error.message, true)));
    addEventListener("beforeunload", event => {
      if ([...this.drafts.values()].some(d => d.dirty)) { event.preventDefault(); event.returnValue = ""; }
    });
  }

  load(save, catalog, executor) {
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

  select(id, save) {
    this.save = save;
    if (this.current !== id) {
      this.current = id;
      $("code-input").value = this.drafts.get(id).code;
      $("code-input").scrollTop = 0;
    } else if (!this.drafts.get(id).dirty && $("code-input").value !== this.drafts.get(id).code) {
      $("code-input").value = this.drafts.get(id).code;
    }
    this.lineNumbers();
    this.displayResult(save);
    this.buttons();
  }

  input() {
    const draft = this.drafts.get(this.current);
    draft.code = $("code-input").value;
    draft.dirty = true;
    this.results.delete(this.current);
    this.onSave(this.save);
    this.onStatus("正在保存…");
    this.lineNumbers();
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush().catch(error => toast(error.message, true)), 450);
  }

  lineNumbers() {
    const count = Math.min(600, $("code-input").value.split("\n").length);
    $("line-numbers").textContent = Array.from({ length: count }, (_, index) => index + 1).join("\n");
  }

  flush() {
    clearTimeout(this.timer);
    this.chain = this.chain.catch(error => {
      console.warn("上次草稿保存未完成，正在重试：", error.message);
    }).then(async () => {
      for (const [id, draft] of this.drafts) {
        while (draft.dirty) {
          const code = draft.code;
          try {
            const data = await request("/api/drafts/" + id, "PUT", { code, revision: draft.revision });
            draft.revision = data.save.drafts[id].revision;
            draft.dirty = draft.code !== code;
            this.onSave(data.save);
          } catch (error) {
            if (error.save) draft.revision = error.save.drafts[id].revision;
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
    if (this.active || this.blocked) return;
    this.blocked = true;
    this.buttons();
    const id = this.current;
    try {
      if (this.beforeRun) await this.beforeRun();
      await this.flush();
      const { code, revision } = this.drafts.get(id);
      const generation = this.save.generation;
      const experimentRevision = this.save.greenhouse.revision;
      const started = await request("/api/runs", "POST", { lesson: id, code, revision });
      this.active = { id, runId: started.run_id, code, revision, generation, experimentRevision };
      this.results.set(id, { status: "running", stdout: "", message: "Python 正在设备里运行…" });
      this.displayResult();
      this.buttons();
      await this.poll();
    } catch (error) {
      this.results.set(id, { status: "unavailable", stdout: "", message: error.message });
      toast(error.message, true);
    } finally {
      this.active = null;
      this.blocked = false;
      this.displayResult();
      this.buttons();
    }
  }

  async poll() {
    const { id, runId, code, revision, generation, experimentRevision } = this.active;
    let failures = 0;
    for (let attempt = 0; attempt < 240; attempt++) {
      await new Promise(resolve => setTimeout(resolve, 250));
      let result;
      try { result = await request("/api/runs/" + runId); failures = 0; }
      catch (error) { if (++failures >= 3) throw error; continue; }
      const draft = this.drafts.get(id);
      const outdated = isGreenhouse(id) && (
        this.current !== id || draft.dirty || draft.code !== code || draft.revision !== revision ||
        this.save.generation !== generation || this.save.greenhouse.revision !== experimentRevision
      );
      if (outdated) {
        result.stale = true;
        result.message = "这是先前版本的运行结果，没有改变当前进度。";
      }
      this.results.set(id, result);
      if (!outdated) this.onSave(result.save);
      if (result.status !== "running") return;
    }
    throw new Error("运行结果还没有返回。可以停止运行，再重新连接营地。");
  }

  async cancel() {
    if (!this.active) return;
    try {
      await request("/api/runs/" + this.active.runId, "DELETE");
      $("run-message").textContent = "正在停止，本次结果不会应用。";
      $("cancel-run").disabled = true;
    } catch (error) { toast(error.message, true); }
  }

  reset() {
    if (this.active) return;
    const draft = this.drafts.get(this.current);
    const seed = this.catalog[this.current].seed;
    if (draft.code !== seed && !confirm("用课程示例替换当前草稿？已经修好的设施会保留。")) return;
    $("code-input").value = seed;
    this.input();
  }

  displayResult(save) {
    if (!this.current) return;
    const result = this.results.get(this.current);
    const previous = !this.drafts.get(this.current)?.dirty && save?.ready[this.current];
    const hasOutput = result && result.status !== 'running';
    const output = hasOutput ? result.stdout || (isGreenhouse(this.current) ? '（本次没有输出，装置保持关闭。）' : '（本次没有输出。）') : previous ? previous.output || '（本次没有输出，装置保持关闭。）' : "运行之后，设备会把结果显示在这里。";
    showOutput($("run-output"), output);
    const labels = { running: "运行中", succeeded: "运行成功", failed: "出现错误", timeout: "运行已超时", cancelled: "已停止", output_limit: "输出过多", unavailable: "暂时不可用" };
    $("run-status").textContent = result?.stale ? "先前版本" : result ? labels[result.status] : previous ? "目标已达标" : "等待运行";
    $("run-output").classList.toggle("error", !!result && !["running", "succeeded", "cancelled"].includes(result.status));
    $("run-message").textContent = result ? this.explain(result) : previous ? "代码目标已达标，可以现场试用设备了。" : "";
  }

  explain(result) {
    if (result.status !== "failed") return result.message;
    if (result.stdout.includes('IndentationError')) return 'if 或 else 后的代码需要缩进。下一行开头用四个空格，或在这里按 Tab。原始错误保留在上面。';
    if (isGreenhouse(this.current) && result.stdout.includes('SyntaxError')) return '检查 if 条件和 else 的末尾是否有英文冒号 :，下一行是否缩进四个空格。';
    if (result.stdout.includes("SyntaxError")) return "符号好像没配对。检查英文括号 ( )、两端引号，以及报错指向的那一行。原始错误在上面。";
    if (result.stdout.includes("NameError")) return "Python 没找到这个名字。检查变量的拼写；普通文字要放在引号里。";
    if (result.stdout.includes("TypeError")) return "这两种内容暂时不能这样放在一起。检查数字和带引号的文字有没有混用。";
    if (result.stdout.includes("ZeroDivisionError")) return "数字不能除以 0。换一个除数再试试，原始错误保留在上面。";
    return result.message;
  }

  buttons() {
    const running = !!this.active || this.blocked;
    $("run-code").disabled = running;
    $("run-code").querySelector("span").textContent = running ? "Python 正在运行…" : "运行代码";
    $("cancel-run").hidden = !this.active;
    $("cancel-run").disabled = false;
    $("reset-code").disabled = running;
  }

  discard(save) {
    this.drafts.clear();
    this.results.clear();
    this.current = null;
    this.load(save, this.catalog, this.executor);
  }
}
