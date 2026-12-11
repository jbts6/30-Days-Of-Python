import { $, button, element, requiredNode } from '../dom.js';

const preferencesKey = 'restart-camp.workspace';
const narrowWorkspace = '(max-width: 980px)';
const minimumWidth = 22;
const maximumWidth = 42;
const defaultWidth = 28;
const maximumMapPercent = 60;

type WorkspacePreferences = { pinned: boolean; width: number; mapWidth: number | null; guideShare: number | null };

function loadPreferences(): WorkspacePreferences {
  try {
    const saved = JSON.parse(localStorage.getItem(preferencesKey) ?? '{}');
    return {
      pinned: saved?.pinned === true,
      width: typeof saved?.width === 'number' && Number.isFinite(saved.width)
        ? Math.min(maximumWidth, Math.max(minimumWidth, saved.width)) : defaultWidth,
      mapWidth: typeof saved?.mapWidth === 'number' && Number.isFinite(saved.mapWidth)
        ? Math.min(maximumMapPercent, Math.max(0, saved.mapWidth)) : null,
      guideShare: typeof saved?.guideShare === 'number' && Number.isFinite(saved.guideShare)
        ? Math.max(0, Math.min(1, saved.guideShare)) : null,
    };
  } catch {
    return { pinned: false, width: defaultWidth, mapWidth: null, guideShare: null };
  }
}

/** 管理地图、课程说明和运行结果的显示，不移动或替换编辑控件。 */
export class WorkspaceLayout {
  private readonly game = $('game');
  private readonly world = $('world');
  private readonly programming = $('programming');
  private readonly guide = requiredNode(this.programming, '.learning-guide');
  private readonly results = $('results-panel');
  private readonly narrow = matchMedia(narrowWorkspace);
  private readonly preferences = loadPreferences();
  private readonly mapDivider = new MapDivider(this.game, this.world, this.preferences, () => this.savePreferences());
  private readonly guideDivider: GuideDivider;
  private readonly guideButton = button('任务与提示', 'text-button', () => this.toggleGuide());
  private readonly mapButton = button('专注代码', 'text-button', () => this.toggleMap());
  private readonly outputButton = button('运行结果', 'text-button', () => this.toggleOutput());
  private readonly returnButton = button('返回工作区', 'button secondary', () => this.toggleMap());
  private readonly closeButton = button('收起结果', 'text-button', () => this.closeOutput());
  private readonly pinButton = button('固定到右侧', 'text-button', () => this.pinOutput());
  private readonly split = element('input');
  private readonly splitControl = element('label', 'workspace-split');
  private lesson = '';
  private available = false;
  private project = false;
  private outputOpen = false;
  private guideOpen = false;
  private editorFocused = false;
  private narrowMapShown = false;

  constructor() {
    this.buildToolbar();
    this.guideDivider = new GuideDivider(this.programming, this.guide, this.preferences, () => this.savePreferences());
    this.buildResultsToolbar();
    this.narrow.addEventListener('change', () => this.update());
    this.game.addEventListener('camp:task-open', () => {
      this.narrowMapShown = false;
      this.update();
    });
    this.game.addEventListener('camp:task-close', () => this.update());
    this.game.addEventListener('keydown', event => this.escape(event));
  }

  private buildToolbar() {
    const toolbar = element('div', 'workspace-toolbar');
    toolbar.setAttribute('role', 'group');
    toolbar.setAttribute('aria-label', '编程工作区');
    this.guide.id = 'workspace-guide';
    this.guideButton.id = 'workspace-guide-toggle';
    this.guideButton.setAttribute('aria-controls', this.guide.id);
    this.mapButton.id = 'workspace-map-toggle';
    this.mapButton.setAttribute('aria-controls', 'world');
    this.outputButton.id = 'workspace-output-toggle';
    this.outputButton.setAttribute('aria-controls', this.results.id);
    toolbar.append(this.guideButton, this.mapButton, this.outputButton);
    this.programming.prepend(toolbar);
    this.returnButton.id = 'workspace-return-editor';
    this.returnButton.hidden = true;
    const mapControls = element('div', 'workspace-map-controls');
    const pager = requiredNode(this.world, '.chapter-pager');
    pager.before(mapControls);
    mapControls.append(pager, requiredNode(this.world, '.map-toolbar'));
    this.world.prepend(this.returnButton);
  }

