import type { ChapterMap } from '../shared/world.js';
/** 巡检工具架：独立场地与连通路径。 */
export const patrolToolsMap: ChapterMap = {
  "place": "工具架 · 山脚",
  "art": "/assets/patrol-tools-art.webp",
  "title": "备好工具，再处理多步任务。",
  "description": "用三组不同记录核对同一套规则；每组输入都提前公开。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
  points: {
    grid_patrol: { x: 275, y: 470 }, swap_posts: { x: 690, y: 500 },
    rescue_return: { x: 1020, y: 453 },
  },
  anchors: {
    grid_patrol: { x: 275, y: 410 }, swap_posts: { x: 690, y: 455 },
    rescue_return: { x: 1030, y: 420 },
  },
  nodes: [
    { x: 735, y: 755 }, { x: 700, y: 655 }, { x: 680, y: 565 },
    { x: 690, y: 500 }, { x: 480, y: 510 }, { x: 275, y: 470 },
    { x: 880, y: 490 }, { x: 1020, y: 453 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [6, 7],
  ],
  "names": {
    "grid_patrol": "方格巡检区",
    "swap_posts": "换位轨道",
    "rescue_return": "及时返回哨"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"grid_patrol\" cx=\"275\" cy=\"374\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"swap_posts\" cx=\"690\" cy=\"419\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"rescue_return\" cx=\"1030\" cy=\"384\" r=\"11\"/>"
};
