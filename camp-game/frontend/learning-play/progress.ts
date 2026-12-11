import type { LessonEvidence, Answer } from './types.js';
/** 学习标签描述已取得的证据，课程通关单独显示。 */
export function learningStage(record: LessonEvidence | null | undefined): string {
  if (!record) return '待体验';
  const independent = (answer: Answer | undefined) => answer?.correct && !answer.assisted;
  if (record.run && independent(record.review?.first)) return '间隔巩固';
  if (record.run && independent(record.transfer?.first)) return '独立应用';
  if (record.run && record.transfer?.last?.correct) return '辅助完成';
  if (record.run) return '代码已通过 · 待迁移';
  if (record.lab || record.prediction) return '已体验';
  return '待体验';
}

/** 从最近一次正确迁移起留出三天，日期只在本地展示。 */
export function reviewDate(record: LessonEvidence | null | undefined): number | null {
  return record?.transfer?.last?.correct ? (record.transfer.last.at + 3 * 86400) * 1000 : null;
}

/** 到期复习不自动展示上次学习的提示，重新请求后才揭晓。 */
export function hintVisible(record: LessonEvidence | undefined, now = Date.now()): boolean {
  const due = reviewDate(record);
  return !!record?.help && (!due || due > now || record.review_help);
}