  private buildResultsToolbar() {
    const toolbar = element('div', 'workspace-result-tools');
    this.closeButton.id = 'workspace-output-close';
    this.pinButton.id = 'workspace-output-pin';
    this.split.type = 'range';
    this.split.id = 'workspace-output-width';
    this.split.min = String(minimumWidth);
    this.split.max = String(maximumWidth);
    this.split.value = String(this.preferences.width);
    this.split.addEventListener('input', () => {
      this.preferences.width = this.split.valueAsNumber;
      this.setWidth();
    });
    this.split.addEventListener('change', () => this.savePreferences());
    this.splitControl.append('结果宽度', this.split);
    toolbar.append(this.splitControl, this.pinButton, this.closeButton);
    const output = requiredNode(this.results, '.output-workspace');
    const body = requiredNode(this.results, '.results-body');
    this.results.prepend(toolbar, body, output);
  }

  /** 同一课程刷新存档时保留玩家当前的工作区选择。 */
  select(lesson: string, available: boolean, openGuide: boolean, canActivate: boolean, project = false) {
    this.project = project;
    if (lesson !== this.lesson || available !== this.available) {
      this.guideOpen = openGuide;
      this.outputOpen = this.preferences.pinned && !this.narrow.matches;
      this.narrowMapShown = false;
    }
    this.lesson = lesson;
    this.available = available;
    this.outputButton.textContent = canActivate ? '结果与试用' : '运行结果';
    this.update();
  }

  private toggleGuide() {
    this.guideOpen = !this.guideOpen;
    this.update();
  }

  private toggleMap() {
    if (this.narrow.matches) {
      this.narrowMapShown = !this.narrowMapShown;
      this.update();
      (this.narrowMapShown ? this.returnButton : this.mapButton).focus();
    } else {
      this.editorFocused = !this.editorFocused;
      this.update();
    }
  }

  private toggleOutput() {
    if (this.outputOpen) this.closeOutput();
    else this.openOutput(true);
  }

  /** 打开结果面板并保留桌面编辑器中的焦点。 */
  runStarted() {
    requiredNode(this.results, '.results-body').scrollTop = 0;
    this.openOutput(false);
  }

  private openOutput(moveFocus: boolean) {
    if (!this.available || this.outputOpen) return;
    this.outputOpen = true;
    this.update();
    if (moveFocus || this.narrow.matches) this.closeButton.focus();
  }

  private closeOutput() {
    const restoreFocus = this.results.contains(document.activeElement);
    this.outputOpen = false;
    this.update();
    if (restoreFocus) this.outputButton.focus();
  }

  private pinOutput() {
    this.preferences.pinned = !this.preferences.pinned;
    this.update();
    this.savePreferences();
  }

  private escape(event: KeyboardEvent) {
    if (!this.available || event.key !== 'Escape' || event.defaultPrevented ||
        !(event.target instanceof Node) ||
        !(this.programming.contains(event.target) || this.results.contains(event.target))) return;
    if (this.outputOpen && (!this.preferences.pinned || this.narrow.matches || this.results.contains(event.target))) {
      this.closeOutput();
    } else if (this.guideOpen) {
      this.guideOpen = false;
      this.update();
      this.guideButton.focus();
    } else return;
    event.preventDefault();
    event.stopPropagation();
  }

  private update() {
    const narrow = this.narrow.matches;
    const mapShown = this.available && narrow && this.narrowMapShown;
    const outputShown = this.available && this.outputOpen && !mapShown;
    const pinned = this.preferences.pinned && !narrow;
    const editorFocused = this.available && this.editorFocused && !narrow;
    this.game.toggleAttribute('data-coding', this.available);
    this.game.toggleAttribute('data-editor-focus', editorFocused);
    this.game.toggleAttribute('data-workspace-map', mapShown);
    this.game.toggleAttribute('data-workspace-pinned', outputShown && (pinned || (this.project && !narrow)));
    this.game.toggleAttribute('data-project-workspace', this.available && this.project);
    const mapBesidePanel = !narrow && !editorFocused && this.game.classList.contains('has-panel');
    this.mapDivider.show(mapBesidePanel);
    this.guide.hidden = !this.available || !this.guideOpen;
    this.guideDivider.show(!this.guide.hidden && !mapShown);
    this.results.hidden = !outputShown;
    $('task-panel').inert = narrow && outputShown;
    this.returnButton.hidden = !mapShown;
    this.pinButton.hidden = narrow;
    this.splitControl.hidden = !pinned;
    this.mapButton.textContent = narrow ? '查看地图' : this.editorFocused ? '显示地图' : '专注代码';
    this.mapButton.setAttribute('aria-expanded', String(narrow ? mapShown : !this.editorFocused));
    this.guideButton.textContent = this.guideOpen ? '收起任务与提示' : '任务与提示';
    this.guideButton.setAttribute('aria-expanded', String(this.guideOpen));
    this.outputButton.setAttribute('aria-expanded', String(outputShown));
    this.pinButton.textContent = pinned ? '取消固定' : '固定到右侧';
    this.pinButton.setAttribute('aria-pressed', String(pinned));
    this.setWidth();
  }

