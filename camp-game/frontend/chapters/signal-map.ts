import type { ChapterMap } from '../shared/world.js';
/** 高处通讯站通过三条信号线联络山谷。 */
export const signalMap: ChapterMap = {
  place: '山谷通讯站 · 蓝调时刻', art: '/assets/signal-art.webp',
  title: '远方，也有人在等一个回音。', description: '检查信号、读懂响应、处理断线，把山谷消息接到一起。',
  doneTitle: '第一声回音，穿过了山谷。', doneDescription: '北坡、水渠和营地重新建立联络。下一站整理气象记录，给大家安排用水。',
  points: {
    signal_status: { x: 230, y: 585 }, signal_data: { x: 475, y: 415 },
    signal_retry: { x: 735, y: 590 }, relay_messages: { x: 980, y: 425 },
  },
  anchors: {
    signal_status: { x: 230, y: 550 }, signal_data: { x: 475, y: 389 },
    signal_retry: { x: 735, y: 550 }, relay_messages: { x: 980, y: 395 },
  },
  nodes: [
    { x: 125, y: 785 }, { x: 180, y: 680 }, { x: 230, y: 585 },
    { x: 325, y: 505 }, { x: 405, y: 455 }, { x: 475, y: 415 },
    { x: 460, y: 505 }, { x: 580, y: 520 }, { x: 670, y: 555 },
    { x: 735, y: 590 }, { x: 815, y: 525 }, { x: 925, y: 470 },
    { x: 980, y: 425 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [6, 7],
    [7, 8], [8, 9], [9, 10], [10, 11], [11, 12],
  ],
  names: { signal_status: '信号测试台', signal_data: '气象接收器', signal_retry: '断线重连器', relay_messages: '消息汇流台' },
  overlay: '<g class="signal-waves" stroke="#97d4db" stroke-width="5" fill="none"><path d="M610 235Q470 120 320 200M640 235Q790 90 940 180M625 265Q770 315 850 365"/></g><g class="signal-node" data-signal-node="north"><circle cx="320" cy="200" r="17"/></g><g class="signal-node" data-signal-node="river"><circle cx="940" cy="180" r="17"/></g><g class="signal-node" data-signal-node="camp"><circle cx="850" cy="365" r="17"/></g><circle class="signal-core" cx="625" cy="250" r="12" fill="#edcf87"/>',
};
