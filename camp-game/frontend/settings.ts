import { errorMessage, isRecord } from './shared/errors.js';
import type { SaveSnapshot } from './shared/contracts.js';
import type { CodeEditor } from './editor.js';
import { request } from "./api.js";
import { $, toast } from "./dom.js";

/** 读取存档并提取预览信息，版本兼容和完整性由服务端校验。 */
async function readSaveFile(file: File) {
  if (file.size > 8 * 1024 * 1024) throw new Error("存档文件超过 8 MiB，请选择营地导出的 JSON 存档。");
  const snapshot: unknown = JSON.parse(await file.text());
  if (!isRecord(snapshot) || typeof snapshot.schema_version !== "number" ||
      !Number.isInteger(snapshot.schema_version) || snapshot.schema_version < 1 || !Array.isArray(snapshot.completed)) {
    throw new Error("没有识别到营地存档格式。");
  }
  return { snapshot, completedCount: snapshot.completed.length };
}

/** 导出和带预览确认的存档恢复。 */
export class SaveSettings {
  editor;
  onRestore;
  candidate: unknown;

  constructor(editor: CodeEditor, onRestore: (save: SaveSnapshot) => Promise<void>) {
    this.editor = editor;
    this.onRestore = onRestore;
    this.candidate = null;
    $("settings-button").addEventListener("click", () => this.open());
    $("close-settings").addEventListener("click", () => $("save-dialog").close());
    $("save-dialog").addEventListener("close", () => $("settings-button").focus());
    $("export-save").addEventListener("click", () => this.export());
    $("choose-save").addEventListener("click", () => {
      $("save-file").value = "";
      $("save-file").click();
    });
    $("save-file").addEventListener("change", () => this.preview());
    $("confirm-import").addEventListener("click", () => this.restore());
    $("cancel-import").addEventListener("click", () => this.clearPreview());
    $("recovery-export").addEventListener("click", () => this.exportRawRecovery());
    $("recovery-choose").addEventListener("click", () => {
      $("recovery-file").value = "";
      $("recovery-file").click();
    });
    $("recovery-file").addEventListener("change", () => this.importRecoveryFile());
  }

  open() {
    this.clearPreview();
    $("settings-message").textContent = "";
    $("save-dialog").showModal();
  }

  clearPreview() {
    this.candidate = null;
    $("import-preview").hidden = true;
  }

  async export() {
    $("export-save").disabled = true;
    try {
      await this.editor.flush();
      const result = await request("/api/save/export");
      if (!('save' in result)) throw new Error('存档需要恢复，请先导出原文。');
      const blob = new Blob([JSON.stringify(result.save, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "重启营地-存档-" + new Date().toISOString().slice(0, 10) + ".json";
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      $("settings-message").textContent = "存档已导出。把这个文件留好，下次可以从这里继续。";
    } catch (error) { $("settings-message").textContent = errorMessage(error); }
    finally { $("export-save").disabled = false; }
  }

  async preview() {
    this.clearPreview();
    const file = $("save-file").files?.[0];
    if (!file) return;
    try {
      const { snapshot, completedCount } = await readSaveFile(file);
      this.candidate = snapshot;
      $("import-description").textContent = file.name + " · 已完成 " + completedCount + " 个任务。恢复后会用这份进度和草稿替换当前存档。";
      $("import-preview").hidden = false;
      $("settings-message").textContent = "";
      $("confirm-import").focus();
    } catch (error) { $("settings-message").textContent = "无法读取存档：" + errorMessage(error); }
  }

  async restore() {
    if (!this.candidate) return;
    if (this.editor.active) {
      $("settings-message").textContent = "代码还在运行，先停止或等它结束，再恢复存档。";
      return;
    }
    $("confirm-import").disabled = true;
    try {
      await this.editor.flush();
      const result = await request("/api/save/import", "POST", { save: this.candidate });
      this.editor.discard(result.save);
      await this.onRestore(result.save);
      this.clearPreview();
      $("save-dialog").close();
      toast("存档已恢复。覆盖前的营地已保留一份本机备份。");
    } catch (error) { $("settings-message").textContent = errorMessage(error); }
    finally { $("confirm-import").disabled = false; }
  }

  async exportRawRecovery() {
    const button = $("recovery-export");
    button.disabled = true;
    $("recovery-status").textContent = "正在读取原始存档……";
    try {
      const result = await request("/api/save/export");
      if (!('raw_snapshot' in result)) throw new Error('当前存档已恢复。');
      const blob = new Blob([result.raw_snapshot], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = result.filename || "重启营地-损坏存档原文.json";
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      $("recovery-status").textContent = "原始 JSON 已导出；数据库内容保持不变。";
    } catch (error) {
      $("recovery-status").textContent = "无法导出原文：" + errorMessage(error);
    } finally {
      button.disabled = false;
    }
  }

  async importRecoveryFile() {
    const file = $("recovery-file").files?.[0];
    if (!file) return;
    const button = $("recovery-choose");
    button.disabled = true;
    $("recovery-status").textContent = "正在校验备份并先保护原存档……";
    try {
      const { snapshot } = await readSaveFile(file);
      await this.editor.flush();
      await request("/api/save/import", "POST", { save: snapshot });
      $("recovery-status").textContent = "存档已恢复。正在重新打开营地……";
      location.reload();
    } catch (error) {
      $("recovery-status").textContent = "恢复未完成：" + errorMessage(error);
    } finally {
      button.disabled = false;
    }
  }
}
