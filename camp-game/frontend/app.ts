import { olderSnapshot } from './shared/save-order.js';
import { requiredNode } from './dom.js';
import { errorMessage } from './shared/errors.js';
import type { Action, Catalog, SaveSnapshot } from './shared/contracts.js';
import type { Bootstrap } from './api.js';
import { ServiceError } from './shared/errors.js';
/** 营地协调：服务返回的状态是唯一进度来源。 */
import { request, setToken, setTestChapter, testChapter } from "./api.js";
import { $, toast } from "./dom.js";
import { CampMap, ChapterIndex } from "./map.js";
import { FocusWorkspace } from './focus/workspace.js';
import { TaskPanel } from "./panel.js";
import { CodeEditor } from "./editor.js";
import { SaveSettings } from "./settings.js";
import { homeward } from './chapters/maps.js';
import { chapterFor, chapterTarget } from './chapters/registry.js';
import { ChapterControllers } from './chapters/controllers.js';
import { installCurriculum } from './chapters/curriculum-registry.js';

let save: SaveSnapshot | null = null;
let catalog: Catalog = {};
let current = 'robot';
const catalogChapters = new Set<string>();
let busy = false;
let pendingSelection: { id: string; isCurrent: () => boolean } | null = null;
const actionWaiters: (() => void)[] = [];
const campMap = new CampMap(select, id => testChapter !== null ? navigateTest(id, true) : select(id), act);
const directory = new ChapterIndex(id => campMap.visit(id),
  () => navigateTest(testChapter === null ? chapterFor(current).id : null),
  async id => {
    await select(id);
    if (id === current) campMap.open();
  });
const panel = new TaskPanel(act, id => campMap.visit(id));
const focusWorkspace = new FocusWorkspace();
const editor = new CodeEditor(acceptSave, saveStatus);
const chapterUI = new ChapterControllers(act, id => campMap.visit(id), value => campMap.showStep(value));
editor.beforeRun = () => chapterUI.flush();
editor.onRunStarted = () => panel.workspace.runStarted();
editor.onRunFinished = () => {
  if (save) focusWorkspace.render(catalog[current], save, editor.results.get(current), !!editor.drafts.get(current)?.dirty);
};
const settings = new SaveSettings(editor, async next => {
  current = next.selected;
  acceptSave(next);
  campMap.close();
  saveStatus('已自动保存');
  const chapter = chapterFor(next.selected);
  await Promise.all([loadCatalog(chapter.id), chapterUI.prepare(chapter)]);
});

function saveStatus(message: string, error = false) {
  $("save-status").textContent = testChapter !== null && message === "已自动保存" ? "测试记录已更新" : message;
  $("save-status").classList.toggle("error", error);
  $("retry-save").hidden = !error;
  $("reconnect-service").hidden = !error;
}

function acceptSave(next: SaveSnapshot) {
  if (olderSnapshot(next, save)) return;
  save = next;
  render();
}

function render() {
  if (!save) return;
  focusWorkspace.select(current, save);
  campMap.render(save, current, catalog);
  directory.render(save, catalog, current, testChapter !== null);
  panel.render(save, catalog, current);
  editor.select(current, save);
  const result = editor.results.get(current);
  const dirty = !!editor.drafts.get(current)?.dirty;
  chapterUI.render(save, catalog, current, result, dirty);
  focusWorkspace.render(catalog[current], save, result, dirty);
}

function releaseAction() {
  busy = false;
  const nextAction = actionWaiters.shift();
  if (nextAction) { nextAction(); return; }
  const pending = pendingSelection;
  pendingSelection = null;
  if (pending) select(pending.id, pending.isCurrent);
}
function reflectTestMode() {
  $("settings-button").hidden = testChapter !== null;
  directory.render(save, catalog, current, testChapter !== null);
}

function travelStatus(message: string, error = false) {
  if (directory.dialog.open) directory.status(message);
  else if (error) toast(message, true);
}

/** 目录条目在启动时已可用，进入章节前补齐其课程内容。 */
async function loadCatalog(chapter: string) {
  if (catalogChapters.has(chapter)) return;
  Object.assign(catalog, await request(`/api/catalog/${chapter}`));
  catalogChapters.add(chapter);
}

