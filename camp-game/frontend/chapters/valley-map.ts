import type { ChapterMap } from '../shared/world.js';
/** 溪谷工具棚 · 午后：设施与步行路径。 */
export const valleyMap: ChapterMap = {
  "place": "溪谷工具棚 · 午后",
  "art": "/assets/valley-art.webp",
  "title": "沿溪谷，把常用工具放回手边。",
  "description": "建议完成第四章后前来。用长度、切片与原地修改，照料不同的清单。",
  "doneTitle": "工具箱齐了，前方有两条新路。",
  "doneDescription": "已完成第四章交接柜后的序列补课。第十二章路线记录与第十三章物资分类所已分别开放，可以任选其一。",
  points: {
    rack_count: { x: 240, y: 327 }, trail_cut: { x: 570, y: 327 },
    date_tag: { x: 960, y: 330 }, stock_note: { x: 930, y: 669 },
    pack_change: { x: 570, y: 650 }, light_pick: { x: 240, y: 650 },
  },
  anchors: {
    rack_count: { x: 240, y: 300 }, trail_cut: { x: 570, y: 300 },
    date_tag: { x: 960, y: 310 }, stock_note: { x: 930, y: 625 },
    pack_change: { x: 570, y: 610 }, light_pick: { x: 240, y: 625 },
  },
  nodes: [
    { x: 140, y: 740 }, { x: 155, y: 660 }, { x: 240, y: 650 },
    { x: 570, y: 650 }, { x: 930, y: 669 }, { x: 195, y: 535 },
    { x: 225, y: 410 }, { x: 240, y: 327 }, { x: 570, y: 327 },
    { x: 960, y: 330 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [5, 6], [6, 7],
    [7, 8], [8, 9],
  ],
  "names": {
    "rack_count": "工具架",
    "trail_cut": "路段图板",
    "date_tag": "日期木牌",
    "stock_note": "留言板",
    "pack_change": "背包台",
    "light_pick": "挑货秤"
  },
  "overlay": "<circle class=\"container-light\" data-container-light=\"rack_count\" cx=\"240\" cy=\"264\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"trail_cut\" cx=\"570\" cy=\"264\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"date_tag\" cx=\"960\" cy=\"274\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"stock_note\" cx=\"930\" cy=\"589\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"pack_change\" cx=\"570\" cy=\"574\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"light_pick\" cx=\"240\" cy=\"589\" r=\"12\"/>"
};
