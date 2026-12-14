import type { Pilot, LearningAction, LessonEvidence } from '../learning-play/types.js';

/** Python 服务公开的 JSON 值；未知扩展必须先收窄才能使用。 */
export type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };
export type Inputs = Record<string, JsonValue>;
export interface Scenario { label: string; inputs: Inputs; preview?: string; chart?: number[]; stdin?: string }
export interface Material { id: string; name: string; detail: string; slot: string }
export interface SceneItem { id: string; label: string; slot: number }
export interface DialSpec { min: number; max: number; goal: number; label: string; unit: string }
export interface SpriteArt {
  id: string; url: string; pageSize: [number, number];
  frame: [number, number, number, number]; sourceSize: [number, number]; offset: [number, number];
  anchor?: [number, number];
}
export type ImageArt = string | SpriteArt;
export type SceneObjectSpec = SceneObject & ({ mode: 'dial'; dial: DialSpec } | { mode: 'fit' | 'sequence' | 'sort'; dial?: undefined });
interface SceneObject {
  lesson: string; chapter: string; number: number; name: string; receiver: string;
  sourceArt: ImageArt; targetArt: ImageArt; purpose: string;
  slots: string[]; items: SceneItem[]; instruction: string; success: string;
}
export interface CourseGroup { id: string; title: string; number: number; map: string; description: string }
export interface ProjectSpec { seedFiles: Record<string, string>; commands: string; stdin: string; allowedFiles?: string[] }
export interface Lesson {
  id: string; name: string; label: string; title: string; number: string;
  description: string; clue: string; materials: Material[]; seed: string;
  scaffold: string; validator?: string; goal: string; syntax: { code: string; text: string }[]; hints: string[];
  activate: string; done: string; concept: string; reference: string; reference_title: string;
  prerequisites: string[]; chapter: string; learning_play?: Pilot;
  roles?: Record<string, string>; scenarios?: Scenario[]; reading?: { title: string; text: string }[];
  output_types?: string[]; trace_view?: string; scene_object?: SceneObjectSpec;
  objectives?: string[]; course_group?: CourseGroup; project?: ProjectSpec;
}
export type ScenarioLesson = Lesson & { scenarios: Scenario[]; roles: Record<string, string> };
export type Catalog = Record<string, Lesson>;
export interface Check {
  inputs: Inputs; expected: string; actual: string; passed: boolean;
  water_level?: number; temperature?: number; case_id?: string;
  assertions?: { id: string; expected: JsonValue; actual: JsonValue; passed?: boolean }[];
}
export interface Proof { revision: number; code_hash: string; state_revision: number; output: string; checks: Check[] }
export interface Draft { code: string; revision: number }
export interface ChapterState { revision: number; scenario?: number }
export interface GreenhouseState extends ChapterState { water_level: number; temperature: number; prediction: boolean | null }
export interface WaterwayState extends ChapterState {
  checkpoints: string[]; start_index: number; gate_count: number;
  initial_water: number; target_water: number; flow: number;
}
export interface SupplyState extends ChapterState {
  visitor_name: string; stock: Record<string, number>; requested_item: string;
  quantity: number; manifest: Record<string, number>;
}
export interface SaveSnapshot {
  expectedOutput?: string;
  schema_version: number; content_version: number; generation: string; selected: string;
  inspected: string[]; inventory: string[]; installed: string[]; completed: string[];
  ready: Record<string, Proof | undefined>; hints: Record<string, number>; drafts: Record<string, Draft>;
  chapters: Record<string, ChapterState> & { camp: ChapterState & { sign?: { name: string; welcome: string } }; greenhouse: GreenhouseState; waterway: WaterwayState; supply: SupplyState };
  learning?: Record<string, LessonEvidence | undefined>;
}
export interface Experiment { revision: number; checks: Check[]; rule_message?: string }
export interface Artifact { path: string; mime: string; bytes: number; data: string; case_id?: string }
export interface ProjectResult {
  transcript?: string; artifacts?: Artifact[]; files?: Record<string, string>;
  assertions?: { id: string; expected: JsonValue; actual: JsonValue; passed: boolean }[];
}
export type RunStatus = 'running' | 'succeeded' | 'failed' | 'cancelled' | 'timeout' | 'output_limit' | 'unavailable' | 'incomplete';
export interface RunResult {
  status: RunStatus; stdout?: string;
  message?: string; stale?: boolean; experiment?: Experiment; project?: ProjectResult;
}
export interface Executor { available: boolean; message: string }
export type Action = LearningAction
  | { type: 'select' | 'inspect' | 'activate' | 'hint'; target: string }
  | { type: 'fit'; target: string; item: string }
  | { type: 'scene_reset'; target: string }
  | { type: 'scene_object'; target: string; item: number; slot: number; value?: number }
  | { type: 'scenario'; target: string; scenario: number }
  | { type: 'experiment'; target: string; water_level: number; temperature: number; prediction: boolean | null }
  | ({ type: 'waterway'; target: string } & Omit<WaterwayState, 'revision'>)
  | ({ type: 'supply'; target: string } & Omit<SupplyState, 'revision'>);
export type ActionHandler = (action: Action) => Promise<boolean | undefined>;
export type SelectHandler = (target: string) => void | Promise<void>;
export type ShowStep = (target: string | null, water?: number | null) => void;
export interface ChapterController {
  render(save: SaveSnapshot, catalog: Catalog, id: string, result?: RunResult | null, dirty?: boolean): void;
  flush?(): Promise<unknown>;
  deactivate?(): void;
}
export type ControllerConstructor = new (action: ActionHandler, select: SelectHandler, showStep: ShowStep) => ChapterController;
export interface Chapter {
  id: string; number: string; title: string; ids: string[]; experiment: boolean;
  editorLabel: string; help: string; outputLabel: string;
  controller?: () => Promise<{ default: ControllerConstructor }>;
}
export interface ScenarioScene {
  render(lesson: Lesson, scenario: Scenario, check: Check | undefined, completed: string[], ruleSatisfied: boolean): void;
  deactivate(): void;
}
