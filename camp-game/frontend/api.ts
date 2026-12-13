import type { Action, Catalog, Draft, Executor, RunResult, SaveSnapshot } from './shared/contracts.js';
import { isRecord as record, ServiceError } from './shared/errors.js';

export type Bootstrap = { token: string } & (
  { save: SaveSnapshot; catalog: Catalog; executor: Executor; recovery?: undefined }
  | { recovery: { message: string; backups?: string[] }; catalog?: undefined; save?: undefined }
);
type Saved = { save: SaveSnapshot };
type Exported = Saved | { raw_snapshot: string; filename?: string };
type Notes = Record<string, Record<string, string>>;
/** 统一处理同源请求，不将会话令牌持久化。 */
let token = "";
const feedback = new Map<string, Notes>();
export let testChapter = new URLSearchParams(globalThis.location?.search).get("test");

export function learningFeedback(generation: string, target: string) {
  return feedback.get(generation)?.[target] || {};
}

export function setToken(value: string) { token = value; }
export function setTestChapter(value: string | null) { testChapter = value; }

export function request(path: '/api/bootstrap', method?: 'GET', body?: undefined, chapter?: string | null): Promise<Bootstrap>;
export function request(path: `/api/catalog/${string}`): Promise<Catalog>;
export function request(path: '/api/actions', method: 'POST', body: Action): Promise<Saved>;
export function request(path: '/api/save/import', method: 'POST', body: { save: unknown }): Promise<Saved>;
export function request(path: '/api/save/export'): Promise<Exported>;
export function request(path: `/api/drafts/${string}`, method: 'PUT', body: Draft): Promise<Saved>;
export function request(path: '/api/runs', method: 'POST', body: Draft & { lesson: string }): Promise<{ run_id: string }>;
export function request(path: `/api/runs/${string}`, method?: 'GET'): Promise<RunResult & Partial<Saved>>;
export function request(path: `/api/runs/${string}`, method: 'DELETE'): Promise<{ message: string }>;
export function request(path: `/api/reference/${string}` | '/api/guide/local-practice'): Promise<{ text: string; title: string }>;
export async function request(path: string, method = "GET", body?: unknown, chapter = testChapter): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18000);
  try {
    const headers: Record<string, string> = { "X-Camp-Token": token };
    if (method === 'GET' && (path === '/api/bootstrap' || path.startsWith('/api/runs/'))) headers['X-Camp-View'] = 'compact';
    if (chapter !== null) headers["X-Camp-Test-Chapter"] = chapter;
    if (body !== undefined) headers["Content-Type"] = "application/json";
    const response = await fetch(path, {
      method, headers, body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal, credentials: "same-origin", cache: "no-store",
    });
    const value: unknown = await response.json();
    if (!record(value)) throw new Error("营地响应格式有误。");
    if (!response.ok || !value.ok) {
      const detail = record(value.error) ? value.error : {};
      throw new ServiceError(typeof detail.message === 'string' ? detail.message : '操作没有完成，请重试。', response.status, detail.save);
    }
    const data = value.data;
    if (record(data) && record(data.save) && typeof data.expected_output === 'string') {
      // 预览随本次现场快照刷新，导出的存档只包含持久化字段。
      data.save.expectedOutput = data.expected_output;
    }
    if (record(data) && record(data.save) && typeof data.save.generation === 'string' && record(data.learning_feedback)) {
      const generation = data.save.generation;
      const known = feedback.get(generation) || {};
      for (const [target, revealed] of Object.entries(data.learning_feedback)) {
        if (!record(revealed)) continue;
        const notes = known[target] ??= {};
        for (const [step, message] of Object.entries(revealed)) if (typeof message === 'string') notes[step] = message;
      }
      feedback.set(generation, known);
      if (feedback.size > 5) feedback.delete(feedback.keys().next().value!);
    }
    return data;
  } catch (error) {
    if (error instanceof TypeError || (error instanceof Error && error.name === "AbortError")) {
      throw new Error("暂时连接不到营地服务。确认启动窗口仍在运行，再重试；当前文字会保留。");
    }
    throw error;
  } finally { clearTimeout(timer); }
}
