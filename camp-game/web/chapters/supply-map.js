/** 林边补给棚：纸张、木格与装包走道。 */
export const supplyMap = {
  place: '林边补给站 · 暖午', art: '/assets/supply-art.webp',
  title: '给走远的人，留一份补给。', description: '整理便条，找到物资，把一份心意留在交接柜。',
  doneTitle: '柜台有了包裹，也有了回信。', doneDescription: '旅人重新走过这条山路。你可以去维修工坊继续原来的旅程，也可以先去溪谷工具棚补上长度、成员判断与切片。',
  points: { parcel_label: { x: 240, y: 650 }, stockroom: { x: 500, y: 415 }, packing: { x: 765, y: 605 }, handover: { x: 1010, y: 710 } },
  nodes: [{ x: 220, y: 820 }, { x: 240, y: 650 }, { x: 390, y: 570 }, { x: 500, y: 415 }, { x: 620, y: 560 }, { x: 765, y: 605 }, { x: 895, y: 650 }, { x: 1010, y: 710 }],
  edges: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [6, 7]],
  names: { parcel_label: '来访便条', stockroom: '物资货架', packing: '打包台', handover: '交接柜' },
  overlay: '<g class="supply-shelf" data-supply-good="饮水"><rect x="370" y="255" width="86" height="108" rx="6"/></g><g class="supply-shelf" data-supply-good="干粮"><rect x="466" y="255" width="86" height="108" rx="6"/></g><g class="supply-shelf" data-supply-good="绷带"><rect x="562" y="255" width="86" height="108" rx="6"/></g><g class="supply-finished-label"><path d="M160 450h165v55H160Z" fill="#d4c391"/><text id="supply-label-text" x="242" y="484" text-anchor="middle" fill="#334b40" font-size="17">待整理</text></g><text id="supply-counter-text" x="763" y="488" text-anchor="middle" fill="#e4d8ae" font-size="22">核对库存</text><g class="supply-parcel"><path d="m685 530 65-30 65 30v60H685Z" fill="#b99b65" stroke="#e0c895" stroke-width="4"/><path d="M750 501v89m-64-60h128" stroke="#607a62" stroke-width="8"/><rect x="772" y="545" width="30" height="20" fill="#e4d8ae"/></g><g class="supply-open-counter"><path d="M942 610h100v65H942Z" fill="#b99b65" stroke="#e0c895" stroke-width="4"/><path d="M990 610v65" stroke="#607a62" stroke-width="8"/><path d="m1038 575 49 10-8 60-49-10Z" fill="#ded3af"/><path d="m1044 596 31 5m-33 9 26 4m-28 9 18 3" stroke="#788368" stroke-width="3"/></g>',
};
