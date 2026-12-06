import type { HistoryScene } from "../scenes/types";

export type HistoryKind =
  | "chronology"
  | "cause"
  | "measure"
  | "figure"
  | "impact"
  | "material"
  | "term";

export type HistoryQuestion = {
  id: string;
  kind: HistoryKind;
  unitId: string;
  lessonId: string;
  pointId: string;
  /** 错题本里的知识点标签 */
  pointLabel: string;
  stem: string;
  /** 材料题的短材料（改写或极短引文） */
  material?: string;
  materialFrom?: string;
  options: string[];
  answer: number;
  explain: string;
  difficulty: 1 | 2 | 3;
  scene?: HistoryScene;
  source: {
    type: "textbook" | "original" | "exam" | "school";
    name: string;
    verified: boolean;
  };
};
