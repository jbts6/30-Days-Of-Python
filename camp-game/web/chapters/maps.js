/** 各章地图的地形、设施与步行网络。 */
const campPoints = { robot: { x: 390, y: 675 }, lamp: { x: 665, y: 620 }, radio: { x: 908, y: 625 } };
const campNodes = [
  { x: 505, y: 815 }, { x: 550, y: 735 }, { x: 595, y: 680 },
  { x: 480, y: 685 }, campPoints.robot, { x: 330, y: 650 },
  { x: 250, y: 597 }, campPoints.lamp, { x: 795, y: 630 },
  campPoints.radio, { x: 915, y: 690 }, { x: 1000, y: 715 },
];
const greenhousePoints = { water: { x: 290, y: 550 }, irrigation: { x: 605, y: 655 }, shade: { x: 925, y: 465 } };

export const maps = {
  camp: {
    place: '林间营地 · 傍晚', art: '/assets/camp.svg',
    title: '我们从一盏灯开始。', description: '沿着小路，修好工作台、路灯和广播。',
    doneTitle: '灯亮了。这里又有了家的样子。', doneDescription: '带上小灯，去下一张地图看看。你随时可以回家。',
    points: campPoints, nodes: campNodes,
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [2, 7], [7, 8], [8, 9], [9, 10], [10, 11]],
    names: { robot: '旧工作台', lamp: '营地路灯', radio: '广播小屋' },
    overlay: '',
  },
  greenhouse: {
    place: '林间温室 · 午后', art: '/assets/greenhouse-map.svg',
    title: '让这片新芽，得到照料。', description: '走过水位台、灌溉区和遮阳区，让规则照顾不同的天气。',
    doneTitle: '第一盆新芽，醒来了。', doneDescription: '水箱、喷头和遮阳帘都已恢复。水渠的来水仍需要你和小灯去看看。',
    points: greenhousePoints,
    nodes: [{ x: 600, y: 820 }, { x: 605, y: 655 }, { x: 600, y: 550 }, { x: 290, y: 550 }, { x: 925, y: 550 }, { x: 925, y: 465 }],
    edges: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5]],
    names: { water: '水位台', irrigation: '灌溉区', shade: '遮阳区' },
    overlay: '<rect id="map-tank-water" x="204" y="375" width="96" height="70" rx="10" fill="#81c5c2" opacity=".8"/><g class="map-spray" stroke="#acded3" stroke-width="4" stroke-dasharray="8 14"><path d="m498 385-20 65m40-65 12 65m62-65-12 65m32-65 18 65m62-65-12 65m32-65 20 65"/></g><g class="map-shade"><path d="M790 238h270v110H790Z" fill="#7d9568" stroke="#becb91" stroke-width="4"/><path d="M790 260h270m-270 28h270m-270 28h270" stroke="#465f47" stroke-width="3"/></g><g class="map-sprout" fill="#b2d781" stroke="#d7e7b3" stroke-width="3"><path d="M602 426v-50m0 34q-39-1-32-29 28-2 32 29m0-15q2-37 33-31 4 27-33 31Z"/></g>',
  },
};
