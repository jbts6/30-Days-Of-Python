/** 开阔巡林地：林路通向一块可反复演练的石台。 */
export const forestMap = {
  place: '巡林训练地 · 雨后', art: '/assets/forest-art.webp',
  title: '这次，我们有了新的伙伴。', description: '按蓝图唤醒伙伴，保存各自状态，学会充能，再一起打开林间通路。',
  doneTitle: '伙伴们，准备好一起出发了。', doneDescription: '林间通路已打开。巡检和搬运伙伴会照看营地，你和小灯继续向通讯站前进。',
  points: { blueprint: { x: 230, y: 650 }, buddy_battery: { x: 430, y: 410 }, field_charge: { x: 680, y: 620 }, forest_battle: { x: 965, y: 540 } },
  nodes: [{ x: 180, y: 810 }, { x: 230, y: 650 }, { x: 320, y: 530 }, { x: 430, y: 410 }, { x: 520, y: 550 }, { x: 680, y: 620 }, { x: 820, y: 540 }, { x: 965, y: 540 }],
  edges: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [6, 7]],
  names: { blueprint: '伙伴蓝图', buddy_battery: '伙伴整备架', field_charge: '林间充能台', forest_battle: '林间演练场' },
  overlay: '<g class="forest-arena"><ellipse cx="950" cy="405" rx="190" ry="140" fill="#886449" opacity=".18"/><g class="forest-enemy"><path d="m990 300 65 35v95l-65 35-65-35v-95Z" fill="#6e6960" stroke="#ae9774" stroke-width="7"/><path d="m954 365 22 10m24 0 22-10" stroke="#e0a27b" stroke-width="7"/></g><g class="forest-fighter"><rect x="785" y="365" width="68" height="70" rx="17" fill="#597c6a" stroke="#cbcc94" stroke-width="5"/><circle cx="804" cy="390" r="5" fill="#ead89e"/><circle cx="832" cy="390" r="5" fill="#ead89e"/></g><path class="forest-shield" d="M775 340q45-25 88 0v68q-44 80-88 0Z" fill="#93ccbd33" stroke="#b7e1d2" stroke-width="6"/><path class="forest-strike" d="m861 382 45 10-29 18 46 3" stroke="#f3ce8b" stroke-width="8" fill="none"/><text id="forest-shield-value" x="815" y="300" text-anchor="middle" fill="#d6e6cc" font-size="21">护盾 0</text><text id="forest-barrier-value" x="990" y="285" text-anchor="middle" fill="#edc4a1" font-size="21">障碍</text></g>',
};
