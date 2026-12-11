import { errorMessage } from './shared/errors.js';
import type { Lesson } from './shared/contracts.js';
/** 在游戏内阅读本地中文教材，不解释原文中的 HTML 或链接。 */
import { request } from './api.js';
import { $ } from './dom.js';

export class LessonReference {
  sequence;
  id = '';
  title = '';
  activeKind = 'lesson';

  constructor() {
    this.sequence = 0;
    $('reference-button').addEventListener('click', () => this.open());
    $('local-guide-button').addEventListener('click', () => this.open('local-practice'));
    $('reference-retry').addEventListener('click', () => this.open(this.activeKind));
    $('close-reference').addEventListener('click', () => $('reference-dialog').close());
    $('reference-dialog').addEventListener('close', () => {
      this.sequence += 1;
      $(this.activeKind === 'local-practice' ? 'local-guide-button' : 'reference-button').focus();
    });
  }

  select(id: string, lesson: Lesson) {
    this.id = id;
    this.title = lesson.reference_title;
    $('reference-button').textContent = '想多了解一点：' + this.title;
  }

  async open(kind = 'lesson') {
    this.activeKind = kind;
    const localGuide = kind === 'local-practice';
    const sequence = ++this.sequence;
    const dialog = $('reference-dialog');
    $('reference-title').textContent = localGuide ? '本机实践与安装指南' : this.title;
    $('reference-caption').textContent = localGuide ? '安装 · 交互命令行 · 编辑器 · 独立运行' : '原教程 · 本地阅读';
    $('reference-content').textContent = '';
    $('reference-message').textContent = '正在打开中文教材…';
    $('reference-retry').hidden = true;
    dialog.setAttribute('aria-busy', 'true');
    if (!dialog.open) dialog.showModal();
    try {
      const path = localGuide ? '/api/guide/local-practice' : `/api/reference/${encodeURIComponent(this.id)}` as const;
      const result = await request(path);
      if (sequence !== this.sequence) return;
      $('reference-title').textContent = result.title;
      $('reference-content').textContent = result.text;
      $('reference-content').scrollTop = 0;
      $('reference-message').textContent = result.text ? '' : '这份教材暂时没有内容。';
    } catch (error) {
      if (sequence !== this.sequence) return;
      $('reference-message').textContent = errorMessage(error);
      $('reference-retry').hidden = false;
    } finally {
      if (sequence === this.sequence) dialog.setAttribute('aria-busy', 'false');
    }
  }
}
