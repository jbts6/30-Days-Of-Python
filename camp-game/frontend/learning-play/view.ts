import type { Pilot, LessonEvidence, AnswerInput, AnswerEvidence, Question, QuestionStep, SaveSnapshot } from './types.js';
import { button, element } from '../dom.js';
import { learningStage, reviewDate } from './progress.js';

/** 同一控件在保存重绘后使用稳定标识恢复焦点。 */
export function controlId<T extends HTMLElement>(node: T, key: string): T {
  node.dataset.learningControl = key;
  return node;
}

export function selectControl<T extends string>(label: string, key: string, choices: ReadonlyArray<readonly [T, string]>, value: T, change: (value: T) => void) {
  const wrap = element('label', 'learning-field', label);
  const select = controlId(element('select'), key);
  for (const [id, text] of choices) {
    const option = element('option', '', text);
    option.value = String(id);
    select.append(option);
  }
  select.value = String(value);
  select.addEventListener('change', () => {
    if (choices.some(([id]) => id === select.value)) change(select.value as T);
  });
  wrap.append(select);
  return wrap;
}

export function actionButton(label: string, key: string, click: () => unknown, secondary = true) {
  return controlId(button(label, secondary ? 'button secondary' : 'button', click), key);
}

export function fold(title: string, step: string, open: boolean, changed: (open: boolean) => void) {
  const details = element('details', 'learning-fold');
  details.dataset.learningStep = step;
  details.open = open;
  const summary = controlId(element('summary', '', title), step + '-summary');
  details.append(summary);
  details.addEventListener('toggle', () => changed(details.open));
  return details;
}

export function heading(pilot: Pilot, record: LessonEvidence | undefined) {
  const title = element('div', 'learning-heading');
  title.append(element('h3', '', pilot.title), element('span', 'learning-stage', learningStage(record)));
  return title;
}

function answerChoices(question: Question, step: QuestionStep, draft: Partial<AnswerInput>, key: keyof AnswerInput) {
  const fieldset = element('fieldset', 'learning-choices');
  fieldset.append(element('legend', '', key === 'choice' ? '你的判断' : '为什么？'));
  const choices = question[key === 'choice' ? 'options' : 'reasons'];
  choices.forEach((text, index) => {
    const label = element('label', 'learning-option');
    const input = controlId(element('input'), `${step}-${key}-${index}`);
    input.type = 'radio'; input.name = `learning-${step}-${key}`;
    input.value = String(index); input.checked = draft[key] === index;
    input.addEventListener('change', () => { draft[key] = index; });
    label.append(input, element('span', '', text));
    fieldset.append(label);
  });
  return fieldset;
}

/** 作答后的解析来自服务端，首次作答始终可追溯。 */
export function questionView(question: Question, step: QuestionStep, draft: Partial<AnswerInput>, evidence: AnswerEvidence | null | undefined, explanation: string | undefined, submit: (answer: AnswerInput) => unknown, enabled: boolean) {
  const root = element('div', 'learning-question');
  root.append(element('p', '', question.prompt), element('pre', 'learning-code', question.code));
  const form = element('form');
  form.append(answerChoices(question, step, draft, 'choice'), answerChoices(question, step, draft, 'reason'));
  const send = controlId(element('button', 'button', evidence ? '重新验证判断' : '提交判断与理由'), step + '-submit');
  send.type = 'submit'; send.disabled = !enabled;
  const error = element('p', 'learning-error'); error.setAttribute('role', 'alert');
  form.append(send, error);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!enabled) return;
    if (draft.choice === undefined || draft.reason === undefined) {
      error.textContent = '先选一个结果，再选一条理由。';
      return;
    }
    submit({ choice: draft.choice, reason: draft.reason });
  });
  root.append(form);
  if (evidence) {
    const feedback = element('div', 'learning-feedback');
    feedback.dataset.correct = String(evidence.last.correct);
    feedback.append(element('strong', '', evidence.last.correct ? '判断和理由都正确' : '再对照一下 Python 规则'),
      element('p', '', explanation || '已记录这次判断。'));
    const first = evidence.first;
    feedback.append(element('small', '', `首次：${first.correct ? '正确' : '有偏差'}${first.assisted ? ' · 已用提示' : ' · 未用提示'}。重试保留首次记录。`));
    root.append(feedback);
  }
  return root;
}

export function transferNote(save: SaveSnapshot, id: string, record: LessonEvidence | undefined, step: QuestionStep): string {
  const current = record?.run && save.ready[id] && record.run.revision === save.drafts[id].revision;
  if (!current) return '先运行下方的当前代码，通过本课检查，再来尝试新情境。';
  if (step === 'review') {
    const date = reviewDate(record);
    if (!date) return '先完成换情境判断，三天后回来做一题新的复习。';
    if (date > Date.now()) return `复习将在 ${new Date(date).toLocaleDateString('zh-CN')} 开放；保留间隔，不急着重复同一道题。`;
  }
  return '';
}
