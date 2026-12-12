import type { Check, Inputs, Proof } from '../shared/contracts.js';

type Sprite = 'tag' | 'rope' | 'lamp' | 'blanket';
type Point = [number, number];
export interface Workstation {
  scene: string;
  supply: string;
  bench: string;
  other: string;
  positions: [Point, Point];
  question: string;
  goal: string;
  outputs: string[];
  displayLine: number;
  empty: string;
}

// 两处承接点的坐标以各自正方形近景的宽、高百分比表示。
export const workstations: Record<string, Workstation | undefined> = {
  unique_tags: {
    scene: 'tags', supply: '本批标签',
    bench: '标签筐', other: '留存木匣', positions: [[21, 39], [54, 32]],
    question: '这批物资有几种？',
    goal: '把 labels 转成集合 tags，依次打印集合、种类数和 wanted 是否在其中。',
    displayLine: 0, empty: '空筐 · 0 张标签',
    outputs: ['不重复的标签', '种类数', '找到了吗'],
  },
  arrival_log: {
    scene: 'arrival', supply: '到货签',
    bench: '到货车', other: '留存架', positions: [[73, 33], [20, 29]],
    question: '新到的物资，哪些要上架？',
    goal: '从 stock 建集合，用 add 加入 single，用 update 接收整批 batch，打印库存。',
    displayLine: 0, empty: '库存为空',
    outputs: ['到货后的库存'],
  },
  checkout_log: {
    scene: 'checkout', supply: '出库签',
    bench: '出库箱', other: '留库箱', positions: [[47, 22], [17, 22]],
    question: '发货后还剩什么？',
    goal: '从 stock 建集合，用 remove 发出 sent，用 discard 处理可能缺货的 optional，再打印库存。',
    displayLine: 0, empty: '库存已清空',
    outputs: ['出库后的库存'],
  },
  shared_needs: {
    scene: 'shared', supply: '第二队清单',
    bench: '合单格', other: '单队格', positions: [[85, 36], [15, 36]],
    question: '两队都需要什么？',
    goal: '把 team_a 和 team_b 转成集合，第一行打印并集，第二行打印交集。',
    displayLine: 1, empty: '没有共同物资',
    outputs: ['两队合计', '两队都需要'],
  },
  gap_check: {
    scene: 'gap', supply: '核对签',
    bench: '核对台', other: '归档架', positions: [[84, 34], [27, 32]],
    question: '仓库里还缺什么？',
    goal: '把 needed 和 available 转成集合，先打印需求缺口，再打印只出现在一份清单里的物资。',
    displayLine: 0, empty: '没有缺少的物资',
    outputs: ['还缺少', '只在一边'],
  },
  expedition_kit: {
    scene: 'expedition', supply: '远行清单',
    bench: '配货台', other: '留营木箱', positions: [[43, 32], [86, 37]],
    question: '可以带着这批物资出发吗？',
    goal: '用 required、available 和 forbidden 建集合，依次打印子集、超集、无禁带品三项判断和需求缺口。',
    displayLine: 3, empty: '没有缺少的物资',
    outputs: ['需求齐全', '库存覆盖需求', '无禁带品', '仍缺少'],
  },
};

/** 根据正在查看的那组输入选取物件，缺少对应实物图时使用具名纸签。 */
export function supplyFor(id: string, inputs: Inputs): { name: string; sprite: Sprite } {
  const spec = workstations[id];
  if (!spec) throw new Error('未找到分类所工位');
  if (id === 'arrival_log' || id === 'checkout_log') {
    const arrival = id === 'arrival_log';
    const item = String(arrival ? inputs.single : inputs.sent);
    const sprite = item === '绳子' ? 'rope' : item === '灯' ? 'lamp' : null;
    if (sprite) return { name: (arrival ? '新到的' : '待发的') + item, sprite };
    return { name: item + spec.supply, sprite: 'tag' };
  }
  if (id === 'unique_tags' && Array.isArray(inputs.labels) && !inputs.labels.length) {
    return { name: '空筐登记签', sprite: 'tag' };
  }
  if (id === 'expedition_kit' && Array.isArray(inputs.available) && inputs.available.includes('毯子')) {
    return { name: '远行用毯子', sprite: 'blanket' };
  }
  return { name: spec.supply, sprite: 'tag' };
}

/** 准备动作只接受当前工位明确标出的承接点。 */
export function canPlaceSupply(spec: Workstation, target: string) { return target === spec.bench; }

/** 标签画面取程序实际打印的集合，不用预期输出代替。 */
export function tagResult(check?: Pick<Check, 'passed' | 'actual'>, lineIndex = 0): string[] | null {
  if (!check?.passed) return null;
  const line = check.actual.split('\n')[lineIndex]?.trim();
  if (!line) return null;
  if (line === 'set()') return [];
  if (!/^\{\s*(?:'[^'\\]*'|"[^"\\]*")(?:\s*,\s*(?:'[^'\\]*'|"[^"\\]*"))*\s*,?\s*\}$/.test(line)) return null;
  return [...line.matchAll(/'([^']*)'|"([^"]*)"/g)].map(match => match[1] ?? match[2]).sort();
}

/** 只显示与当前现场版本一致且所有检查都通过的正式运行证明。 */
export function verifiedCheck(proof: Proof | null | undefined, revision: number) {
  if (!proof || proof.state_revision !== revision || !proof.checks.every(check => check.passed)) return;
  return proof.checks[0];
}
