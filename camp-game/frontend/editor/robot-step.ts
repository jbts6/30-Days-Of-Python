import type { RunResult } from '../shared/contracts.js';

/** 从实际运行、草稿变化与完成记录推导机器人引导步骤。 */
export function robotStep(result: RunResult | undefined, ready: boolean, hasCode: boolean, completed: boolean) {
  if (!hasCode && !completed) return { state: "waiting", title: "写下第一句问候", note: "先输入 print，加上英文圆括号，把带引号的问候写在括号里。需要帮助时点「给我一点提示」。" };
  if (result?.stale) return { state: "waiting", title: "运行这一版问候", note: "代码改过了。再点一次「运行代码」。" };
  if (result?.status === "running") return { state: "waiting", title: "正在运行", note: "小灯的屏幕就要亮了。" };
  if (completed) return { state: "ready", title: "小灯已经醒了", note: "你还可以换一句话，再试一次。" };
  if (ready) return { state: "ready", title: "小灯收到你的问候了", note: "点「按下唤醒键」，叫醒小灯。", status: "可以唤醒小灯" };
  if (result?.status === "succeeded") {
    return { state: "next", title: "再试一句你想说的话", note: "看一下屏幕：是你想说的话吗？改好后再运行。", status: "请修改问候语" };
  }
  if (result) return { state: "attention", title: "小灯没收到这句话", note: "看看运行反馈，再试一次。" };
  return { state: "waiting", title: "运行你的问候", note: "点「运行代码」，看看屏幕收到了什么。" };
}
