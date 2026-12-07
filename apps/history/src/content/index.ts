import { UNIT1 } from "./unit1";
import { UNIT2 } from "./unit2";
import { UNIT3 } from "./unit3";
import { UNIT4 } from "./unit4";

export type { HistoryLesson, HistoryStep, HistoryUnit } from "./types";

export const UNITS = [UNIT1, UNIT2, UNIT3, UNIT4];

export const ALL_LESSONS = UNITS.flatMap((unit) => unit.lessons);
