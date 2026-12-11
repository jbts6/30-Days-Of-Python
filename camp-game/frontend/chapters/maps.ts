import type { ChapterMap } from '../shared/world.js';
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
import { campMap } from './camp-map.js';
import { batchWorkMap } from './batch-work-map.js';

export const maps: Record<string, ChapterMap> = {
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
  batch_work: batchWorkMap,
  camp: campMap,
  greenhouse: {
    place: '林间温室 · 午后', art: '/assets/greenhouse-art.webp',
    title: '温室快没水了', description: '查看水位，让喷头和遮阳帘恢复工作。',
    doneTitle: '去上游找水', doneDescription: '温室能撑一会儿。去水渠查看堵住的闸门。',
    points: {
      water: { x: 280, y: 490 }, irrigation: { x: 600, y: 490 },
      shade: { x: 940, y: 455 },
    },
    anchors: {
      water: { x: 250, y: 443 }, irrigation: { x: 600, y: 465 },
      shade: { x: 960, y: 390 },
    },
    nodes: [
      { x: 600, y: 820 }, { x: 600, y: 700 }, { x: 600, y: 575 },
      { x: 600, y: 490 }, { x: 280, y: 490 }, { x: 800, y: 490 },
      { x: 925, y: 490 }, { x: 940, y: 455 },
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7],
    ],
    names: { water: '水位台', irrigation: '灌溉区', shade: '遮阳区' },
    overlay: '<rect id="map-tank-water" x="198" y="345" width="99" height="47" rx="10" fill="#81c5c2" opacity=".8"/><g class="map-spray" transform="translate(0 -55)" stroke="#acded3" stroke-width="4" stroke-dasharray="8 14"><path d="m498 385-20 65m40-65 12 65m62-65-12 65m32-65 18 65m62-65-12 65m32-65 20 65"/></g><g class="map-shade"><path d="M790 188h270v110H790Z" fill="#7d9568" stroke="#becb91" stroke-width="4"/><path d="M790 210h270m-270 28h270m-270 28h270" stroke="#465f47" stroke-width="3"/></g><g class="map-sprout" transform="translate(252 125) scale(.58)" fill="#b2d781" stroke="#d7e7b3" stroke-width="3"><path d="M602 426v-50m0 34q-39-1-32-29 28-2 32 29m0-15q2-37 33-31 4 27-33 31Z"/></g>',
  },
  waterway: {
    place: '山溪水渠 · 清晨', art: '/assets/waterway-art.webp',
    title: '把水送回温室', description: '沿水渠检查栈道、分水闸和蓄水池。',
    doneTitle: '水退了，石阶下有个箱子', doneDescription: '温室有水了。去补给站和阿岚一起打开漂来的箱子。',
    points: { route: { x: 264, y: 573 }, patrol: { x: 545, y: 427 }, gates: { x: 770, y: 387 }, reservoir: { x: 934, y: 463 } },
    nodes: [{ x: 213, y: 733 }, { x: 236, y: 629 }, { x: 264, y: 573 }, { x: 354, y: 485 }, { x: 442, y: 402 }, { x: 545, y: 427 }, { x: 658, y: 389 }, { x: 770, y: 387 }, { x: 886, y: 432 }, { x: 934, y: 463 }],
    edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]],
    anchors: { route: { x: 235, y: 548 }, patrol: { x: 552, y: 410 }, gates: { x: 784, y: 357 }, reservoir: { x: 940, y: 645 } },
    names: { route: '巡检牌', patrol: '巡渠栈道', gates: '分水闸', reservoir: '蓄水池' },
    checkpoints: { '取水口': { x: 442, y: 402 }, '石桥': { x: 545, y: 427 }, '水车': { x: 934, y: 463 } },
    overlay: '<defs><clipPath id="reservoir-mask"><path d="M861 492H1033V627H861Z"/></clipPath><linearGradient id="reservoir-fill" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="#8ebfc1"/><stop offset="1" stop-color="#387e90"/></linearGradient></defs>' +
      '<path class="flowing-water" d="M42 134Q222 143 302 275T478 345" fill="none" stroke="#b1ded6" stroke-width="7" stroke-linecap="round" stroke-dasharray="28 28"/><g class="reservoir-scene" clip-path="url(#reservoir-mask)"><rect x="860" y="492" width="174" height="135" fill="#244e5b" opacity=".92"/><rect id="waterway-level" x="861" y="627" width="172" height="0" fill="url(#reservoir-fill)" opacity=".96"/><path id="waterway-surface" d="M866 0Q889 -4 912 0T956 0T1000 0T1028 0" fill="none" stroke="#d0ede4" stroke-opacity=".75" stroke-width="2"/></g>' +
      '<g class="reservoir-readout" transform="translate(949 552)"><rect x="-47" y="-19" width="94" height="38" rx="7" fill="#173c43" stroke="#82b5b0" stroke-width="1.5"/><text id="waterway-reading" y="6" text-anchor="middle" fill="#e3efd9" font-size="19" font-weight="600">0</text></g>' +
      '<g class="waterway-gate" transform="translate(645 264)" data-gate="1"><svg width="52" height="70" overflow="hidden"><rect class="gate-pool" width="52" height="70" rx="2"/><g class="gate-panel"><rect x="1" y="3" width="50" height="65" rx="2"/><path d="M5 20H47M5 37H47M5 54H47"/></g></svg><circle class="gate-indicator" cx="35" cy="-30" r="10"/><text x="35" y="-25" text-anchor="middle" font-size="15" font-weight="700" fill="#f7ebc5">1</text></g>' +
      '<g class="waterway-gate" transform="translate(702 264)" data-gate="2"><svg width="49" height="70" overflow="hidden"><rect class="gate-pool" width="49" height="70" rx="2"/><g class="gate-panel"><rect x="1" y="3" width="47" height="65" rx="2"/><path d="M5 20H44M5 37H44M5 54H44"/></g></svg><circle class="gate-indicator" cx="30" cy="-30" r="10"/><text x="30" y="-25" text-anchor="middle" font-size="15" font-weight="700" fill="#f7ebc5">2</text></g>' +
      '<g class="waterway-gate" transform="translate(754 264)" data-gate="3"><svg width="50" height="70" overflow="hidden"><rect class="gate-pool" width="50" height="70" rx="2"/><g class="gate-panel"><rect x="1" y="3" width="48" height="65" rx="2"/><path d="M5 20H45M5 37H45M5 54H45"/></g></svg><circle class="gate-indicator" cx="29" cy="-30" r="10"/><text x="29" y="-25" text-anchor="middle" font-size="15" font-weight="700" fill="#f7ebc5">3</text></g>' +
      '<g class="waterway-gate" transform="translate(807 264)" data-gate="4"><svg width="51" height="70" overflow="hidden"><rect class="gate-pool" width="51" height="70" rx="2"/><g class="gate-panel"><rect x="1" y="3" width="49" height="65" rx="2"/><path d="M5 20H46M5 37H46M5 54H46"/></g></svg><circle class="gate-indicator" cx="28" cy="-30" r="10"/><text x="28" y="-25" text-anchor="middle" font-size="15" font-weight="700" fill="#f7ebc5">4</text></g>' +
      '<g class="waterway-gate" transform="translate(861 264)" data-gate="5"><svg width="61" height="70" overflow="hidden"><rect class="gate-pool" width="61" height="70" rx="2"/><g class="gate-panel"><rect x="1" y="3" width="59" height="65" rx="2"/><path d="M5 20H56M5 37H56M5 54H56"/></g></svg><circle class="gate-indicator" cx="26" cy="-30" r="10"/><text x="26" y="-25" text-anchor="middle" font-size="15" font-weight="700" fill="#f7ebc5">5</text></g>' +
      '<path class="waterway-outflow" d="M961 647Q1007 690 1058 725T1126 765" fill="none" stroke="#b3e4de" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 28"/>' +
      '<g transform="translate(1075 606)"><g class="wheel-rotor" stroke="#ac9c73" stroke-width="3"><circle r="27" fill="#354e49" fill-opacity=".8"/><path d="M-26 0H26M0-26V26M-18-18L18 18M-18 18L18-18"/><circle r="5" fill="#b8a370"/></g></g>',
  },
};

export { homeward } from './homeward.js';
export { availableScenes, chapterScenes } from './story-scenes.js';
