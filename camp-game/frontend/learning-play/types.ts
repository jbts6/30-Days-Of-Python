/** 学习工作台与 Python 服务之间的明确数据契约。 */
export type QuestionStep = 'prediction' | 'transfer' | 'review';
export type LabKind = 'valve' | 'route' | 'handoff' | 'alias' | 'detective' | 'files' | 'trace';
export type Step = QuestionStep | 'help' | 'lab';
export interface Question {
  prompt: string;
  code: string;
  options: string[];
  reasons: string[];
}
export interface Pilot {
  title: string;
  kind: LabKind;
  intro: string;
  variants?: string[];
  prediction: Question;
  transfer: Question;
  review: Question;
}
export interface AnswerInput { choice: number; reason: number }
export interface Answer extends AnswerInput { correct: boolean; assisted: boolean; at: number }
export interface AnswerEvidence { first: Answer; last: Answer; attempts: number }
export interface RunEvidence { code_hash: string; revision: number; at: number; assisted: boolean }
export interface ValveInput { water: number; operator: '<' | '<=' }
export interface RouteInput { start: number; stop: number; cursor: number }
export interface HandoffInput { count: number; mode: 'print' | 'return' }
export interface AliasInput { operation: 'reset' | 'inner' | 'outer' | 'alias' }
export interface DetectiveInput { source: 'list' | 'dict'; probe: 'inspect' | 'read'; lookup: string }
export interface FilesInput { mode: 'a' | 'w' | 'x' | 'delete'; exists: boolean }
export interface LabInputs {
  valve: ValveInput;
  route: RouteInput;
  handoff: HandoffInput;
  alias: AliasInput;
  detective: DetectiveInput;
  files: FilesInput;
  trace: { variant: number };
}
export interface LabData {
  valve: { water: number; open: boolean; correct: boolean };
  route: { route: number[]; visited: number[]; missing: number[]; finished: boolean };
  handoff: { screen: string; received: number | null; total: number | null; error: string | null };
  alias: { original: number[][]; alias: number[][]; copied: number[][]; same_outer: boolean; same_inner: boolean };
  detective: { source: string[] | Record<string, number>; evidence: string; result: string | number | null; error: string | null };
  files: { before: string | null; exists: boolean; content: string; error: string | null };
  trace: { label: string; items: string[] };
}
export type LabResult = {
  [K in LabKind]: { kind: K; input: LabInputs[K]; data: LabData[K]; code: string; message: string }
}[LabKind];
export type LabInput = LabInputs[LabKind];
export interface LessonEvidence {
  revision: number;
  help: boolean;
  review_help: boolean;
  lab: LabResult | null;
  run: RunEvidence | null;
  prediction: AnswerEvidence | null;
  transfer: AnswerEvidence | null;
  review: AnswerEvidence | null;
}
export interface SaveSnapshot {
  generation: string;
  learning?: Record<string, LessonEvidence | undefined>;
  ready: Record<string, { revision: number; code_hash: string } | undefined>;
  drafts: Record<string, { code: string; revision: number }>;
  hints: Record<string, number>;
}
export interface Lesson { learning_play?: Pilot }
export type LearningCommand = ({ step: QuestionStep; value: AnswerInput }
  | { step: 'lab'; value: LabInput }
  | { step: 'help'; value: null });
export type LearningAction = { type: 'learning_play'; target: string } & LearningCommand;
export type ActionHandler = (action: LearningAction) => Promise<boolean | undefined>;
export interface LocalSession {
  lab: LabInputs;
  prediction: Partial<AnswerInput>;
  transfer: Partial<AnswerInput>;
  review: Partial<AnswerInput>;
  open: Partial<Record<QuestionStep | 'lab', boolean>>;
  error: string;
}
