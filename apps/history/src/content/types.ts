import type { HistoryScene, TimelineEvent } from "../scenes/types";

export type HistoryStep = {
  title: string;
  body: string;
  bullets?: string[];
  tip?: string;
  scene: HistoryScene;
};

export type HistoryLesson = {
  id: string;
  /** 0 表示单元总结 */
  no: number;
  title: string;
  subtitle: string;
  steps: HistoryStep[];
};

export type HistoryUnit = {
  id: string;
  no: number;
  title: string;
  subtitle: string;
  shortTitle: string;
  timeline: TimelineEvent[];
  /** 错题本 / 练习起始页显示的本单元总览场景 */
  defaultScene: HistoryScene;
  lessons: HistoryLesson[];
};
