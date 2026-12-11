import type { Check, GreenhouseState } from '../shared/contracts.js';

/** 将当前传感器和真实运行输出转成温室设备的显示状态。 */
export function greenhouseFeedback(id: string, state: GreenhouseState, current: Check | undefined, sprouted: boolean) {
  const output = current?.actual?.trim();
  const watering = id === 'irrigation' && output === '浇水';
  const shaded = id === 'shade' && output === '展开';
  const prediction = id === 'water' && (output === 'True' || output === 'False')
    ? state.water_level + (state.water_level < 50 ? ' 小于 50，所以结果是 True。' : ' 不小于 50，所以结果是 False。') : '';
  const reading = id === 'shade' ? state.temperature + '°C' : '水位 ' + state.water_level + '%';
  let response = '等待运行 · 装置尚未接到新指令';
  if (current) {
    if (id === 'water') response = '判断结果：' + (output || '没有输出');
    else if (id === 'shade') response = '遮阳帘：' + (output || '没有输出');
    else if (watering) response = '阀门打开 · 正在浇水';
    else if (output === '') response = '阀门关闭 · 暂不浇水';
    else response = '控制器收到：' + output;
  }
  return { watering, shaded, sprouted, prediction, level: state.water_level, summary: reading + ' · ' + response };
}
