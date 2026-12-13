import { $, setInstruction } from '../dom.js';
import type { robotStep } from './robot-step.js';

/** 将当前学习步骤显示在代码输入框旁。 */
export function renderRobotGuide(current: string, step: ReturnType<typeof robotStep> | null) {
  const guide = $("robot-run-guide");
  guide.hidden = current !== "robot";
  $("code-input").setAttribute("aria-describedby", guide.hidden ? "code-help" : "robot-run-note");
  if (guide.hidden || !step) return false;
  guide.dataset.state = step.state;
  const title = $("robot-run-title");
  const note = $("robot-run-note");
  if (title.textContent !== step.title) title.textContent = step.title;
  if (note.textContent !== step.note) {
    setInstruction(note, step.note, ["print", "英文圆括号", "英文引号", "运行代码", "按下唤醒键", "给我一点提示"]);
  }
  if (step.status) $("run-status").textContent = step.status;
  return step.state === "ready";
}
