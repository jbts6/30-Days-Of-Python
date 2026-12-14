/** 补给站输入说明与运行前公开的检查条件。 */
import type { SupplyState } from '../shared/contracts.js';

export const rescueNote = '塔博尔岛北岸的石屋里有人受了伤，走不了路。谁捡到这封信，求你找条小船来接他。北边全是礁石，请从东岸上岛。';
export const GOODS = ['饮水', '干粮', '绷带'];
export const IDS = ['parcel_label', 'stockroom', 'packing', 'handover'];
export const VISITORS = ['  阿岚  ', ' 小夏', '岩 叔 '];
const fields: Record<string, Array<keyof typeof roles>> = {
  parcel_label: ['visitor_name'], stockroom: ['stock', 'requested_item'],
  packing: ['stock', 'requested_item', 'quantity'], handover: ['manifest'],
};
const roles = {
  visitor_name: '便条原文：姓名两旁可能有空格', stock: '库存字典：用品名称 → 剩余份数',
  requested_item: '这次要查或装包的用品名称', quantity: '本次装入包裹的份数',
  manifest: '需求字典：每种用品需要多少份',
};
/** 将变量用途和当前值显示为可直接使用的 Python 输入。 */
export function sourceFor(id: string, state: SupplyState) {
  return fields[id].map(key => '# ' + roles[key] + '\n' + key + ' = ' + JSON.stringify(state[key])).join('\n');
}
/** 提前列出服务端实际执行的固定检查条件。 */
export function publicConditions(id: string) {
  if (id === 'parcel_label') return ['当前便条', ...VISITORS.map(name => 'visitor_name = ' + JSON.stringify(name))];
  if (id === 'handover') return ['当前需求', 'manifest = {"饮水":2,"干粮":1}', 'manifest = {"绷带":1}', 'manifest = {"干粮":3,"绷带":2,"饮水":1}'];
  const stock = 'stock = {"饮水":5,"干粮":9,"绷带":3}';
  return ['当前库存与选择', ...GOODS.map((item, i) => stock + '；requested_item = "' + item + '"' + (id === 'packing' ? '；quantity = ' + [3, 1, 3][i] : ''))];
}