  private setWidth() {
    this.game.style.setProperty('--workspace-result-width', this.preferences.width + '%');
    this.split.setAttribute('aria-valuetext', this.preferences.width + '%');
  }

  private savePreferences() {
    try {
      localStorage.setItem(preferencesKey, JSON.stringify(this.preferences));
    } catch {
      // 存储不可用时，本次打开的页面仍保留设置。
    }
  }
}

/** 为分隔线统一处理鼠标与触摸拖动，结束时保存调整结果。 */
function bindDividerDrag(handle: HTMLElement, axis: 'clientX' | 'clientY',
  size: () => number, change: (size: number) => boolean, save: () => void) {
  let drag: { id: number; position: number; size: number; changed: boolean } | null = null;
  const finish = () => {
    if (!drag) return;
    const { id, changed } = drag;
    drag = null;
    if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id);
    handle.classList.remove('dragging');
    if (changed) save();
  };
  handle.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || drag || handle.getAttribute('aria-disabled') === 'true') return;
    event.preventDefault();
    drag = { id: event.pointerId, position: event[axis], size: size(), changed: false };
    handle.focus({ preventScroll: true });
    handle.setPointerCapture(event.pointerId);
    handle.classList.add('dragging');
  });
  handle.addEventListener('pointermove', event => {
    if (drag?.id === event.pointerId && change(drag.size + event[axis] - drag.position)) drag.changed = true;
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
    handle.addEventListener(type, event => { if (drag?.id === event.pointerId) finish(); });
  }
  return finish;
}

/** 配置分隔线的拖动、方向键和辅助技术属性。 */
function setupDivider(handle: HTMLElement, axis: 'clientX' | 'clientY', label: string, controls: string,
  current: () => number, limits: () => { min: number; max: number }, change: (size: number) => boolean, save: () => void) {
  const horizontal = axis === 'clientY';
  handle.hidden = true;
  handle.tabIndex = 0;
  handle.setAttribute('role', 'separator');
  handle.setAttribute('aria-label', label);
  handle.setAttribute('aria-orientation', horizontal ? 'horizontal' : 'vertical');
  handle.setAttribute('aria-controls', controls);
  handle.addEventListener('keydown', event => {
    let next: number;
    switch (event.key) {
      case horizontal ? 'ArrowUp' : 'ArrowLeft': next = current() - 24; break;
      case horizontal ? 'ArrowDown' : 'ArrowRight': next = current() + 24; break;
      case 'Home': next = limits().min; break;
      case 'End': next = limits().max; break;
      default: return;
    }
    event.preventDefault();
    if (change(next)) save();
  });
  return bindDividerDrag(handle, axis, current, change, save);
}

/** 在提示和编辑器之间分配高度，为代码和运行操作预留空间。 */
class GuideDivider {
  private readonly handle = element('div', 'workspace-guide-divider');
  private readonly editor: HTMLElement;
  private readonly editorControls: Element[];
  private readonly toolbar: HTMLElement;
  private readonly stopDrag: () => void;

  constructor(private readonly programming: HTMLElement, private readonly guide: HTMLElement,
    private readonly preferences: WorkspacePreferences, save: () => void) {
    this.editor = requiredNode(programming, '.editor-workspace');
    this.editorControls = [...this.editor.children].filter(node => !node.classList.contains('code-editor'));
    this.toolbar = requiredNode(programming, '.workspace-toolbar');
    this.stopDrag = setupDivider(this.handle, 'clientY', '调整任务与提示高度', this.guide.id,
      () => this.guide.offsetHeight, () => this.limits(), height => this.change(height), save);
    this.guide.after(this.handle);
    const observer = new ResizeObserver(() => this.refresh());
    for (const node of [this.programming, this.toolbar, this.guide, this.handle, ...this.editorControls]) observer.observe(node);
  }

