import type { RunResult } from '../shared/contracts.js';

/** 从实际运行、草稿变化与完成记录推导机器人引导步骤。 */
export function robotStep(result: RunResult | undefined, ready: boolean, changed: boolean, completed: boolean) {
  if (result?.stale) return { state: "waiting", title: "运行这一版问候", note: "代码改过了。再点一次「运行代码」。" };
  if (result?.status === "running") return { state: "waiting", title: "正在把问候送到屏幕", note: "等一下，看看小灯的屏幕显示什么。" };
  if (completed) return { state: "ready", title: "小灯已经醒了", note: "你还可以换一句话，再试一次。" };
  if (ready) return { state: "ready", title: "小灯收到你的问候了", note: "点输出区的「按下唤醒键」，叫醒小灯。", status: "可以唤醒小灯" };
  if (result?.status === "succeeded") {
    if (!changed && result.stdout?.trim() === "你好，小灯") return { state: "next", title: "示例跑通了，换你来打招呼", note: "屏幕显示了「你好，小灯」。只改引号里的字，再运行一次。", select: true, status: "示例已运行" };
    return { state: "next", title: "再给小灯一句自己的问候", note: "看一下屏幕：是你想说的话吗？改好后再运行。", status: "还要检查问候" };
  }
  if (result) return { state: "attention", title: "这次没能送出问候", note: "看看输出区的说明，再试一次。" };
  return changed
    ? { state: "waiting", title: "运行你的问候", note: "点「运行代码」，看看屏幕收到了什么。" }
    : { state: "waiting", title: "先试试原来的问候", note: "点「运行代码」，看看小灯的屏幕会显示什么。" };
}
