import type { ActionHandler, Catalog, RunResult, SaveSnapshot, SelectHandler } from '../shared/contracts.js';
import { $, element } from '../dom.js';
import { currentExperiment, scenarioLesson } from '../shared/experiment.js';
import { verifiedCheck, workstations } from './classification-view-data.js';
import { ClassificationView } from './classification-view.js';
import type { Phase } from './classification-view.js';

interface Context {
  save: SaveSnapshot;
  catalog: Catalog;
  id: string;
  result?: RunResult | null;
  dirty: boolean;
}

/** 分类所的准备进度沿用 inspect，只有正式运行证明可以进入现场试用。 */
export default class Classification {
  private readonly view: ClassificationView;
  private current?: Context;
  private key = '';
  private editing = false;
  private hadProof = false;
  private pending: Promise<unknown> = Promise.resolve();

  constructor(private readonly action: ActionHandler, select: SelectHandler) {
    const style = element('link');
    style.rel = 'stylesheet';
    style.href = '/styles/classification.css';
    document.head.append(style);
    this.view = new ClassificationView({
      inspect: () => this.current ? action({ type: 'inspect', target: this.current.id }) : Promise.resolve(false),
      change: index => this.change(index),
      edit: editing => { this.editing = editing; this.paint(); },
      next: select,
    });
    $('game').addEventListener('camp:task-open', () => this.paint());
    $('game').addEventListener('camp:task-close', () => this.close());
  }

  private change(scenario: number) {
    if (!this.current) return;
    const target = this.current.id;
    this.pending = this.pending.then(async () => {
      if (!await this.action({ type: 'scenario', target, scenario })) {
        this.key = '';
        this.paint();
      }
    });
  }

  /** 待现场条件写入后再启动运行或切换章节。 */
  flush() { return this.pending; }

  private close() {
    if (!this.view.root.isConnected) return;
    this.view.close();
    this.key = '';
    this.editing = false;
  }

  /** 跨章离开时将原工作区交还给下一章。 */
  deactivate() {
    if (this.view.root.isConnected) $('close-panel').click();
    this.current = undefined;
  }

  /** 从正式存档、运行结果与草稿状态更新当前工位。 */
  render(save: SaveSnapshot, catalog: Catalog, id: string, result?: RunResult | null, dirty = false) {
    if (!this.current && $('game').classList.contains('has-panel')) $('close-panel').click();
    if (this.current?.id !== id || this.current.save.generation !== save.generation) {
      this.key = '';
      this.editing = this.hadProof = false;
    }
    this.current = { save, catalog, id, result, dirty };
    for (const lamp of document.querySelectorAll<HTMLElement>('[data-container-light]')) {
      lamp.classList.toggle('lit', save.completed.includes(lamp.dataset.containerLight ?? ''));
    }
    this.paint();
  }

  private paint() {
    if (!this.current || !$('game').classList.contains('has-panel')) return;
    const { save, catalog, id, result, dirty } = this.current;
    const lesson = scenarioLesson(catalog, id);
    const spec = workstations[id];
    if (!lesson || !spec) return;
    this.view.open();
    const state = save.chapters.classification;
    const { proof, checks } = currentExperiment(save, id, 'classification', result, dirty);
    const check = verifiedCheck(proof, state.revision);
    if (check && !this.hadProof) this.editing = false;
    this.hadProof = !!check;
    const done = save.completed.includes(id);
    const phase: Phase = !save.inspected.includes(id) && !done ? 'prepare'
      : this.editing ? 'code' : done ? 'complete' : check ? 'review' : 'code';
    const key = [id, phase, state.revision].join('/');
    if (key !== this.key) {
      this.key = key;
      const nextId = Object.keys(workstations).find(key => catalog[key]?.prerequisites.includes(id) && !save.completed.includes(key));
      const next = nextId ? scenarioLesson(catalog, nextId) : null;
      this.view.show(phase, lesson, spec, state.scenario ?? 0, check, next ?? undefined);
    }
    const hasRun = !dirty && result && result.status !== 'running' && !result.stale;
    this.view.feedback(checks, phase !== 'prepare' && !!(hasRun || check), phase === 'code' && !!check && !done);
  }
}
