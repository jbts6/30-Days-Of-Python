import type { LabInputs, LabInput, LabResult, Pilot, ValveInput, HandoffInput, DetectiveInput, FilesInput } from './types.js';
import { element } from '../dom.js';
import { actionButton, selectControl, controlId } from './view.js';
import { labScene } from './scenes.js';

const defaults: LabInputs = {
  valve: { water: 50, operator: '<=' }, route: { start: 1, stop: 4, cursor: 0 },
  handoff: { mode: 'print', count: 3 }, alias: { operation: 'reset' },
  detective: { source: 'list', probe: 'inspect', lookup: '2' },
  files: { mode: 'a', exists: true }, trace: { variant: 0 },
};

function valve(root: HTMLElement, draft: LabInputs['valve'], submit: (value: LabInput) => unknown) {
  const label = element('label', 'learning-field', '水位（目标：低于 50 才打开）');
  const slider = controlId(element('input'), 'lab-water');
  slider.type = 'range'; slider.min = '45'; slider.max = '55'; slider.step = '1'; slider.value = String(draft.water);
  const value = element('output', '', String(draft.water));
  slider.addEventListener('input', () => { draft.water = Number(slider.value); value.textContent = slider.value; });
  label.append(slider, value);
  root.append(label, selectControl<ValveInput['operator']>('阀门判断', 'lab-operator', [['<', 'water < 50'], ['<=', 'water <= 50']],
    draft.operator, value => { draft.operator = value; }),
  actionButton('试开阀门', 'lab-submit', () => submit({ ...draft }), false));
}

function route(root: HTMLElement, draft: LabInputs['route'], submit: (value: LabInput) => unknown) {
  const numbers: [string, string][] = Array.from({ length: 7 }, (_, i) => [String(i), String(i)]);
  root.append(element('p', 'learning-note', '目标：巡检第 1—4 扇闸门。每按一次前进一步。改变起止值会从头出发。'),
    selectControl('起点 start', 'lab-start', numbers.slice(0, 5), String(draft.start), value => { draft.start = Number(value); draft.cursor = 0; }),
    selectControl('停止边界 stop', 'lab-stop', numbers.slice(1), String(draft.stop), value => { draft.stop = Number(value); draft.cursor = 0; }));
  root.append(actionButton('前进一步', 'lab-submit', () => submit({ ...draft, cursor: Math.min(6, draft.cursor + 1) }), false),
    actionButton('回到起点', 'lab-reset', () => submit({ ...draft, cursor: 0 })));
}

function handoff(root: HTMLElement, draft: LabInputs['handoff'], submit: (value: LabInput) => unknown) {
  root.append(selectControl('损坏数量', 'lab-count', [1, 2, 3, 4, 5, 6].map(i => [String(i), `${i} 件`] as const), String(draft.count),
    value => { draft.count = Number(value); }),
  selectControl<HandoffInput['mode']>('函数怎样交接', 'lab-mode', [['print', 'print(count * 2)'], ['return', 'return count * 2']], draft.mode,
    value => { draft.mode = value; }),
  actionButton('交给下一道工序，加 1 件备用', 'lab-submit', () => submit({ ...draft }), false));
}

function alias(root: HTMLElement, draft: LabInputs['alias'], submit: (value: LabInput) => unknown) {
  root.append(element('p', 'learning-note', '每次从 original = [[1, 2]] 重新开始，比较一次操作的影响。'));
  for (const [operation, text] of [['inner', '往 copied 的内层加 3'], ['outer', '往 copied 的外层加 [3]'],
    ['alias', '往 alias 的外层加 [3]'], ['reset', '只看初始关系']] as const) {
    root.append(actionButton(text, 'lab-' + operation, () => submit({ operation }), operation === 'reset'));
  }
}

