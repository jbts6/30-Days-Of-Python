/** 雨夜档案室：窗外雨线、台灯和沿墙的时间线。 */
export const archiveMap = {
  place: '旧档案室 · 雨夜', art: '/assets/archive-art.webp',
  title: '雨声里，有人留下了路线。', description: '翻开值班簿、整理站点卡、接起时间线，再修复受潮的记录。',
  doneTitle: '通向山顶的线索，接起来了。', doneDescription: '档案室的台灯重新亮起。穿过巡林区，就能接近山顶联络站。',
  points: { logbook: { x: 270, y: 600 }, station_record: { x: 495, y: 360 }, date_trail: { x: 775, y: 350 }, record_repair: { x: 970, y: 590 } },
  nodes: [{ x: 220, y: 795 }, { x: 270, y: 600 }, { x: 495, y: 600 }, { x: 495, y: 360 }, { x: 775, y: 600 }, { x: 775, y: 350 }, { x: 970, y: 590 }],
  edges: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [4, 6]],
  names: { logbook: '值班簿', station_record: '站点卡盒', date_trail: '时间线', record_repair: '记录修复台' },
  overlay: '<path class="archive-rain" d="m162 150-16 40m55-50-16 40m58-26-16 40m54-55-16 40m-100 35-16 40m58-26-16 40m54-55-16 40" stroke="#a8c7cb" stroke-width="4" opacity=".45"/>' + ['logbook', 'station_record', 'date_trail', 'record_repair'].map((id, i) => '<g class="archive-light" data-archive-light="' + id + '"><ellipse cx="' + [270, 495, 775, 970][i] + '" cy="' + [450, 220, 220, 450][i] + '" rx="68" ry="35" fill="#edcf86"/></g>').join(''),
};