  show(visible: boolean) {
    if (this.handle.hidden === !visible) return;
    this.handle.hidden = !visible;
    if (visible) this.refresh();
    else this.stopDrag();
  }

  private limits() {
    const styles = getComputedStyle(this.programming);
    const min = parseFloat(styles.getPropertyValue('--workspace-guide-min'));
    const code = parseFloat(styles.getPropertyValue('--workspace-code-height-min'));
    const editorStyle = getComputedStyle(this.editor);
    const trim = this.editor.offsetHeight - this.editor.clientHeight +
      parseFloat(editorStyle.paddingBlockStart) + parseFloat(editorStyle.paddingBlockEnd);
    const controls = this.editorControls.reduce((sum, node) => sum + node.getBoundingClientRect().height, 0);
    const available = this.programming.clientHeight - this.toolbar.offsetHeight - this.handle.offsetHeight - code - trim - controls;
    return { min, max: Math.max(min, Math.floor(available)) };
  }

  private refresh() {
    if (this.handle.hidden) return;
    const { min, max } = this.limits();
    const style = this.programming.style;
    style.setProperty('--workspace-guide-max', max + 'px');
    if (this.preferences.guideShare !== null) {
      style.setProperty('--workspace-guide-size', Math.round(min + (max - min) * this.preferences.guideShare) + 'px');
    }
    const height = this.guide.offsetHeight;
    this.handle.tabIndex = max > min ? 0 : -1;
    this.handle.setAttribute('aria-disabled', String(max === min));
    this.handle.ariaValueMin = String(min);
    this.handle.ariaValueMax = String(max);
    this.handle.ariaValueNow = String(height);
  }

  private change(height: number) {
    const { min, max } = this.limits();
    const pixels = Math.round(Math.max(min, Math.min(max, height)));
    if (max === min || pixels === this.guide.offsetHeight) return false;
    this.preferences.guideShare = (pixels - min) / (max - min);
    this.refresh();
    return true;
  }
}

/** 调节桌面分栏，并把可用范围同步给键盘和辅助技术。 */
class MapDivider {
  private readonly handle = element('div', 'workspace-map-divider');
  private readonly stopDrag: () => void;

  constructor(private readonly game: HTMLElement, private readonly world: HTMLElement,
    private readonly preferences: WorkspacePreferences, save: () => void) {
    this.stopDrag = setupDivider(this.handle, 'clientX', '调整地图宽度', 'world task-panel',
      () => this.world.getBoundingClientRect().width, () => this.limits(), width => this.change(width), save);
    this.world.after(this.handle);
    new ResizeObserver(() => this.refresh()).observe(this.game);
  }

  show(visible: boolean) {
    this.handle.hidden = !visible;
    if (visible) this.refresh();
    else {
      this.stopDrag();
      this.game.style.removeProperty('--workspace-map-preferred');
    }
  }

  private limits() {
    const total = this.game.clientWidth;
    const styles = getComputedStyle(this.game);
    const min = parseFloat(styles.getPropertyValue('--workspace-map-min'));
    const editor = parseFloat(styles.getPropertyValue('--workspace-code-min'));
    // 进入编程时会展开固定的结果区，提前为它预留宽度。
    const output = this.preferences.pinned
      ? parseFloat(styles.getPropertyValue('--workspace-result-min')) : 0;
    const max = Math.max(min, Math.min(Math.floor(total * maximumMapPercent / 100), total - editor - output));
    return { total, min, max };
  }

  private refresh() {
    if (this.handle.hidden) return;
    const { total, min, max } = this.limits();
    const preferred = this.preferences.mapWidth;
    if (preferred === null) this.game.style.removeProperty('--workspace-map-preferred');
    const width = preferred === null ? this.world.getBoundingClientRect().width : total * preferred / 100;
    const pixels = Math.max(min, Math.min(max, Math.round(width)));
    if (preferred !== null) this.game.style.setProperty('--workspace-map-preferred', pixels + 'px');
    this.handle.ariaValueMin = String(min);
    this.handle.ariaValueMax = String(max);
    this.handle.ariaValueNow = String(pixels);
    this.handle.ariaValueText = '地图占 ' + Math.round(pixels * 100 / total) + '%';
  }

  private change(width: number) {
    const { total, min, max } = this.limits();
    const pixels = Math.max(min, Math.min(max, Math.round(width)));
    if (pixels === Math.round(this.world.getBoundingClientRect().width)) return false;
    this.preferences.mapWidth = pixels * 100 / total;
    this.refresh();
    return true;
  }
}
