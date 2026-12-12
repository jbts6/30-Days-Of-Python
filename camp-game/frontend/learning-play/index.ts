import type { ActionHandler, LocalSession, SaveSnapshot, Lesson, Pilot, LessonEvidence, QuestionStep, LearningCommand } from './types.js';
import { $, element } from '../dom.js';
import { learningFeedback } from '../api.js';
import { actionButton, fold, heading, questionView, transferNote } from './view.js';
import { createLabDrafts, updateLabDrafts, labView } from './labs.js';
import { hintVisible } from './progress.js';

/** 用服务确认的记录渲染实验，未提交的选择留在本地直到成功保存。 */
export class LearningPlay {
  private mount: HTMLElement;
  private host: HTMLElement;
  private dialog: HTMLDialogElement;
  private sessions = new Map<string, LocalSession>();
  private pending = false;
  private save!: SaveSnapshot;
  private lesson!: Lesson;
  private id = '';
  private key = '';
  private local!: LocalSession;
  private session = '';

  constructor(private action: ActionHandler) {
    const mount = $('learning-play');
    if (!mount) throw new Error('缺少学习实验挂载点。');
    this.host = mount;
    this.dialog = element('dialog', 'learning-dialog');
    this.dialog.id = 'learning-play-dialog';
    this.dialog.setAttribute('aria-labelledby', 'learning-workbench-title');
    const close = actionButton('关闭实验台', 'close', () => this.closeWorkbench());
    close.classList.add('learning-dialog-close');
    this.mount = element('div', 'learning-workbench');
    this.mount.id = 'learning-play-workbench';
    this.dialog.append(close, this.mount);
    document.body.append(this.dialog);
    this.dialog.addEventListener('cancel', event => { event.preventDefault(); this.closeWorkbench(); });
  }

  render(save: SaveSnapshot, lesson: Lesson, id: string, force = false): void {
    this.save = save; this.lesson = lesson; this.id = id;
    const pilot = lesson.learning_play;
    this.host.hidden = !pilot;
    if (!pilot) { this.dialog.close(); return; }
    const session = save.generation + ':' + id;
    if (session !== this.session) { this.dialog.close(); this.session = session; }
    const record = save.learning?.[id];
    const key = JSON.stringify([session, record, save.ready[id], save.drafts[id].revision, save.hints[id], this.pending]);
    if (this.key === key && !force) return;
    this.key = key;
    if (!this.sessions.has(session)) {
      this.sessions.set(session, { lab: createLabDrafts(record?.lab),
        prediction: {}, transfer: {}, review: {}, open: { lab: true }, error: '' });
      if (this.sessions.size > 24) {
        const oldest = this.sessions.keys().next().value;
        if (oldest) this.sessions.delete(oldest);
      }
    }
    this.local = this.sessions.get(session)!;
    this.host.replaceChildren(heading(pilot, record), element('p', 'learning-intro', pilot.intro),
      actionButton('打开实验台', 'open', () => this.dialog.showModal(), false));
    this.host.setAttribute('aria-busy', String(this.pending));
    this.draw(pilot, record);
  }

  draw(pilot: Pilot, record: LessonEvidence | undefined): void {
    const active = document.activeElement;
    const focus = active instanceof HTMLElement && this.mount.contains(active) ? active.dataset.learningControl : null;
    const scroll = this.mount.closest<HTMLElement>('.learning-guide')?.scrollTop;
    const title = element('h2', '', pilot.title);
    title.id = 'learning-workbench-title';
    this.mount.replaceChildren(title, element('p', 'learning-intro', pilot.intro));
    const explanation = learningFeedback(this.save.generation, this.id);
    this.addQuestion(pilot, 'prediction', '先猜一猜（可选）', record, explanation);
    const lab = this.section('动手试一试', 'lab');
    lab.append(labView(pilot, this.local.lab, record?.lab, value => this.send({ step: 'lab', value }), () => this.refresh()));
    this.mount.append(lab);
    this.addQuestion(pilot, 'transfer', '换个情境，再用一次', record, explanation);
    this.addQuestion(pilot, 'review', '隔几天，回来试试', record, explanation);
    const help = actionButton('给我一条实验线索', 'help', () => this.send({ step: 'help', value: null }));
    const code = actionButton('去写 Python', 'code', () => this.closeWorkbench(true));
    this.mount.append(help, code);
    if (explanation.hint && hintVisible(record)) this.mount.append(element('p', 'learning-hint', explanation.hint));
    this.mount.append(element('p', 'learning-evidence-note', '学习记录与课程通关分开；标签只描述本次代码运行和判断证据。'));
    const status = element('p', this.local.error ? 'learning-error' : 'learning-saving', this.pending ? '正在保存操作…' : this.local.error);
    status.setAttribute('role', 'status');
    this.mount.append(status);
    this.mount.setAttribute('aria-busy', String(this.pending));
    if (this.pending) this.mount.querySelectorAll<HTMLButtonElement | HTMLSelectElement | HTMLInputElement>('button, select, input').forEach(node => { node.disabled = true; });
    if (focus) this.mount.querySelector<HTMLElement>(`[data-learning-control="${focus}"]`)?.focus({ preventScroll: true });
    const guide = this.mount.closest<HTMLElement>('.learning-guide');
    if (scroll !== undefined && guide) guide.scrollTop = scroll;
  }

  section(title: string, step: QuestionStep | 'lab') {
    const local = this.local;
    return fold(title, step, !!local.open[step], value => { local.open[step] = value; });
  }

  addQuestion(pilot: Pilot, step: QuestionStep, title: string, record: LessonEvidence | undefined, explanation: Record<string, string>): void {
    const section = this.section(title, step);
    const note = step === 'prediction' ? '' : transferNote(this.save, this.id, record, step);
    if (note) section.append(element('p', 'learning-note', note));
    // 迁移与复习在可作答时才展示，避免提前泄露新情境。
    if (!note) section.append(questionView(pilot[step], step, this.local[step], record?.[step],
      explanation[step], value => this.send({ step, value }), !this.pending));
    this.mount.append(section);
  }

  refresh() { this.render(this.save, this.lesson, this.id, true); }

  private closeWorkbench(toCode = false): void {
    this.dialog.close();
    if (toCode) this.host.dispatchEvent(new Event('camp:edit'));
    const target = toCode ? $('code-input') : this.host.querySelector<HTMLButtonElement>('button');
    target?.focus({ preventScroll: !toCode });
  }

  async send(command: LearningCommand): Promise<void> {
    if (this.pending) return;
    const id = this.id, generation = this.save.generation, local = this.local;
    const focused = document.activeElement instanceof HTMLElement ? document.activeElement.dataset.learningControl : undefined;
    this.pending = true; local.error = ''; this.refresh();
    try {
      const success = await this.action({ type: 'learning_play', target: id, ...command });
      if (!success) local.error = '操作尚未保存，选择已保留。确认连接后可点击原按钮重试。';
      else if (command.step === 'lab') {
        const result = this.save.generation === generation ? this.save.learning?.[id]?.lab : null;
        if (result) updateLabDrafts(local.lab, result);
      }
    } catch (error) {
      local.error = error instanceof Error ? error.message : '操作未保存，请重试。';
    } finally {
      this.pending = false;
      if (this.id === id && this.save.generation === generation) {
        this.refresh();
        if (focused) this.mount.querySelector<HTMLElement>(`[data-learning-control="${focused}"]`)?.focus({ preventScroll: true });
      }
    }
  }
}
