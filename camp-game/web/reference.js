/** 在游戏内阅读本地中文教材，不解释原文中的 HTML 或链接。 */
import { request } from './api.js';
import { $ } from './dom.js';

export class LessonReference {
  constructor() {
    this.sequence = 0;
    $('reference-button').addEventListener('click', () => this.open());
    $('reference-retry').addEventListener('click', () => this.open());
    $('close-reference').addEventListener('click', () => $('reference-dialog').close());
    $('reference-dialog').addEventListener('close', () => {
      this.sequence += 1;
      $('reference-button').focus();
    });
  }

  select(id, lesson) {
    this.id = id;
    this.title = lesson.reference_title;
    $('reference-button').textContent = '想多了解一点：' + this.title;
  }

  async open() {
    const sequence = ++this.sequence;
    const dialog = $('reference-dialog');
    $('reference-title').textContent = this.title;
    $('reference-content').textContent = '';
    $('reference-message').textContent = '正在打开中文教材…';
    $('reference-retry').hidden = true;
    dialog.setAttribute('aria-busy', 'true');
    if (!dialog.open) dialog.showModal();
    try {
      const result = await request('/api/reference/' + encodeURIComponent(this.id));
      if (sequence !== this.sequence) return;
      $('reference-title').textContent = result.title;
      $('reference-content').textContent = result.text;
      $('reference-content').scrollTop = 0;
      $('reference-message').textContent = result.text ? '' : '这份教材暂时没有内容。';
    } catch (error) {
      if (sequence !== this.sequence) return;
      $('reference-message').textContent = error.message;
      $('reference-retry').hidden = false;
    } finally {
      if (sequence === this.sequence) dialog.setAttribute('aria-busy', 'false');
    }
  }
}
