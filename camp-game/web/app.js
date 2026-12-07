/** 营地协调：服务返回的状态是唯一进度来源。 */
import { request, setToken } from "./api.js";
import { $, toast } from "./dom.js";
import { CampMap } from "./map.js";
import { TaskPanel } from "./panel.js";
import { CodeEditor } from "./editor.js";
import { SaveSettings } from "./settings.js";
import { chapterFor, chapterTarget } from './chapters/registry.js';
import { ChapterControllers } from './chapters/controllers.js';

let save, catalog, executor, current = "robot";
let busy = false;
let pendingSelection = null;
const actionWaiters = [];
const campMap = new CampMap(select);
const panel = new TaskPanel(act, id => { campMap.close(); campMap.visit(id); });
const editor = new CodeEditor(acceptSave, saveStatus);
const chapterUI = new ChapterControllers(act, select, value => campMap.showStep(value));
editor.beforeRun = () => chapterUI.flush();
const settings = new SaveSettings(editor, async next => {
  current = next.selected;
  await chapterUI.prepare(chapterFor(current));
  acceptSave(next);
  campMap.close();
  saveStatus("已自动保存");
});

function saveStatus(message, error = false) {
  $("save-status").textContent = message;
  $("save-status").classList.toggle("error", error);
  $("retry-save").hidden = !error;
  $("reconnect-service").hidden = !error;
}

function acceptSave(next) {
  if (save?.generation === next.generation && (
    Object.keys(save.chapters).some(key => next.chapters[key].revision < save.chapters[key].revision) ||
    Object.keys(save.drafts).some(id => next.drafts[id].revision < save.drafts[id].revision)
  )) return;
  save = next;
  render();
}

function render() {
  if (!save) return;
  campMap.render(save, current, catalog);
  panel.render(save, catalog, current);
  editor.select(current, save);
  chapterUI.render(save, catalog, current, editor.results.get(current), editor.drafts.get(current)?.dirty);
}

function releaseAction() {
  busy = false;
  const nextAction = actionWaiters.shift();
  if (nextAction) { nextAction(); return; }
  const pending = pendingSelection;
  pendingSelection = null;
  if (pending) select(pending.id, pending.isCurrent);
}
async function select(id, isCurrent = () => true) {
  if (!save || !isCurrent()) return;
  const destination = chapterFor(id);
  if (destination?.id === id) id = chapterTarget(destination, save, catalog);
  if (busy) { pendingSelection = { id, isCurrent }; return; }
  if (id !== "robot" && !save.completed.includes("robot")) return toast("先叫醒小灯，再去其他地方看看。");
  await chapterUI.flush();
  if (!isCurrent()) return;
  if (busy) { pendingSelection = { id, isCurrent }; return; }
  busy = true;
  try {
    await editor.flush();
    await chapterUI.prepare(chapterFor(id));
    if (!isCurrent()) return;
    const result = await request("/api/actions", "POST", { type: "select", target: id });
    if (!isCurrent()) return;
    current = id;
    acceptSave(result.save);
    campMap.open();
  } catch (error) { if (isCurrent()) toast(error.message, true); }
  finally { releaseAction(); }
}

async function act(action) {
  if (!save) return;
  if (busy) { await new Promise(resolve => actionWaiters.push(resolve)); return act(action); }
  busy = true;
  const focused = document.activeElement?.id;
  try {
    saveStatus("正在保存…");
    await editor.flush();
    const result = await request("/api/actions", "POST", action);
    const chapter = chapterFor(action.target);
    if (chapter && result.save.chapters[chapter.id].revision !== save.chapters[chapter.id].revision) {
      for (const id of chapter.ids) editor.results.delete(id);
    }
    acceptSave(result.save);
    saveStatus("已自动保存");
    if (action.type === "collect") toast("物件已放进工具栏。先选中它，再点安装槽。");
    if (action.type === "install") toast("装好了。接下来，让设备听见你写的代码。");
    if (action.type === "activate") {
      toast(catalog[action.target].done);
      if (!chapterFor(action.target).experiment) campMap.close();
    }
    else if (focused && $(focused)) $(focused).focus({ preventScroll: true });
    else if (action.type === "install") $("code-input").focus({ preventScroll: true });
  } catch (error) {
    toast(error.message, true);
    saveStatus(error.status && error.status < 500 ? "已自动保存" : "保存未完成 · 请重试", !error.status || error.status >= 500);
  } finally { releaseAction(); }
}

async function connect() {
  $("reconnect").disabled = true;
  try {
    const data = await request("/api/bootstrap");
    setToken(data.token);
    if (data.recovery) {
      $("game").classList.add("recovery-mode");
      $("game").setAttribute("aria-busy", "false");
      $("recovery-panel").hidden = false;
      $("recovery-message").textContent = data.recovery.message;
      const backups = $("recovery-backups");
      backups.replaceChildren();
      const names = data.recovery.backups || [];
      backups.append(...(names.length ? names.map(name => {
        const item = document.createElement("li");
        item.textContent = name;
        return item;
      }) : [Object.assign(document.createElement("li"), { textContent: "没有找到可用的本机备份。" })]));
      $("connection-state").hidden = true;
      $("task-content").hidden = true;
      saveStatus("存档需要恢复", true);
      $("recovery-export").focus({ preventScroll: true });
      return;
    }
    $("game").classList.remove("recovery-mode");
    $("recovery-panel").hidden = true;
    catalog = data.catalog;
    executor = data.executor;
    current = data.save.selected;
    await chapterUI.prepare(chapterFor(current));
    editor.load(data.save, catalog, executor);
    acceptSave(data.save);
    $("connection-state").hidden = true;
    $("task-content").hidden = false;
    $("game").setAttribute("aria-busy", "false");
    saveStatus("已自动保存");
  } catch (error) {
    $("connection-state").querySelector("p").textContent = error.message;
    $("connection-state").hidden = false;
    $("reconnect").hidden = false;
    $("game").classList.remove("panel-closed");
    $("game").classList.add("has-panel");
    saveStatus("尚未连接", true);
  } finally { $("reconnect").disabled = false; }
}

$("close-panel").addEventListener("click", () => campMap.close());
$("hint-button").addEventListener("click", () => act({ type: "hint", target: current }));
$("reconnect").addEventListener("click", connect);
$("reconnect-service").addEventListener("click", async () => {
  await connect();
  if (save) editor.flush().catch(error => toast(error.message, true));
});
addEventListener("keydown", event => {
  if (document.querySelector('dialog[open]')) return;
  if (event.key === "Escape" && document.activeElement !== $("code-input")) campMap.close();
});
await connect();
