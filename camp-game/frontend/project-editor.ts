import { errorMessage } from './shared/errors.js';
import type { Lesson } from './shared/contracts.js';
import type { Workspace } from './project-workspace.js';
/** 项目编辑控件；保存与运行仍由 CodeEditor 统一调度。 */
import { $, button, element, requiredNode } from './dom.js';
import { addProjectFile, parseWorkspace, removeProjectFile, serializeWorkspace, validateWorkspace } from './project-workspace.js';

export class ProjectEditor {
  onChange;
  onRun;
  onFileChange;
  workspace: Workspace | null;
  tabs: HTMLButtonElement[];
  disabled;
  id: string | null = null;
  lesson!: Lesson;
  activePath = '';
  error = '';

  constructor(onChange: () => void, onRun: () => void, onFileChange = () => {}) {
    this.onChange = onChange;
    this.onRun = onRun;
    this.onFileChange = onFileChange;
    this.workspace = null;
    this.tabs = [];
    this.disabled = false;
    for (const id of ['project-commands', 'project-stdin'] as const) {
      $(id).addEventListener('input', () => { this.capture(); this.onChange(); });
      $(id).addEventListener('keydown', event => this.keydown(event, $(id)));
    }
    $('project-add-file').addEventListener('click', () => this.openAdd());
    $('project-delete-file').addEventListener('click', () => this.deleteFile());
    $('project-file-form').addEventListener('submit', event => { event.preventDefault(); this.addFile(); });
    $('project-cancel-file').addEventListener('click', () => { $('project-file-form').hidden = true; $('project-add-file').focus(); });
  }

  /** 切换课例或同步存档，不重设正在编辑的相同内容或焦点。 */
 select(id: string, lesson: Lesson, code: string, reset = false) {
    const enabled = !!lesson?.project;
    $('project-controls').hidden = !enabled;
    $('project-filebar').hidden = !enabled;
    if (!enabled) {
      this.workspace = null;
      this.id = null;
      $('project-code-panel').removeAttribute('role');
      $('project-code-panel').removeAttribute('aria-labelledby');
      $('code-input').removeAttribute('aria-label');
      $('code-input').disabled = false;
      return;
    }
    $('project-code-panel').setAttribute('role', 'tabpanel');
    this.lesson = lesson;
    if (this.id === id && this.workspace && serializeWorkspace(this.workspace) === code) return;
    const changed = this.id !== id;
    this.workspace = parseWorkspace(code);
    this.id = id;
 if (changed || reset || !Object.hasOwn(this.workspace.files, this.activePath)) this.activePath = Object.keys(this.workspace.files)[0];
    if (changed) $('project-file-form').hidden = true;
    this.syncInputs();
    this.renderTabs();
    this.showValidation();
  }

  syncInputs() {
    if (!this.workspace) return;
    for (const [id, value] of [['code-input', this.workspace.files[this.activePath] ?? ''], ['project-commands', this.workspace.commands], ['project-stdin', this.workspace.stdin]] as const) {
      if ($(id).value !== value) $(id).value = value;
    }
    $('code-input').setAttribute('aria-label', '编辑文件：' + this.activePath);
  }

  /** 收集三个编辑区域，保持未保存文字完整。 */
  capture() {
    if (!this.workspace) return;
    this.workspace.files[this.activePath] = $('code-input').value;
    this.workspace.commands = $('project-commands').value;
    this.workspace.stdin = $('project-stdin').value;
    this.showValidation();
  }

  /** 返回可存入既有草稿字段的完整项目。 */
  serialize() {
    if (!this.workspace) throw new Error("请先选择项目课程。");
    this.capture();
    return serializeWorkspace(this.workspace);
  }

  showValidation() {
    if (!this.workspace) return "";
    const commands = this.workspace.commands.split(/\r?\n/).filter(line => line.trim());
    const summary = requiredNode($('project-controls'), '.project-run-settings > summary');
    const label = '运行设置 · ' + commands.length + ' 条命令 · 标准输入' + (this.workspace.stdin ? '已填写' : '为空');
    if (summary.textContent !== label) summary.textContent = label;
    this.error = '';
    try { validateWorkspace(this.workspace, this.lesson); }
    catch (error) { this.error = errorMessage(error); }
    $('project-editor-message').textContent = this.error;
    $('project-editor-message').hidden = !this.error;
    return this.error;
  }

