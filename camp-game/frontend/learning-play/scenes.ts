import type { LabData, LabResult } from './types.js';
import { element } from '../dom.js';

function container(label: string, text: string, className = '') {
  const node = element('div', 'learning-object ' + className);
  node.append(element('small', '', label), element('strong', '', text));
  return node;
}

function valve(root: HTMLElement, data: LabData['valve']) {
  const meter = element('meter');
  meter.min = 45; meter.max = 55; meter.value = data.water;
  meter.setAttribute('aria-label', `实际水位 ${data.water}`);
  root.append(container('实际水位', String(data.water)), meter,
    container('阀门后果', data.open ? '打开 · 正在浇水' : '关闭 · 停止浇水', data.correct ? 'is-good' : 'is-warning'));
}

function route(root: HTMLElement, data: LabData['route']) {
  const path = element('ol', 'learning-route');
  for (let gate = 1; gate <= 4; gate++) {
    const visited = data.visited.includes(gate);
    const item = element('li', visited ? 'visited' : '', `${gate}`);
    item.append(element('small', '', visited ? '已巡检' : '未到达'));
    path.append(item);
  }
  root.append(path, element('p', '', `实际走过：${data.visited.join(' → ') || '尚未出发'}${data.finished ? ' · 路线已结束' : ''}`));
}

function handoff(root: HTMLElement, data: LabData['handoff']) {
  root.classList.add('learning-handoff');
  root.append(container('屏幕显示', data.screen || '没有打印'),
    container('调用者收到', data.received === null ? 'None' : String(data.received)),
    container('下一工序 + 1', data.error || String(data.total), data.error ? 'is-warning' : 'is-good'));
}

function alias(root: HTMLElement, data: LabData['alias']) {
  const graph = element('div', 'learning-alias-map');
  graph.append(container('original、alias → 外层 A', JSON.stringify(data.original)),
    container('copied → 外层 B', JSON.stringify(data.copied)));
  root.append(graph, element('div', 'learning-shared', `A[0] 和 B[0] → 同一个内层 ${JSON.stringify(data.original[0])}`),
    element('p', 'learning-note', '外层 A 与 B 不同；共享内层的关系没有因为 copy() 而消失。'));
}

function detective(root: HTMLElement, data: LabData['detective']) {
  root.append(container('现场对象', JSON.stringify(data.source)), container('探查证据', data.evidence));
  if (data.error) root.append(container('错误线索', data.error, 'is-warning'));
  else if (data.result !== null) root.append(container('取值结果', String(data.result), 'is-good'));
}

function files(root: HTMLElement, data: LabData['files']) {
  root.classList.add('learning-file-diff');
  for (const [label, content] of [['操作前', data.before], ['操作后', data.exists ? data.content : null]]) {
    const file = element('div', 'learning-file');
    file.append(element('small', '', label + ' · note.txt'),
      element('pre', '', content === null ? '文件不存在' : content || '空文件'));
    root.append(file);
  }
  if (data.error) root.append(element('p', 'learning-error', data.error));
}



/** 使用文字和形状共同表达状态，色彩不承担唯一含义。 */
export function labScene(result: LabResult) {
  const root = element('div', 'learning-scene');
  root.dataset.kind = result.kind;
  switch (result.kind) {
    case 'valve': valve(root, result.data); break;
    case 'route': route(root, result.data); break;
    case 'handoff': handoff(root, result.data); break;
    case 'alias': alias(root, result.data); break;
    case 'detective': detective(root, result.data); break;
    case 'files': files(root, result.data); break;
    case 'trace': root.append(container(result.data.label, result.data.items.join(' → '))); break;
  }
  return root;
}
