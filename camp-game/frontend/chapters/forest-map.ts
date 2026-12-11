import type { ChapterMap } from '../shared/world.js';

const puddleRipples = `
  <g class="forest-puddles" fill="none" stroke="#b1d0d1" stroke-width="1.5">
    <g transform="translate(344 657)"><ellipse class="forest-puddle-ripple" rx="12" ry="4.5"/></g>
    <g transform="translate(533 378)"><ellipse class="forest-puddle-ripple" rx="10" ry="4"/></g>
    <g transform="translate(990 538)"><ellipse class="forest-puddle-ripple" rx="11" ry="4"/></g>
  </g>`;
/** 开阔巡林地：林路通向一块可反复演练的石台。 */
export const forestMap: ChapterMap = {
  place: '巡林训练地 · 雨后', art: '/assets/forest-art.webp',
  title: '这次，我们有了新的伙伴。', description: '按蓝图唤醒伙伴，保存各自状态，学会充能，再一起打开林间通路。',
  doneTitle: '伙伴们，准备好一起出发了。', doneDescription: '林间通路已打开。巡检和搬运伙伴会照看营地，你和小灯继续向通讯站前进。',
  points: {
    blueprint: { x: 220, y: 550 }, buddy_battery: { x: 460, y: 348 },
    field_charge: { x: 700, y: 520 }, forest_battle: { x: 960, y: 536 },
  },
  anchors: {
    blueprint: { x: 220, y: 505 }, buddy_battery: { x: 455, y: 315 },
    field_charge: { x: 700, y: 495 }, forest_battle: { x: 965, y: 478 },
  },
  nodes: [
    { x: 165, y: 750 }, { x: 190, y: 650 }, { x: 220, y: 550 },
    { x: 310, y: 466 }, { x: 393, y: 400 }, { x: 460, y: 348 },
    { x: 470, y: 480 }, { x: 610, y: 515 }, { x: 700, y: 520 },
    { x: 790, y: 510 }, { x: 875, y: 510 }, { x: 960, y: 536 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [6, 7],
    [7, 8], [8, 9], [9, 10], [10, 11],
  ],
  names: { blueprint: '伙伴蓝图', buddy_battery: '伙伴整备架', field_charge: '林间充能台', forest_battle: '林间演练场' },
  overlay: puddleRipples + '<g class="forest-arena"><ellipse cx="950" cy="405" rx="190" ry="140" fill="#886449" opacity=".18"/><g class="forest-enemy"><path d="m990 300 65 35v95l-65 35-65-35v-95Z" fill="#6e6960" stroke="#ae9774" stroke-width="7"/><path d="m954 365 22 10m24 0 22-10" stroke="#e0a27b" stroke-width="7"/></g><g class="forest-fighter"><rect x="785" y="365" width="68" height="70" rx="17" fill="#597c6a" stroke="#cbcc94" stroke-width="5"/><circle cx="804" cy="390" r="5" fill="#ead89e"/><circle cx="832" cy="390" r="5" fill="#ead89e"/></g><path class="forest-shield" d="M775 340q45-25 88 0v68q-44 80-88 0Z" fill="#93ccbd33" stroke="#b7e1d2" stroke-width="6"/><path class="forest-strike" d="m861 382 45 10-29 18 46 3" stroke="#f3ce8b" stroke-width="8" fill="none"/><text id="forest-shield-value" x="815" y="300" text-anchor="middle" fill="#d6e6cc" font-size="21">护盾 0</text><text id="forest-barrier-value" x="990" y="285" text-anchor="middle" fill="#edc4a1" font-size="21">障碍</text></g>',
};