  /** 切文件前收集文字，切换不触发一次多余的保存。 */
  switchFile(path: string, focus = false) {
    if (!this.workspace) return;
    if (this.disabled || !Object.hasOwn(this.workspace.files, path)) return;
    this.capture();
    this.activePath = path;
    this.syncInputs();
    $('code-input').scrollTop = 0;
    this.renderTabs();
    if (focus) this.tabs.find(tab => tab.dataset.path === path)?.focus();
    this.onFileChange();
  }

  renderTabs() {
    if (!this.workspace) return;
    this.tabs = Object.keys(this.workspace.files).map((path, index) => {
      const tab = button(path, 'project-file-tab', () => this.switchFile(path, true));
      tab.id = 'project-file-tab-' + index;
      tab.dataset.path = path;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', 'project-code-panel');
      tab.setAttribute('aria-selected', String(path === this.activePath));
      tab.tabIndex = path === this.activePath ? 0 : -1;
      tab.disabled = this.disabled;
      tab.addEventListener('keydown', event => this.tabKey(event, index));
      if (path === this.activePath) $('project-code-panel').setAttribute('aria-labelledby', tab.id);
      return tab;
    });
    $('project-filebar').replaceChildren(...this.tabs);
    this.setDisabled(this.disabled);
  }

  tabKey(event: KeyboardEvent, index: number) {
    const moves: Record<string, number> = { ArrowRight: (index + 1) % this.tabs.length, ArrowLeft: (index + this.tabs.length - 1) % this.tabs.length, Home: 0, End: this.tabs.length - 1 };
    if (Object.hasOwn(moves, event.key)) { event.preventDefault(); this.switchFile(this.tabs[moves[event.key]].dataset.path ?? this.activePath, true); }
  }

  keydown(event: KeyboardEvent, input: HTMLTextAreaElement) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { event.preventDefault(); this.onRun(); }
    if (event.key === 'Tab' && !event.shiftKey && !this.disabled) {
      event.preventDefault();
      input.setRangeText('    ', input.selectionStart, input.selectionEnd, 'end');
      this.capture();
      this.onChange();
    }
  }

  openAdd() {
    if (!this.workspace) return;
    if (this.disabled) return;
    const allowed = this.lesson.project?.allowedFiles;
    const files = this.workspace.files;
    const choices = allowed?.filter(path => !Object.hasOwn(files, path));
    $('project-file-name').hidden = !!allowed;
    $('project-file-choice').hidden = !allowed;
    $('project-file-choice').replaceChildren(...(choices || []).map(path => {
      const option = element('option', '', path); option.value = path; return option;
    }));
    $('project-file-name').value = '';
    $('project-file-form').hidden = false;
    (allowed ? $('project-file-choice') : $('project-file-name')).focus();
  }

  addFile() {
    if (!this.workspace) return;
    if (this.disabled) return;
    this.capture();
    const path = (this.lesson.project?.allowedFiles ? $('project-file-choice') : $('project-file-name')).value;
    try { addProjectFile(this.workspace, path, this.lesson); }
    catch (error) { this.showFileError(error); return; }
    $('project-file-form').hidden = true;
    this.activePath = path;
    this.syncInputs();
    this.renderTabs();
    this.onChange();
    $('code-input').focus();
  }

  deleteFile() {
    if (!this.workspace) return;
 if (this.disabled || !confirm('删除文件「' + this.activePath + '」？重置项目可以找回初始文件。')) return;
    this.capture();
    try { removeProjectFile(this.workspace, this.activePath); }
    catch (error) { this.showFileError(error); return; }
    this.activePath = Object.keys(this.workspace.files)[0];
    this.syncInputs();
    this.renderTabs();
    this.onChange();
    this.tabs[0]?.focus();
  }

  showFileError(error: unknown) {
    $('project-editor-message').textContent = errorMessage(error);
    $('project-editor-message').hidden = false;
  }

  /** 项目运行期间禁用全部编辑控件，旧单文件课程保持原交互。 */
  setDisabled(disabled: boolean) {
    this.disabled = disabled;
    if (!this.workspace) return;
    for (const id of ['code-input', 'project-commands', 'project-stdin', 'project-file-name', 'project-file-choice', 'project-create-file', 'project-cancel-file'] as const) $(id).disabled = disabled;
    for (const tab of this.tabs) tab.disabled = disabled;
    const names = Object.keys(this.workspace.files);
    const files = this.workspace.files;
    const noChoices = this.lesson.project?.allowedFiles?.every(path => Object.hasOwn(files, path));
    $('project-add-file').disabled = disabled || names.length >= 24 || !!noChoices;
    $('project-delete-file').disabled = disabled || names.length <= 1;
  }
}
