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
    setInstruction(note, step.note, ["运行代码", "只改引号里的字", "再运行一次", "再运行", "按下唤醒键", "输出区的说明"]);
  }
  $("select-greeting").hidden = !step.select;
  if (step.status) $("run-status").textContent = step.status;
  return step.state === "ready" || !!step.select;
}
