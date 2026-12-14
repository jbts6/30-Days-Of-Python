import DOMPurify from 'dompurify';
import { marked } from 'marked';
import { errorMessage } from './shared/errors.js';
import type { Lesson } from './shared/contracts.js';
import { request } from './api.js';
import { $ } from './dom.js';

function fragmentName(text: string) {
  return text.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}_\s-]/gu, '').replace(/\s/g, '-');
}

function indexHeadings(content: DocumentFragment) {
  const headings = new Map<string, HTMLElement>();
  for (const heading of content.querySelectorAll<HTMLElement>('h1, h2, h3, h4, h5, h6')) {
    const base = fragmentName(heading.textContent ?? '');
    let name = base;
    let suffix = 0;
    while (headings.has(name)) name = base + '-' + ++suffix;
    heading.id = 'reference-section-' + name;
    heading.tabIndex = -1;
    headings.set(name, heading);
  }
  return headings;
}

function illustrationPath(source: string) {
  const match = /^(?:\.\.?\/)*images\/((?:mongoDB\/)?[\w@.-]+\.png)$/i.exec(source);
  return match ? '/textbook-images/' + match[1] : null;
}

function textbookName(href: string) {
  const chinese = /^\.\/(README\.md|\d{2}_[\w-]+\.md)$/.exec(href);
  if (chinese) return 'zh-' + chinese[1];
  const english = /^\.\.?\/(?:\d{2}_Day_[\w-]+\/)?(readme\.md|\d{2}_[\w-]+\.md)$/.exec(href);
  return english ? 'en-' + english[1] : null;
}

function linkSections(link: HTMLAnchorElement, headings: Map<string, HTMLElement>) {
  let name = link.hash.slice(1);
  try {
    name = decodeURIComponent(name);
  } catch {
    name = link.textContent ?? '';
  }
  const target = headings.get(fragmentName(name)) ?? headings.get(fragmentName(link.textContent ?? ''));
  if (!target) {
    link.replaceWith(...link.childNodes);
    return;
  }
  link.href = '#' + target.id;
  link.addEventListener('click', event => {
    event.preventDefault();
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  });
}

function prepareLinks(content: DocumentFragment, openGuide: (name: string) => void) {
  const headings = indexHeadings(content);
  for (const link of content.querySelectorAll('a')) {
    const href = link.getAttribute('href') ?? '';
    const guide = textbookName(href);
    const image = illustrationPath(href);
    if (href.startsWith('#')) {
      linkSections(link, headings);
    } else if (guide) {
      link.href = '#reference-content';
      link.addEventListener('click', event => {
        event.preventDefault();
        openGuide(guide);
      });
    } else if (image || /^https?:\/\//i.test(href)) {
      link.href = image ?? href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.replaceWith(...link.childNodes);
    }
  }
}

function renderReference(source: string, openGuide: (name: string) => void) {
  const html = marked.parse(source, { async: false });
  const content = DOMPurify.sanitize(html, {
    RETURN_DOM_FRAGMENT: true,
    ALLOWED_TAGS: [
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'br', 'hr', 'ul', 'ol', 'li', 'blockquote',
      'pre', 'code', 'strong', 'em', 'b', 'i', 'del', 'small', 'sub', 'sup', 'kbd', 'a', 'img',
      'table', 'thead', 'tbody', 'tr', 'th', 'td',
    ],
    ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'start', 'colspan', 'rowspan'],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
  });
  if (!content) throw new Error('无法显示这份教材，请检查本地文件后重试。');
  for (const image of content.querySelectorAll('img')) {
    const path = illustrationPath(image.getAttribute('src') ?? '');
    if (!path) {
      image.remove();
      continue;
    }
    image.loading = 'lazy';
    image.src = path;
  }
  prepareLinks(content, openGuide);
  for (const table of content.querySelectorAll('table')) {
    const viewport = document.createElement('div');
    viewport.className = 'reference-table';
    table.replaceWith(viewport);
    viewport.append(table);
  }
  return content;
}

/** 课程原文和本机实践共用阅读面板，翻页不改变当前游戏任务。 */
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
      if ($('reference-dialog').open) return;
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
    const content = $('reference-content');
    content.replaceChildren();
    $('reference-message').textContent = '正在打开中文教材…';
    $('reference-retry').hidden = true;
    dialog.setAttribute('aria-busy', 'true');
    if (!dialog.open) dialog.showModal();
    try {
      const path = kind === 'lesson' ? `/api/reference/${encodeURIComponent(this.id)}` as const
        : `/api/guide/${encodeURIComponent(kind)}` as const;
      const result = await request(path);
      if (sequence !== this.sequence) return;
      $('reference-title').textContent = result.title;
      content.replaceChildren(renderReference(result.text, name => this.open(name)));
      content.scrollTop = 0;
      const hasContent = content.textContent?.trim() || content.querySelector('img');
      $('reference-message').textContent = hasContent ? '' : '这份教材暂时没有内容。';
      if (kind !== 'lesson' && !localGuide) content.focus({ preventScroll: true });
    } catch (error) {
      if (sequence !== this.sequence) return;
      $('reference-message').textContent = errorMessage(error);
      $('reference-retry').hidden = false;
    } finally {
      if (sequence === this.sequence) dialog.setAttribute('aria-busy', 'false');
    }
  }
}
