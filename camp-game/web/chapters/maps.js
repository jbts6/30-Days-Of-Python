/** 各章地图的地形、设施与步行网络。 */
import { supplyMap } from './supply-map.js';
import { workshopMap } from './workshop-map.js';
import { archiveMap } from './archive-map.js';
import { forestMap } from './forest-map.js';
import { signalMap } from './signal-map.js';
import { weatherMap } from './weather-map.js';
import { servicesMap } from './services-map.js';
import { valleyMap } from './valley-map.js';
import { routeRecordsMap } from './route-records-map.js';
import { classificationMap } from './classification-map.js';
import { progressionMaps } from './progression-maps.js';
const campPoints = { robot: { x: 390, y: 675 }, lamp: { x: 665, y: 620 }, radio: { x: 908, y: 625 } };
const campNodes = [
  { x: 505, y: 815 }, { x: 550, y: 735 }, { x: 595, y: 680 },
  { x: 480, y: 685 }, campPoints.robot, { x: 330, y: 650 },
  { x: 250, y: 597 }, campPoints.lamp, { x: 795, y: 630 },
  campPoints.radio, { x: 915, y: 690 }, { x: 1000, y: 715 },
];
const greenhousePoints = { water: { x: 290, y: 550 }, irrigation: { x: 605, y: 655 }, shade: { x: 925, y: 465 } };

export const maps = {
  supply: supplyMap,
  workshop: workshopMap,
  archive: archiveMap,
  forest: forestMap,
  signal: signalMap,
  weather: weatherMap,
  services: servicesMap,
  valley: valleyMap,
  route_records: routeRecordsMap,
  classification: classificationMap,
  ...progressionMaps,
  camp: {
    place: '林间营地 · 傍晚', art: '/assets/camp-art.webp',
    title: '我们从一盏灯开始。', description: '沿着小路，修好工作台、路灯和广播。',
    doneTitle: '灯亮了。这里又有了家的样子。', doneDescription: '带上小灯，去下一张地图看看。你随时可以回家。',
    points: campPoints, nodes: campNodes,
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [2, 7], [7, 8], [8, 9], [9, 10], [10, 11]],
    names: { robot: '旧工作台', lamp: '营地路灯', radio: '广播小屋' },
    overlay: '',
  },
  greenhouse: {
    place: '林间温室 · 午后', art: '/assets/greenhouse-art.webp',
    title: '让这片新芽，得到照料。', description: '走过水位台、灌溉区和遮阳区，让规则照顾不同的天气。',
    doneTitle: '第一盆新芽，醒来了。', doneDescription: '水箱、喷头和遮阳帘都已恢复。水渠的来水仍需要你和小灯去看看。',
    points: greenhousePoints,
    nodes: [{ x: 600, y: 820 }, { x: 605, y: 655 }, { x: 600, y: 550 }, { x: 290, y: 550 }, { x: 925, y: 550 }, { x: 925, y: 465 }],
    edges: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5]],
    names: { water: '水位台', irrigation: '灌溉区', shade: '遮阳区' },
    overlay: '<rect id="map-tank-water" x="198" y="345" width="99" height="47" rx="10" fill="#81c5c2" opacity=".8"/><g class="map-spray" transform="translate(0 -55)" stroke="#acded3" stroke-width="4" stroke-dasharray="8 14"><path d="m498 385-20 65m40-65 12 65m62-65-12 65m32-65 18 65m62-65-12 65m32-65 20 65"/></g><g class="map-shade"><path d="M790 188h270v110H790Z" fill="#7d9568" stroke="#becb91" stroke-width="4"/><path d="M790 210h270m-270 28h270m-270 28h270" stroke="#465f47" stroke-width="3"/></g><g class="map-sprout" transform="translate(252 125) scale(.58)" fill="#b2d781" stroke="#d7e7b3" stroke-width="3"><path d="M602 426v-50m0 34q-39-1-32-29 28-2 32 29m0-15q2-37 33-31 4 27-33 31Z"/></g>',
  },
  waterway: {
    place: '山溪水渠 · 清晨', art: '/assets/waterway-art.webp',
    title: '顺着水声，找到下一步。', description: '沿巡检牌、栈道、分水闸和蓄水池，把水送回温室。',
    doneTitle: '水重新流动起来了。', doneDescription: '水车开始转动，温室有了来水。每一步都来自你写下的规则。',
    points: { route: { x: 260, y: 670 }, patrol: { x: 440, y: 460 }, gates: { x: 750, y: 430 }, reservoir: { x: 940, y: 680 } },
    nodes: [{ x: 220, y: 810 }, { x: 260, y: 670 }, { x: 355, y: 570 }, { x: 440, y: 460 }, { x: 590, y: 460 }, { x: 750, y: 430 }, { x: 920, y: 530 }, { x: 940, y: 680 }],
    edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]],
    names: { route: '巡检牌', patrol: '巡渠栈道', gates: '分水闸', reservoir: '蓄水池' },
    checkpoints: { '取水口': { x: 440, y: 460 }, '石桥': { x: 590, y: 460 }, '水车': { x: 940, y: 680 } },
    overlay: '<path class="flowing-water" d="M130 165Q295 220 340 350T590 400Q800 360 920 555T1100 795" fill="none" stroke="#99d2ce" stroke-width="18" stroke-dasharray="25 30"/><rect id="waterway-level" x="865" y="661" width="150" height="24" rx="8" fill="#79bfbe" opacity=".9"/><g class="waterway-gate" transform="translate(688 355)"><path d="M-10-25H10V35H-10Z" fill="#b9a571"/></g><g class="waterway-gate" transform="translate(740 355)"><path d="M-10-25H10V35H-10Z" fill="#b9a571"/></g><g class="waterway-gate" transform="translate(792 355)"><path d="M-10-25H10V35H-10Z" fill="#b9a571"/></g><g class="waterway-gate" transform="translate(844 355)"><path d="M-10-25H10V35H-10Z" fill="#b9a571"/></g><g class="waterway-gate" transform="translate(896 355)"><path d="M-10-25H10V35H-10Z" fill="#b9a571"/></g><g class="waterwheel" transform="translate(1050 650)"><g class="wheel-rotor" stroke="#c0b38a" stroke-width="7"><circle r="57" fill="#2c4b47"/><path d="M-55 0H55M0-55V55M-39-39 39 39M-39 39 39-39"/><circle r="10" fill="#9d9d70"/></g></g>',
  },
};
