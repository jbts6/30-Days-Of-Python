import { greenhouseFeedback } from './greenhouse-feedback.js';
import { paintGreenhouse, renderGreenhouseChecks } from './scenes/greenhouse-scene.js';
import type { ActionHandler, Action, Catalog, RunResult, SaveSnapshot } from '../shared/contracts.js';
/** 同一座温室里的读数、预测和真实设备反应。 */
import { currentExperiment } from '../shared/experiment.js';
import { $, experimentPanels, requiredNode, button, element } from '../dom.js';

export const GREENHOUSE_IDS = ['water', 'irrigation', 'shade'];
export const isGreenhouse = (id: string) => GREENHOUSE_IDS.includes(id);
export const chapterOneComplete = (save: SaveSnapshot) => ['robot', 'lamp', 'radio'].every(id => save.completed.includes(id));
export const greenhouseTarget = (save: SaveSnapshot) => GREENHOUSE_IDS.find(id => !save.completed.includes(id)) || 'shade';
export { lessonOpen } from '../shared/lesson-access.js';

export default class GreenhouseLab {
  onAction!: ActionHandler;
  current!: string | null;
  fields!: Record<string, { row: HTMLDivElement; range: HTMLInputElement; value: HTMLInputElement }>;
  pending!: Promise<unknown>;
  constructor(onAction: ActionHandler) {
    this.onAction = onAction;
    this.current = null;
    this.fields = {};
    this.pending = Promise.resolve();
    this.buildControls();
  }

  buildControls() {
    const root = element('div', 'chapter-controls');
    root.dataset.chapter = 'greenhouse';
    $('experiment-controls').append(root);
    root.append(element('h3', '', '先设定试验条件'));
    this.addSensor(root, 'water_level', '水位', 0, 100, '%');
    this.addSensor(root, 'temperature', '温度', 10, 45, '°C');
    const prediction = element('fieldset', 'prediction');
    prediction.id = 'water-prediction';
    const question = element('legend', '', '水位正好是 50 时，water_level < 50 会得到什么？');
    question.id = 'prediction-question';
    prediction.append(question);
    const choices = element('div', 'prediction-choices');
    for (const [value, text] of [[true, 'True · 低于 50'], [false, 'False · 不低于 50']] as const) {
      const choice = button(text, 'prediction-choice', () => this.commit(value));
      choice.dataset.prediction = String(value);
      choice.setAttribute('aria-pressed', 'false');
      choices.append(choice);
    }
    prediction.append(choices, element('p', 'caption', '这两个值叫布尔值，表示判断成立或不成立。猜错也可以马上重试。'));
    const explanation = element('p', 'prediction-explanation');
    explanation.id = 'prediction-explanation';
    explanation.setAttribute('role', 'status');
    prediction.append(explanation);
    root.append(prediction);
  }

  addSensor(root: HTMLElement, key: 'water_level' | 'temperature', name: string, min: number, max: number, unit: string) {
    const row = element('div', 'sensor-control');
    const label = element('label', '', name);
    label.htmlFor = key + '-range';
    const range = element('input');
    Object.assign(range, { type: 'range', min, max, step: 1, id: key + '-range' });
    const value = element('input');
    Object.assign(value, { type: 'number', min, max, step: 1, id: key + '-value' });
    value.setAttribute('aria-label', name + '数值');
    const number = element('div', 'sensor-number');
    number.append(value, element('span', '', unit));
    range.addEventListener('input', () => { value.value = range.value; this.previewReadings(); });
    value.addEventListener('input', () => { if (value.validity.valid && value.value !== '') { range.value = value.value; this.previewReadings(); } });
    for (const input of [range, value]) input.addEventListener('change', () => {
      if (!value.reportValidity() || value.value === '') return;
      this.commit(null);
    });
    row.append(label, range, number);
    root.append(row);
    this.fields[key] = { row, range, value };
  }

  commit(prediction: boolean | null) {
    const water = Number(this.fields.water_level.value.value);
    const temperature = Number(this.fields.temperature.value.value);
    if (!Number.isInteger(water) || !Number.isInteger(temperature)) return;
    if (!this.current) return;
    const action: Action = { type: 'experiment', target: this.current, water_level: water, temperature, prediction };
    this.pending = this.pending.then(() => this.onAction(action));
  }

  flush() { return this.pending; }

  previewReadings() {
    const water = this.fields.water_level.value.value;
    const temperature = this.fields.temperature.value.value;
    $('sensor-source').textContent = ['water_level = ' + water, 'temperature = ' + temperature].join(String.fromCharCode(10));
    requiredNode(document, '#prediction-question').textContent = '水位' + (Number(water) === 50 ? '正好' : '') + '是 ' + water + ' 时，water_level < 50 会得到什么？';
  }

  render(save: SaveSnapshot, catalog: Catalog, id: string, result: RunResult | null | undefined, dirty = false) {
    const active = isGreenhouse(id);
    $('game').classList.toggle('greenhouse-mode', active);
    experimentPanels(active);
    if (!active) return;
    this.current = id;
    requiredNode($('sensor-input'), '.caption').textContent = '传感器自动提供 · 代码中可直接使用这两个变量';
    for (const key of ['water_level', 'temperature'] as const) {
      const fields = this.fields[key];
      fields.value.value = String(save.chapters.greenhouse[key]);
      fields.range.value = String(save.chapters.greenhouse[key]);
      fields.row.hidden = key !== (id === 'shade' ? 'temperature' : 'water_level');
    }
    this.previewReadings();
    requiredNode(document, '#water-prediction').hidden = id !== 'water';
    for (const choice of document.querySelectorAll<HTMLButtonElement>('[data-prediction]')) {
      const chosen = save.chapters.greenhouse.prediction === (choice.dataset.prediction === 'true');
      choice.setAttribute('aria-pressed', String(chosen));
    }
    this.renderResults(save, id, result, dirty);
  }

  renderResults(save: SaveSnapshot, id: string, result: RunResult | null | undefined, dirty: boolean) {
    const { proof, experiment, checks } = currentExperiment(save, id, 'greenhouse', result, dirty);
    const activeResult = !result?.stale && (experiment || proof);
    const current = activeResult ? checks.find(check => check.water_level === save.chapters.greenhouse.water_level && check.temperature === save.chapters.greenhouse.temperature) : undefined;
    paintGreenhouse(greenhouseFeedback(id, save.chapters.greenhouse, current, save.completed.includes('shade')));
    renderGreenhouseChecks(checks, id);
  }
}
