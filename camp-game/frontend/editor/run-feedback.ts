import type { Check, Proof, RunResult } from '../shared/contracts.js';
import { explainFailure } from '../error-explainer.js';

function shortOutput(text: string) {
  const line = text.trim().replace(/\r?\n/g, ' → ');
  return line.length > 160 ? line.slice(0, 157) + '…' : line || '没有输出';
}

function failedCondition(check: Check) {
  const inputs = Object.entries(check.inputs).map(([name, value]) => name === 'countries' && Array.isArray(value)
    ? '题目提供的国家记录（' + value.length + '条）'
    : name + ' = ' + JSON.stringify(value)).join('，');
  const condition = inputs ? '输入 ' + shortOutput(inputs) + '。' : '';
  const assertion = check.assertions?.find(item => item.passed === false);
  if (assertion) return condition + assertion.id + '。预期 ' + shortOutput(JSON.stringify(assertion.expected))
    + '，实际 ' + shortOutput(JSON.stringify(assertion.actual)) + '。';
  if (typeof check.expected !== 'string' || typeof check.actual !== 'string') {
    return condition + '这组没通过。请核对文件检查结果和终端输出。';
  }
  return condition + '预期 ' + shortOutput(check.expected) + '，实际 ' + shortOutput(check.actual) + '。';
}

/** 用本次运行和服务端保存的验证结果说明下一步。 */
export function runFeedback(result: RunResult | undefined, proof: Proof | false | undefined, completed: boolean, chapter?: string) {
  const enabled = completed ? '已启用' : proof ? '可启用' : '未启用';
  const outcome = (execution: string, check: string, detail = '', attention = false) => ({ steps: [execution, check, enabled], detail, attention });
  if (result?.status === 'cancelled') return outcome('本次已停止', '没有检查', '可以修改代码或再次运行。');
  const failed = result?.experiment?.checks.find(check => !check.passed);
  if (result?.stale) {
    const summary = failed ? failedCondition(failed) : shortOutput(result.stdout ?? '');
    return outcome('先前版本', proof ? '已通过' : '重新运行后检查', '代码已修改 · 上次运行：' + summary);
  }
  if (!result) return proof ? outcome('已运行', '已通过') : outcome('等待运行', '等待检查');
  if (result.status === 'incomplete') return outcome('等待输入', '尚未运行', result.message);
  if (result.status === 'running') return outcome('运行中', '等待检查', result.message);
  if (result.status !== 'succeeded') {
    const status = { failed: '出现错误', timeout: '运行超时', output_limit: '输出过多', unavailable: '暂时不可用' };
    return outcome(status[result.status], '没有通过', explainFailure(result, chapter).message, true);
  }
  const rule = result.experiment?.rule_message;
  if (failed || rule) return outcome('运行成功', '需要调整', failed ? failedCondition(failed) : rule, true);
  if (proof) return outcome('运行成功', '已通过', completed ? '' : '检查通过了。点下方的按钮试一试。');
  return outcome('运行成功', '需要调整', result.message || '照着任务目标调整代码，再检查一次。', true);
}
