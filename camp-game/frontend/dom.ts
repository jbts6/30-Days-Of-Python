/** 只以文本创建玩家可变内容。 */
interface PageElements {
  "chapter-index-button": HTMLButtonElement;
  "local-guide-button": HTMLButtonElement;
  "save-status": HTMLElement;
  "retry-save": HTMLButtonElement;
  "reconnect-service": HTMLButtonElement;
  "settings-button": HTMLButtonElement;
  "game": HTMLElement;
  "recovery-panel": HTMLElement;
  "recovery-title": HTMLElement;
  "recovery-message": HTMLElement;
  "recovery-export": HTMLButtonElement;
  "recovery-choose": HTMLButtonElement;
  "recovery-file": HTMLInputElement;
  "recovery-backups-title": HTMLElement;
  "recovery-backups": HTMLElement;
  "recovery-status": HTMLElement;
  "world": HTMLElement;
  "world-title": HTMLElement;
  "journal-list": HTMLOListElement;
  "world-description": HTMLElement;
  "previous-chapter": HTMLButtonElement;
  "chapter-page-number": HTMLElement;
  "chapter-jump-button": HTMLButtonElement;
  "chapter-jump": HTMLDialogElement;
  "chapter-jump-form": HTMLFormElement;
  "chapter-jump-number": HTMLInputElement;
  "chapter-jump-cancel": HTMLButtonElement;
  "chapter-jump-status": HTMLElement;
  "next-chapter": HTMLButtonElement;
  "walk-speed": HTMLButtonElement;
  "follow-robot": HTMLButtonElement;
  "map-overview": HTMLButtonElement;
  "zoom-out": HTMLButtonElement;
  "zoom-in": HTMLButtonElement;
  "map-stage": HTMLElement;
  "map-world": HTMLElement;
  "scene-props": HTMLElement;
  "camp-sign": HTMLElement;
  "camp-sign-read": HTMLButtonElement;
  "camp-sign-name": HTMLElement;
  "camp-sign-welcome": HTMLElement;
  "walking-route": HTMLElement;
  "walk-destination": HTMLElement;
  "walking-robot": HTMLElement;
  "map-effects": HTMLElement;
  "map-hotspots": HTMLElement;
  "story-markers": HTMLElement;
  "scene-observation": HTMLElement;
  "walk-status": HTMLElement;
  "walk-help": HTMLElement;
  "camp-progress": HTMLElement;
  "companion": HTMLElement;
  "companion-message": HTMLElement;
  "task-panel": HTMLElement;
  "close-panel": HTMLButtonElement;
  "lesson-number": HTMLElement;
  "lesson-location": HTMLElement;
  "task-title": HTMLElement;
  "step-indicator": HTMLElement;
  "connection-state": HTMLElement;
  "reconnect": HTMLButtonElement;
  "task-content": HTMLElement;
  "preparation": HTMLElement;
  "programming": HTMLElement;
  "code-goal": HTMLElement;
  "learning-play": HTMLElement;
  "lesson-syntax": HTMLDetailsElement;
  "syntax-notes": HTMLElement;
  "hint-button": HTMLButtonElement;
  "reference-button": HTMLButtonElement;
  "hints": HTMLElement;
  "experiment-controls": HTMLElement;
  "sensor-input": HTMLElement;
  "sensor-source": HTMLElement;
  "code-story": HTMLElement;
  "installed-parts": HTMLElement;
  "project-controls": HTMLElement;
  "project-add-file": HTMLButtonElement;
  "project-delete-file": HTMLButtonElement;
  "project-file-form": HTMLFormElement;
  "project-file-name": HTMLInputElement;
  "project-file-choice": HTMLSelectElement;
  "project-create-file": HTMLButtonElement;
  "project-cancel-file": HTMLButtonElement;
  "project-commands": HTMLTextAreaElement;
  "project-command-help": HTMLElement;
  "project-stdin": HTMLTextAreaElement;
  "project-stdin-help": HTMLElement;
  "project-editor-message": HTMLElement;
  "project-filebar": HTMLElement;
  "project-code-panel": HTMLElement;
  "line-numbers": HTMLElement;
  "code-input": HTMLTextAreaElement;
  "code-help": HTMLElement;
  "robot-run-guide": HTMLElement;
  "robot-run-title": HTMLElement;
  "robot-run-note": HTMLElement;
  "run-code": HTMLButtonElement;
  "cancel-run": HTMLButtonElement;
  "reset-code": HTMLButtonElement;
  "results-panel": HTMLElement;
  "executor-warning": HTMLElement;
  "run-scene": HTMLElement;
  "experiment-results": HTMLElement;
  "experiment-check-title": HTMLElement;
  "experiment-checks": HTMLElement;
  "completion": HTMLElement;
  "project-results": HTMLElement;
  "project-artifacts": HTMLElement;
  "project-artifact-message": HTMLElement;
  "output-title": HTMLElement;
  "run-status": HTMLElement;
  "run-output": HTMLElement;
  "run-message": HTMLElement;
  "activation": HTMLElement;
  "toast": HTMLElement;
  "chapter-index": HTMLDialogElement;
  "chapter-index-title": HTMLElement;
  "chapter-index-close": HTMLButtonElement;
  "test-mode": HTMLButtonElement;
  "test-mode-note": HTMLElement;
  "chapter-index-status": HTMLElement;
  "chapter-index-list": HTMLElement;
  "story-dialog": HTMLDialogElement;
  "story-location": HTMLElement;
  "story-title": HTMLElement;
  "story-lines": HTMLElement;
  "story-close": HTMLButtonElement;
  "story-next": HTMLButtonElement;
  "reference-dialog": HTMLDialogElement;
  "reference-title": HTMLElement;
  "close-reference": HTMLButtonElement;
  "reference-caption": HTMLElement;
  "reference-message": HTMLElement;
  "reference-retry": HTMLButtonElement;
  "reference-content": HTMLElement;
  "save-dialog": HTMLDialogElement;
  "save-dialog-title": HTMLElement;
  "close-settings": HTMLButtonElement;
  "export-save": HTMLButtonElement;
  "choose-save": HTMLButtonElement;
  "save-file": HTMLInputElement;
  "import-preview": HTMLElement;
  "import-description": HTMLElement;
  "confirm-import": HTMLButtonElement;
  "cancel-import": HTMLButtonElement;
  "settings-message": HTMLElement;
  "wardrobe": HTMLDialogElement;
  "wardrobe-title": HTMLElement;
  "close-wardrobe": HTMLButtonElement;
  "wardrobe-choices": HTMLElement;
  "wardrobe-status": HTMLElement;
}
export function $<K extends keyof PageElements>(id: K): PageElements[K];
export function $(id: string): HTMLElement | null;
export function $(id: string): HTMLElement | null { return document.getElementById(id); }

