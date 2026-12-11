import type { ChapterMap } from '../shared/world.js';
/** 林边补给棚：纸张、木格与装包走道。 */
import { supplyShelves } from './supply-shelves.js';
export const supplyMap: ChapterMap = {
  place: '林边补给站 · 暖午', art: '/assets/supply-live-art.webp',
  title: '给救援队备补给', description: '读箱里的纸条，按清单备好船上要带的物资。',
  doneTitle: '补给装好了', doneDescription: '阿岚去联系船。带小灯去维修工坊，看看哪些工具能带上船。',
  points: {
    parcel_label: { x: 240, y: 566 }, stockroom: { x: 540, y: 367 },
    packing: { x: 748, y: 572 }, handover: { x: 1015, y: 730 },
  },
  anchors: {
    parcel_label: { x: 246, y: 510 }, stockroom: { x: 545, y: 315 },
    packing: { x: 748, y: 530 }, handover: { x: 1010, y: 683 },
  },
  nodes: [
    { x: 205, y: 850 }, { x: 220, y: 752 }, { x: 235, y: 658 },
    { x: 345, y: 581 }, { x: 410, y: 533 }, { x: 473, y: 466 },
    { x: 520, y: 400 }, { x: 540, y: 367 }, { x: 240, y: 566 },
    { x: 560, y: 545 }, { x: 645, y: 565 }, { x: 748, y: 572 },
    { x: 857, y: 612 }, { x: 900, y: 665 }, { x: 970, y: 720 },
    { x: 1015, y: 730 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
    [3, 8], [4, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14],
    [14, 15],
  ],
  names: { parcel_label: '来访便条', stockroom: '物资货架', packing: '打包台', handover: '交接柜' },
  overlay: supplyShelves() + '<g class="supply-parcel" transform="translate(298 92) scale(.6)"><path d="m685 530 65-30 65 30v60H685Z" fill="#b99b65" stroke="#e0c895" stroke-width="4"/><path d="M750 501v89m-64-60h128" stroke="#607a62" stroke-width="8"/><rect x="772" y="545" width="30" height="20" fill="#e4d8ae"/></g><g class="supply-open-counter" transform="translate(393 270) scale(.6)"><path d="M942 610h100v65H942Z" fill="#b99b65" stroke="#e0c895" stroke-width="4"/><path d="M990 610v65" stroke="#607a62" stroke-width="8"/><path d="m1038 575 49 10-8 60-49-10Z" fill="#ded3af"/><path d="m1044 596 31 5m-33 9 26 4m-28 9 18 3" stroke="#788368" stroke-width="3"/></g>',
};
