import { createShuffleBag } from "@dxz/core";
import { BANK } from "./bank";
import type { HistoryKind, HistoryQuestion } from "./types";

export type HistoryScope =
  | HistoryKind
  | "all"
  | `unit:${string}`
  | `lesson:${string}`;

export const KIND_LABELS: Record<HistoryKind, string> = {
  chronology: "时间线 / 世纪年代",
  cause: "原因 / 目的",
  measure: "措施 / 制度 / 要点",
  figure: "人物 / 事件",
  impact: "影响 / 意义",
  material: "材料 / 启示",
  term: "易错字",
};

export const KIND_ORDER: HistoryKind[] = [
  "chronology",
  "cause",
  "measure",
  "figure",
  "impact",
  "material",
  "term",
];

const bag = createShuffleBag();
const lastVariant = new Map<HistoryKind, string>();

function isLessonScope(scope: HistoryScope): scope is `lesson:${string}` {
  return scope.startsWith("lesson:");
}

function isUnitScope(scope: HistoryScope): scope is `unit:${string}` {
  return scope.startsWith("unit:");
}

function poolFor(scope: HistoryScope): HistoryQuestion[] {
  if (scope === "all") return BANK;
  if (isUnitScope(scope)) {
    const unitId = scope.slice("unit:".length);
    return BANK.filter((q) => q.unitId === unitId);
  }
  if (isLessonScope(scope)) {
    const lessonId = scope.slice("lesson:".length);
    return BANK.filter((q) => q.lessonId === lessonId);
  }
  return BANK.filter((q) => q.kind === scope);
}

/** 按范围出一题；洗牌袋保证一轮内不重复。 */
export function makeQuestion(scope: HistoryScope, avoidKind?: HistoryKind): HistoryQuestion {
  const pool = poolFor(scope);
  let candidates = pool;
  if (avoidKind && pool.length > 1) {
    const filtered = pool.filter((q) => q.kind !== avoidKind);
    if (filtered.length > 0) candidates = filtered;
  }
  const index = bag.draw(`${scope}|${avoidKind ?? "any"}`, candidates.length);
  return candidates[index];
}

/** 错题重练：同题型换一道不同的题。 */
export function makeVariant(kind: HistoryKind): HistoryQuestion {
  const pool = BANK.filter((q) => q.kind === kind);
  if (pool.length === 0) throw new Error(`没有题型 ${kind} 的题目`);
  const last = lastVariant.get(kind);
  const candidates = pool.length > 1 ? pool.filter((q) => q.id !== last) : pool;
  const question = candidates[Math.floor(Math.random() * candidates.length)];
  lastVariant.set(kind, question.id);
  return question;
}

export function questionsForLesson(lessonId: string): HistoryQuestion[] {
  return BANK.filter((q) => q.lessonId === lessonId);
}

export function questionsForUnit(unitId: string): HistoryQuestion[] {
  return BANK.filter((q) => q.unitId === unitId);
}
