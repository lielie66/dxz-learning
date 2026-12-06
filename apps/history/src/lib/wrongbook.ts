import type { WrongInput } from "@dxz/core";
import type { HistoryQuestion } from "../quiz/types";

export const HISTORY_WRONG_KEY = "dxz:history:wrongbook:v1";

/** 把历史题转成 core 错题本需要的字段。 */
export function wrongInput(
  question: HistoryQuestion
): WrongInput<HistoryQuestion["kind"]> {
  return {
    kind: question.kind,
    tag: question.pointLabel,
    prompt: question.stem,
    correct: question.options[question.answer],
    explain: question.explain,
  };
}
