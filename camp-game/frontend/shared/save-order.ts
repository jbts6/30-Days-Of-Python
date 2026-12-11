import type { SaveSnapshot } from './contracts.js';

/** 防止较早返回的请求回退同一代存档的章节、草稿和学习进度。 */
export function olderSnapshot(next: SaveSnapshot, current: SaveSnapshot | null) {
  return current?.generation === next.generation && (
    Object.keys(current.chapters).some(key => next.chapters[key].revision < current.chapters[key].revision) ||
    Object.keys(current.drafts).some(id => next.drafts[id].revision < current.drafts[id].revision) ||
    Object.keys(current.learning || {}).some(id => (next.learning?.[id]?.revision || 0) < (current.learning?.[id]?.revision ?? 0))
  );
}
