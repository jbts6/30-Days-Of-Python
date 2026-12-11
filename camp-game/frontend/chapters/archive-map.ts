import type { ChapterMap } from '../shared/world.js';
import { lampGlow } from '../shared/svg.js';

const windowRain = `
  <defs>
    <clipPath id="archive-window-glass" clipPathUnits="userSpaceOnUse">
      <path d="M143 107h78v64h-78z M232 107h76v64h-76z M144 183h77v64h-77z M232 183h76v64h-76z"/>
    </clipPath>
    <pattern id="archive-rain-far-pattern" width="131" height="89" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="#96bbd6" stroke-width="1.1" stroke-linecap="round">
        <path opacity=".42" d="M9 12v10 M31 65v13 M46 30v9 M79 8v12 M94 52v13 M120 24v10"/>
        <path opacity=".27" d="M14 46v7 M26 15v9 M53 72v7 M68 49v9 M89 27v8 M106 71v10 M125 57v6"/>
      </g>
    </pattern>
    <pattern id="archive-rain-near-pattern" width="151" height="109" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="#b7d6ea" stroke-width="1.8" stroke-linecap="round">
        <path opacity=".57" d="M12 56v23 M58 13v18 M92 65v24 M130 27v19"/>
        <path opacity=".36" d="M25 18v14 M53 77v19 M78 39v15 M142 79v17"/>
      </g>
    </pattern>
  </defs>
  <g class="archive-rain" clip-path="url(#archive-window-glass)">
    <g transform="skewX(-21)">
      <rect class="archive-rain-far" x="125" y="-120" width="315" height="420" fill="url(#archive-rain-far-pattern)"/>
      <rect class="archive-rain-near" x="125" y="-120" width="315" height="420" fill="url(#archive-rain-near-pattern)"/>
    </g>
  </g>`;

/** 雨夜档案室：窗外雨线、台灯和沿墙的时间线。 */
export const archiveMap: ChapterMap = {
  place: '旧档案室 · 雨夜', art: '/assets/archive-art.webp',
  title: '雨声里，有人留下了路线。', description: '翻开值班簿、整理站点卡、接起时间线，再修复受潮的记录。',
  doneTitle: '通向山顶的线索，接起来了。', doneDescription: '档案室的台灯重新亮起。穿过巡林区，就能接近山顶联络站。',
  points: {
    logbook: { x: 260, y: 585 }, station_record: { x: 495, y: 410 },
    date_trail: { x: 775, y: 325 }, record_repair: { x: 970, y: 585 },
  },
  anchors: {
    logbook: { x: 260, y: 539 }, station_record: { x: 495, y: 372 },
    date_trail: { x: 775, y: 270 }, record_repair: { x: 970, y: 540 },
  },
  nodes: [
    { x: 220, y: 775 }, { x: 260, y: 585 }, { x: 495, y: 585 },
    { x: 495, y: 410 }, { x: 775, y: 585 }, { x: 775, y: 325 },
    { x: 970, y: 585 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [4, 6],
  ],
  names: { logbook: '值班簿', station_record: '站点卡盒', date_trail: '时间线', record_repair: '记录修复台' },
  overlay: windowRain + lampGlow([
    { x: 367, y: 224, rx: 43, ry: 61 },
    { x: 1061, y: 275, rx: 45, ry: 62 },
  ]) + ['logbook', 'station_record', 'date_trail', 'record_repair'].map((id, i) => '<g class="archive-light" data-archive-light="' + id + '"><ellipse cx="' + [263, 494, 778, 962][i] + '" cy="' + [442, 199, 200, 444][i] + '" rx="68" ry="35" fill="#edcf86"/></g>').join(''),
};