async function navigateTest(nextChapter: string | null, closeDirectory = false) {
  if (nextChapter === testChapter) return;
  if (busy || editor.active || editor.blocked) return travelStatus("等当前操作完成后再切换。", true);
  busy = true;
  directory.toggle.disabled = true;
  $("game").inert = true;
  travelStatus("正在准备章节…");
  try {
    if (save) {
      await chapterUI.flush();
      await editor.flush();
    }
    const data = await request("/api/bootstrap", "GET", undefined, nextChapter);
    installCurriculum(data.catalog);
    if (data.save) {
      const chapter = chapterFor(data.save.selected);
      await Promise.all([campMap.prepare(chapter), chapterUI.preload(chapter)]);
      campMap.close();
      chapterUI.activate(chapter);
    }
    const url = new URL(location.href);
    if (nextChapter === null) url.searchParams.delete("test");
    else url.searchParams.set("test", nextChapter);
    history.replaceState(history.state, "", url);
    setTestChapter(nextChapter);
    if (data.save) editor.discard(data.save);
    save = null;
    applyBootstrap(data);
    directory.status();
    if (closeDirectory || data.recovery) directory.close();
  } catch (error) { travelStatus(errorMessage(error), true); }
  finally {
    $("game").inert = false;
    reflectTestMode();
    releaseAction();
  }
}
async function select(target: string, isCurrent = () => true): Promise<void> {
  let id: string | undefined = target;
  if (!save || !isCurrent()) return;
  const destination = chapterFor(id);
  if (testChapter !== null && destination && destination.id !== testChapter) return navigateTest(destination.id, true);
  const crossing = destination?.id !== chapterFor(current).id;
  if (destination?.id === id) id = chapterTarget(destination, save, catalog);
  if (!id) return travelStatus("先完成前面的设施，再前往这一章。", true);
  if (busy) { pendingSelection = { id, isCurrent }; return; }
  if (id !== "robot" && !save.completed.includes("robot")) return toast("先叫醒小灯，再去其他地方看看。");
  if (crossing && (editor.active || editor.blocked)) return travelStatus("等当前操作完成后再切换。", true);
  busy = true;
  if (crossing) {
    $("game").inert = true;
    travelStatus("正在准备章节…");
  }
  try {
    await chapterUI.flush();
    await editor.flush();
    if (crossing) await Promise.all([campMap.prepare(destination), chapterUI.preload(destination), loadCatalog(destination.id)]);
    if (!isCurrent()) return;
    const result = await request("/api/actions", "POST", { type: "select", target: id });
    if (!isCurrent()) return;
    if (crossing) campMap.close();
    chapterUI.activate(destination);
    current = id;
    acceptSave(result.save);
    if (crossing) {
      directory.status();
      directory.close();
    } else campMap.open();
  } catch (error) { if (isCurrent()) travelStatus(errorMessage(error), true); }
  finally {
    if (crossing) $("game").inert = false;
    releaseAction();
  }
}

async function act(action: Action): Promise<boolean | undefined> {
  if (!save) return;
  if (busy) { await new Promise<void>(resolve => actionWaiters.push(resolve)); return act(action); }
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
    if (action.type === "activate") {
      if (!$('game').hasAttribute('data-station')) toast(homeward[chapterFor(action.target).id].outcomes[action.target]);
      $("activation").querySelector("button")?.focus({ preventScroll: true });
    }
    else if (focused && $(focused)) $(focused)?.focus({ preventScroll: true });
    else if (action.type === "fit") (document.querySelector<HTMLElement>(".fit-part") || $("code-input")).focus({ preventScroll: true });
    return true;
  } catch (error) {
    toast(errorMessage(error), true);
    saveStatus(error instanceof ServiceError && error.status < 500 ? "已自动保存" : "保存未完成 · 请重试", !(error instanceof ServiceError) || error.status >= 500);
    return false;
  } finally { releaseAction(); }
}

function applyBootstrap(data: Bootstrap) {
  installCurriculum(data.catalog);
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
  const executor = data.executor;
  current = data.save.selected;
  editor.load(data.save, catalog, executor);
  acceptSave(data.save);
  $("connection-state").hidden = true;
  $("reconnect").hidden = true;
  $("task-content").hidden = false;
  $("game").setAttribute("aria-busy", "false");
  saveStatus("已自动保存");
}

async function connect() {
  $("reconnect").disabled = true;
  try {
    const data = await request("/api/bootstrap");
    installCurriculum(data.catalog);
    if (data.save) await chapterUI.prepare(chapterFor(data.save.selected));
    applyBootstrap(data);
  } catch (error) {
    requiredNode($("connection-state"), "p").textContent = errorMessage(error);
    $("connection-state").hidden = false;
    $("reconnect").hidden = false;
    $("game").classList.remove("panel-closed");
    $("game").classList.add("has-panel");
    saveStatus("尚未连接", true);
  } finally {
    $("reconnect").disabled = false;
    reflectTestMode();
  }
}

$("close-panel").addEventListener("click", () => campMap.close());
$("hint-button").addEventListener("click", () => act({ type: "hint", target: current }));
$("reconnect").addEventListener("click", connect);
$("reconnect-service").addEventListener("click", async () => {
  await connect();
  if (save) editor.flush().catch(error => toast(errorMessage(error), true));
});
addEventListener("keydown", event => {
  if (event.defaultPrevented || document.querySelector('dialog[open]')) return;
  if (event.key === "Escape" && document.activeElement !== $("code-input")) campMap.close();
});
await connect();
  catalogChapters.clear();
  for (const lesson of Object.values(catalog)) if (Object.hasOwn(lesson, 'seed')) catalogChapters.add(lesson.chapter);