/** 同步章节实验区、传感器和运行反馈的显示状态。 */
export function experimentPanels(visible: boolean) {
  for (const id of ['experiment-controls', 'sensor-input', 'experiment-results', 'run-scene'] as const) $(id).hidden = !visible;
}

/** 取得当前视图模板必须提供的元素。 */
export function requiredNode<T extends Element = HTMLElement>(parent: ParentNode, selector: string): T {
  const node = parent.querySelector<T>(selector);
  if (!node) throw new Error('界面缺少元素 ' + selector);
  return node;
}

export function element<K extends keyof HTMLElementTagNameMap>(tag: K, className = "", text: string | number = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = String(text);
  return node;
}

/** 把指定的操作或关键词标出来，其余内容按原文显示。 */
export function setInstruction(node: HTMLElement, text: string, terms: string[] = []) {
  const parts: (string | HTMLElement)[] = [];
  let offset = 0;
  while (offset < text.length) {
    let start = text.length;
    let match = "";
    for (const term of terms) {
      const index = text.indexOf(term, offset);
      if (term && index >= 0 && (index < start || (index === start && term.length > match.length))) {
        start = index;
        match = term;
      }
    }
    if (!match) break;
    const emphasis = element("mark", "instruction-key");
    emphasis.append(...instructionText(match));
    parts.push(...instructionText(text.slice(offset, start)), emphasis);
    offset = start + match.length;
  }
  node.replaceChildren(...parts, ...instructionText(text.slice(offset)));
  return node;
}

/** 详情首行说明题意，后续每行是一项独立要求。 */
export function lessonDetails(text: string, terms: string[] = []) {
  const [summary, ...steps] = text.split('\n');
  const section = element('section', 'lesson-details');
  const body = element('div');
  body.append(setInstruction(element('p'), summary, terms));
  if (steps.length) {
    const list = element('ol');
    for (const step of steps) list.append(setInstruction(element('li'), step, terms));
    body.append(list);
  }
  section.append(element('h3', '', '详情'), body);
  return section;
}

function instructionText(text: string) {
  const parts: (string | HTMLElement)[] = [];
  let offset = 0;
  for (const match of text.matchAll(/[A-Za-z_][A-Za-z_0-9]*(?:\.[A-Za-z_][A-Za-z_0-9]*)*(?:\(\))?/g)) {
    parts.push(text.slice(offset, match.index), element("code", "instruction-code", match[0]));
    offset = match.index + match[0].length;
  }
  parts.push(text.slice(offset));
  return parts;
}

export function button(text: string, className: string, action: (event: MouseEvent) => unknown) {
  const node = element("button", className, text);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

const shapes: Record<string, string> = {
  battery: "M8 5h8v15H8zM10 2h4v3M10 10h4m-2-2v4M10 16h4",
  antenna: "M12 20v-9m-4 9h8M7 5a7 7 0 0 0 0 10M17 5a7 7 0 0 1 0 10M10 8a3 3 0 0 0 0 4m4-4a3 3 0 0 1 0 4",
  check: "m5 12 4 4L19 6",
  slot: "M5 5h14v14H5zM9 9h6v6H9z",
  sensor: "M5 4h14v16H5zM8 8h8v5H8zM9 17h1m4 0h1",
  robot: "M5 6h14v11H5zM8 10h1m6 0h1M12 6V2M8 17v4m8-4v4M2 9v5m20-5v5M9 14h6",
};

export function icon(kind: string) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", shapes[kind] || shapes.slot);
  svg.append(path);
  return svg;
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;
export function toast(message: string, error = false) {
  clearTimeout(toastTimer);
  $("toast").textContent = message;
  $("toast").classList.toggle("error", error);
  $("toast").hidden = false;
  toastTimer = setTimeout(() => { $("toast").hidden = true; }, 5500);
}
