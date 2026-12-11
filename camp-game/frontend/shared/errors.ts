export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** 从网络、文件或浏览器异常中取出可显示的说明。 */
export function errorMessage(value: unknown) {
  return value instanceof Error ? value.message : String(value);
}

export class ServiceError extends Error {
  constructor(message: string, readonly status: number, private readonly snapshot?: unknown) {
    super(message);
  }

  draftRevision(id: string): number | undefined {
    if (!isRecord(this.snapshot) || !isRecord(this.snapshot.drafts)) return;
    const draft = this.snapshot.drafts[id];
    return isRecord(draft) && typeof draft.revision === 'number' ? draft.revision : undefined;
  }
}
