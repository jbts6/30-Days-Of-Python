export type PropAction = { target?: string; foreground?: boolean; note?: string; sign?: boolean; wardrobe?: boolean; notice?: boolean };
export const objects: Record<string, [string, string, PropAction][]> = {
  camp: [
    ['pine', '小松树', { note: '刚落下的松果藏在树根边。风一吹，树枝轻轻晃了一下。' }],
    ['tent', '营地帐篷', { wardrobe: true }],
    ['bench', '旧工作台', { target: 'robot' }],
    ['lamp', '营地路灯', { target: 'lamp' }],
    ['trail-sign', '营地路牌', { sign: true }],
    ['radio-hut', '广播小屋', { target: 'radio' }],
  ],
  greenhouse: [
    ['tank', '水位台', { target: 'water' }],
    ['sprinkler', '灌溉架', { target: 'irrigation' }],
    ['shade', '遮阳架', { target: 'shade' }],
    ['seedlings', '小菜苗', { note: '菜苗把叶子朝向亮处。小灯趴低一点，数了数新长的叶子。' }],
  ],
  waterway: [
    ['route-board', '巡检牌', { target: 'route' }],
    ['intake', '取水口', { note: '水从石渠流进来。这里是小灯巡渠时经过的第一处。' }],
    ['patrol-bridge', '巡渠栈道', { target: 'patrol' }],
    ['gates', '分水闸', { target: 'gates' }],
    ['reservoir', '蓄水池', { target: 'reservoir' }],
  ],
  workshop: [
    ['demo-bench', '示范台', { target: 'routine' }],
    ['calibration-rack', '校准架', { target: 'calibration' }],
    ['parts-scale', '回收秤', { target: 'parts_cost' }],
    ['precision-rule', '精密尺', { target: 'measuring' }],
  ],
  archive: [
    ['logbook-desk', '值班簿', { target: 'logbook' }],
    ['station-card-cabinet', '站点卡盒', { target: 'station_record' }],
    ['timeline-board', '时间线', { target: 'date_trail' }],
    ['record-repair-desk', '记录修复台', { target: 'record_repair' }],
  ],
  supply: [
    ['notice', '阅读告示牌上的来访便条', { notice: true }],
    ['shelves', '物资货架', { target: 'stockroom' }],
    ['packing-table', '打包台', { target: 'packing' }],
    ['handover-cabinet', '交接柜', { target: 'handover' }],
    ['pine', '溪边松树', { note: '树根边能听见溪水。小灯停了一下，把脚上的泥蹭在石头边。', foreground: true }],
  ],
};
