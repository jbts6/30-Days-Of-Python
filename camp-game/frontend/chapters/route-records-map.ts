import type { ChapterMap } from '../shared/world.js';
/** 溪边路线档案站 · 薄暮：设施与步行路径。 */
export const routeRecordsMap: ChapterMap = {
  "place": "溪边路线档案站 · 薄暮",
  "art": "/assets/route-records-art.webp",
  "title": "把走过的路，留成可靠的记录。",
  "description": "前置是溪谷工具箱，不需要先学集合。创建固定记录，再改一份不会覆盖原档的草稿。",
  "doneTitle": "原档与草稿，各有自己的位置。",
  "doneDescription": "这里的记录可以随时回访与重新试验。",
  points: {
    waypoint: { x: 230, y: 310 }, route_check: { x: 620, y: 310 },
    route_join: { x: 985, y: 315 }, shift_swap: { x: 825, y: 610 },
    draft_route: { x: 350, y: 610 },
  },
  anchors: {
    waypoint: { x: 230, y: 275 }, route_check: { x: 620, y: 275 },
    route_join: { x: 985, y: 285 }, shift_swap: { x: 825, y: 560 },
    draft_route: { x: 350, y: 560 },
  },
  nodes: [
    { x: 142, y: 795 }, { x: 180, y: 666 }, { x: 205, y: 560 },
    { x: 235, y: 425 }, { x: 230, y: 310 }, { x: 620, y: 310 },
    { x: 985, y: 315 }, { x: 970, y: 360 }, { x: 915, y: 475 },
    { x: 895, y: 570 }, { x: 825, y: 610 }, { x: 350, y: 610 },
    { x: 200, y: 610 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
    [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 2],
  ],
  "names": {
    "waypoint": "坐标石",
    "route_check": "路线档案柜",
    "route_join": "接驳路牌",
    "shift_swap": "值班表",
    "draft_route": "改道草稿台"
  },
  "overlay": "<circle class=\"container-light\" data-container-light=\"waypoint\" cx=\"230\" cy=\"239\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"route_check\" cx=\"620\" cy=\"239\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"route_join\" cx=\"985\" cy=\"249\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"shift_swap\" cx=\"825\" cy=\"524\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"draft_route\" cx=\"350\" cy=\"524\" r=\"12\"/>"
};
