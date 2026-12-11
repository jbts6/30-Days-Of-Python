import type { Catalog, SaveSnapshot } from './contracts.js';

/** 只在课程前置设施都已完成时开放该课。 */
export const lessonOpen = (save: SaveSnapshot, catalog: Catalog, id: string) => !!catalog[id] && catalog[id].prerequisites.every(key => save.completed.includes(key));
