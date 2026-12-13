import type { MapLayout } from '../shared/world.js';

const puddleRipples = `
  <g class="forest-puddles" fill="none" stroke="#b1d0d1" stroke-width="1.5">
    <g transform="translate(328 615)"><ellipse class="forest-puddle-ripple" rx="12" ry="4.5"/></g>
    <g transform="translate(555 347)"><ellipse class="forest-puddle-ripple" rx="10" ry="4"/></g>
    <g transform="translate(1009 502)"><ellipse class="forest-puddle-ripple" rx="11" ry="4"/></g>
  </g>`;
const trainingGround = `
  <g class="forest-arena">
    <g class="forest-enemy">
      <ellipse cx="1030" cy="315" rx="39" ry="10" fill="#402913" opacity=".32"/>
      <image href="/assets/atlas/machine.png" x="988" y="209" width="84" height="108"/>
    </g>
    <g class="forest-fighter">
      <ellipse cx="913" cy="343" rx="25" ry="7" fill="#402913" opacity=".32"/>
      <image href="/assets/atlas/buddy.png" x="886" y="258" width="54" height="86"/>
    </g>
    <g class="forest-readout" text-anchor="middle" fill="#fff2d0" font-size="17" stroke="#123531" stroke-width="5" paint-order="stroke">
      <text id="forest-shield-value" x="913" y="245">护盾 0</text>
      <text id="forest-barrier-value" x="1030" y="196">障碍</text>
    </g>
    <path class="forest-shield" d="M880 264q33-19 66 0v44q-33 58-66 0Z" fill="#93ccbd33" stroke="#b7e1d2" stroke-width="3"/>
    <path class="forest-strike" d="m943 285 27 3-15 14 31-3" stroke="#f3ce8b" stroke-width="5" fill="none"/>
  </g>`;

/** 开阔巡林地：林路通向一块可反复演练的石台。 */
export const forestMap: MapLayout = {
  art: '/assets/atlas/maps/forest.png',
  points: {
    blueprint: { x: 220, y: 550 }, buddy_battery: { x: 460, y: 312 },
    field_charge: { x: 700, y: 520 }, forest_battle: { x: 939, y: 425 },
  },
  anchors: {
    blueprint: { x: 211, y: 323 }, buddy_battery: { x: 456, y: 144 },
    field_charge: { x: 705, y: 321 }, forest_battle: { x: 986, y: 149 },
  },
  nodes: [
    { x: 165, y: 750 }, { x: 190, y: 650 }, { x: 220, y: 550 },
    { x: 310, y: 466 }, { x: 370, y: 397 }, { x: 460, y: 312 },
    { x: 470, y: 480 }, { x: 610, y: 515 }, { x: 700, y: 520 },
    { x: 790, y: 510 }, { x: 869, y: 462 }, { x: 939, y: 425 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [6, 7],
    [7, 8], [8, 9], [9, 10], [10, 11],
  ],
  names: { blueprint: '伙伴蓝图', buddy_battery: '伙伴整备架', field_charge: '林间充能台', forest_battle: '林间演练场' },
  overlay: puddleRipples + trainingGround,
};
