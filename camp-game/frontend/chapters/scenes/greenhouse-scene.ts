import { $, element, requiredNode } from '../../dom.js';
import type { Check } from '../../shared/contracts.js';
import type { greenhouseFeedback } from '../greenhouse-feedback.js';

/** 将实验数据投影到地图和结果栏。 */
export function paintGreenhouse(feedback: ReturnType<typeof greenhouseFeedback>) {
  requiredNode(document, '#prediction-explanation').textContent = feedback.prediction;
  const tank = $('map-tank-water');
  if (tank) {
    const height = feedback.level * .94;
    tank.setAttribute('height', String(height));
    tank.setAttribute('y', String(392 - height));
  }
  const scene = $('map-stage');
  scene.classList.toggle('is-watering', feedback.watering);
  scene.classList.toggle('is-shaded', feedback.shaded);
  scene.classList.toggle('has-sprout', feedback.sprouted);
  $('run-scene').textContent = feedback.summary;
}

export function renderGreenhouseChecks(checks: Check[], id: string) {
  $('experiment-check-title').textContent = checks.length ? '同一段规则，换几组条件再看' : '规则将接受哪些检查？';
  const body = $('experiment-checks');
  body.replaceChildren();
  if (!checks.length) {
    const values = id === 'shade' ? '22°C、30°C、36°C' : '20%、50%、80%';
    body.append(element('li', 'caption', '除当前读数，还会实际运行 ' + values + '。结果都符合规则后，才可以启动装置。'));
    return;
  }
  for (const check of checks) {
    const row = element('li', 'experiment-check ' + (check.passed ? 'passed' : 'failed'));
    const condition = id === 'shade' ? check.temperature + '°C' : check.water_level + '%';
    row.append(element('strong', '', condition), element('span', '', '预期 ' + outputLabel(check.expected)), element('span', '', '实际 ' + outputLabel(check.actual)), element('b', '', check.passed ? '符合' : '再看看'));
    body.append(row);
  }
}

function outputLabel(output: string) { return String(output ?? '').trim() || '不输出（保持关闭）'; }
