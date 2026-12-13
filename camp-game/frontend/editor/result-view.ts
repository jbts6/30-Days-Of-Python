import { $, element, requiredNode } from '../dom.js';
import type { ProjectResults } from '../project-results.js';
import type { Proof, RunResult } from '../shared/contracts.js';
import type { robotStep } from './robot-step.js';
import { renderRobotGuide } from './robot-guide-view.js';
import { runFeedback } from './run-feedback.js';


/** 将程序输出作为纯文本呈现。 */
export function showOutput(node: HTMLElement, output: string) {
  if (node.textContent !== output) node.textContent = output;
}

/** 展示本次运行或已保存的验证结果。 */
export function renderResult(current: string, chapter: string, isProject: boolean, result: RunResult | undefined,
  previous: Proof | false | undefined, completed: boolean, projectResults: ProjectResults, step: ReturnType<typeof robotStep> | null) {
  const hasOutput = result && !['running', 'incomplete'].includes(result.status);
  const output = hasOutput ? result.project?.transcript || result.stdout || '（本次没有输出。）' : result?.status === 'incomplete' ? '代码框还是空白。先写下第一行代码。' : previous ? previous.output || '（本次没有输出。）' : "运行之后，设备会把结果显示在这里。";
  showOutput($("run-output"), output);
  projectResults.render(isProject && hasOutput && !result.stale ? result.project : null);
  const feedback = runFeedback(result, previous, completed, chapter);
  const overview = requiredNode(document, '.run-overview');
  const steps = requiredNode(overview, '.run-steps');
  const values = ['运行', '检查', '现场启用'];
  const status = feedback.steps.join(' · ');
  if (steps.dataset.status !== status) {
    steps.dataset.status = status;
    steps.replaceChildren(...feedback.steps.map((value, index) => {
      const item = element('div');
      item.append(element('dt', '', values[index]), element('dd', '', value));
      return item;
    }));
  }
  const detail = $("run-message");
  detail.hidden = !feedback.detail;
  if (detail.textContent !== feedback.detail) detail.textContent = feedback.detail;
  overview.classList.toggle('run-attention', feedback.attention);
  $("run-status").textContent = feedback.steps[0];
  $("run-output").classList.toggle("error", !!result && !["running", "succeeded", "cancelled"].includes(result.status));
  renderRobotGuide(current, step);
}