function detective(root: HTMLElement, draft: DetectiveInput, submit: (value: LabInput) => unknown, refresh: () => void) {
  root.append(selectControl<DetectiveInput['source']>('调查现场', 'lab-source', [['list', '列表：取出灯'], ['dict', '字典：查询灯的库存']], draft.source, value => {
    draft.source = value; draft.lookup = value === 'list' ? '2' : 'lamp'; refresh();
  }));
  const choices: [string, string][] = draft.source === 'list' ? [['2', 'items[2]'], ['1', 'items[1]'], ['0', 'items[0]']]
    : [['lamp', "items['lamp']"], ['灯', "items['灯']"], ['绳子', "items['绳子']"]];
  root.append(selectControl('取值位置（可做最小修改）', 'lab-lookup', choices, draft.lookup, value => { draft.lookup = value; }),
    actionButton('探查长度 / 已有键', 'lab-inspect', () => submit({ ...draft, probe: 'inspect' })),
    actionButton('执行取值', 'lab-submit', () => submit({ ...draft, probe: 'read' }), false));
}

function files(root: HTMLElement, draft: LabInputs['files'], submit: (value: LabInput) => unknown) {
  root.append(element('p', 'learning-note', '每次开一个新的临时工作区。选择初始状态，再比较打开方式的后果；不会改动正式项目文件。'),
    selectControl('初始文件', 'lab-exists', [['yes', '已有 note.txt：旧记录'], ['no', 'note.txt 不存在']], draft.exists ? 'yes' : 'no',
      value => { draft.exists = value === 'yes'; }),
    selectControl<FilesInput['mode']>('文件操作', 'lab-mode', [['a', 'a · 追加'], ['w', 'w · 覆盖'], ['x', 'x · 仅创建新文件'], ['delete', '删除 note.txt']], draft.mode,
      value => { draft.mode = value; }),
    actionButton('执行并检查文件', 'lab-submit', () => submit({ ...draft }), false));
}



/** 实验共享保存行为，各自展示对应的 Python 结果。 */
export function labView(pilot: Pilot, drafts: LabInputs, result: LabResult | null | undefined, submit: (value: LabInput) => unknown, refresh: () => void) {
  const root = element('div', 'learning-lab');
  const controls = element('div', 'learning-controls');
  switch (pilot.kind) {
    case 'valve': valve(controls, drafts.valve, submit); break;
    case 'route': route(controls, drafts.route, submit); break;
    case 'handoff': handoff(controls, drafts.handoff, submit); break;
    case 'alias': alias(controls, drafts.alias, submit); break;
    case 'detective': detective(controls, drafts.detective, submit, refresh); break;
    case 'files': files(controls, drafts.files, submit); break;
    case 'trace':
      (pilot.variants || []).forEach((label, variant) => {
        const choice = actionButton(label, 'lab-variant-' + variant, () => submit({ variant }));
        choice.setAttribute('aria-pressed', String(result?.kind === 'trace' && result.input.variant === variant));
        controls.append(choice);
      });
      break;
  }
  root.append(controls);
  if (!result) {
    root.append(element('p', 'learning-empty', '还没有操作结果。先试一次，再改变一个条件做对比。'));
    return root;
  }
  root.append(labScene(result));
  const feedback = element('p', 'learning-lab-feedback', result.message);
  feedback.setAttribute('role', 'status');
  root.append(feedback, element('pre', 'learning-code', result.code));
  return root;
}

/** 根据实验类型恢复输入。 */
export function createLabDrafts(result?: LabResult | null): LabInputs {
  const drafts = structuredClone(defaults);
  if (result) updateLabDrafts(drafts, result);
  return drafts;
}

export function updateLabDrafts(drafts: LabInputs, result: LabResult): void {
  switch (result.kind) {
    case 'valve': drafts.valve = { ...result.input }; break;
    case 'route': drafts.route = { ...result.input }; break;
    case 'handoff': drafts.handoff = { ...result.input }; break;
    case 'alias': drafts.alias = { ...result.input }; break;
    case 'detective': drafts.detective = { ...result.input }; break;
    case 'files': drafts.files = { ...result.input }; break;
    case 'trace': drafts.trace = { ...result.input }; break;
  }
}
