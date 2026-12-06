export type TimelineEvent = {
  id: string;
  year: string;
  /** 用于排序：公元前为负数 */
  sort: number;
  title: string;
  detail?: string;
  lessonId?: string;
};

export type MeasureTone = "blue" | "amber" | "green" | "red";

export type MeasureBranch = {
  title: string;
  items: string[];
  tone?: MeasureTone;
};

export type TimelineScene = {
  type: "timeline";
  props: {
    highlight?: string;
    title?: string;
    /** 史前“距今”时间轴不需要世纪换算 */
    showCenturyHelp?: boolean;
  };
};

export type MeasureTreeScene = {
  type: "measureTree";
  props: {
    root: string;
    subtitle?: string;
    branches: MeasureBranch[];
    footnote?: string;
  };
};

export type RouteMapScene = {
  type: "routeMap";
  props: {
    mode: "land" | "sea" | "both";
    highlight?: string;
  };
};

export type HistoryScene = TimelineScene | MeasureTreeScene | RouteMapScene;
