import type {
  HistoryScene,
  MeasureTreeScene,
  RouteMapScene,
  TimelineEvent,
  TimelineScene,
} from "./types";

/** 第 3 单元（秦汉）的核心时间线，按教材顺序排列。 */
export const UNIT3_EVENTS: TimelineEvent[] = [
  {
    id: "qin221",
    year: "前 221",
    sort: -221,
    title: "秦统一中国",
    detail: "嬴政灭六国，定都咸阳，自称“始皇帝”，史称秦始皇。",
    lessonId: "l9",
  },
  {
    id: "uprising209",
    year: "前 209",
    sort: -209,
    title: "陈胜、吴广起义",
    detail: "大泽乡起义，中国历史上第一次农民大起义。",
    lessonId: "l10",
  },
  {
    id: "qin207",
    year: "前 207",
    sort: -207,
    title: "秦朝灭亡",
    detail: "刘邦率军进入咸阳，秦朝灭亡。",
    lessonId: "l10",
  },
  {
    id: "han202",
    year: "前 202",
    sort: -202,
    title: "西汉建立",
    detail: "刘邦建立汉朝，定都长安，史称西汉。",
    lessonId: "l11",
  },
  {
    id: "wudi141",
    year: "前 141",
    sort: -141,
    title: "汉武帝即位",
    detail: "刘彻即位，后来从政治、经济、思想、军事上巩固大一统。",
    lessonId: "l12",
  },
  {
    id: "zhangqian138",
    year: "前 138",
    sort: -138,
    title: "张骞第一次出使西域",
    detail: "联络大月氏夹击匈奴；第一次开辟出中原通往西域的道路，史称“凿空”。",
    lessonId: "l14",
  },
  {
    id: "mobei119",
    year: "前 119",
    sort: -119,
    title: "漠北战役",
    detail: "卫青、霍去病大败匈奴；同年张骞第二次出使西域。",
    lessonId: "l12",
  },
  {
    id: "xijin60",
    year: "前 60",
    sort: -60,
    title: "西域都护府设立",
    detail: "西汉在乌垒城设置西域都护府，西域正式归属中央政权。",
    lessonId: "l14",
  },
  {
    id: "xin9",
    year: "9 年",
    sort: 9,
    title: "王莽建立新朝",
    detail: "外戚王莽夺取政权，定国号为“新”，西汉灭亡。",
    lessonId: "l13",
  },
  {
    id: "donghan25",
    year: "25 年",
    sort: 25,
    title: "东汉建立",
    detail: "刘秀建立东汉，定都洛阳，史称汉光武帝。",
    lessonId: "l13",
  },
  {
    id: "huangjin184",
    year: "184 年",
    sort: 184,
    title: "黄巾起义",
    detail: "张角领导，沉重打击东汉统治，使东汉名存实亡。",
    lessonId: "l13",
  },
];

export const TL_UNIT: TimelineScene = { type: "timeline", props: {} };
export const TL_QIN221: TimelineScene = { type: "timeline", props: { highlight: "qin221" } };
export const TL_QIN207: TimelineScene = { type: "timeline", props: { highlight: "qin207" } };
export const TL_UPRISING: TimelineScene = {
  type: "timeline",
  props: { highlight: "uprising209" },
};
export const TL_HAN202: TimelineScene = { type: "timeline", props: { highlight: "han202" } };
export const TL_WUDI141: TimelineScene = { type: "timeline", props: { highlight: "wudi141" } };
export const TL_MOBEI119: TimelineScene = { type: "timeline", props: { highlight: "mobei119" } };
export const TL_ZHANGQIAN138: TimelineScene = {
  type: "timeline",
  props: { highlight: "zhangqian138" },
};
export const TL_XIJIN60: TimelineScene = { type: "timeline", props: { highlight: "xijin60" } };
export const TL_DONGHAN25: TimelineScene = {
  type: "timeline",
  props: { highlight: "donghan25" },
};
export const TL_HUANGJIN184: TimelineScene = {
  type: "timeline",
  props: { highlight: "huangjin184" },
};

export const TREE_QIN_UNIFY: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "秦始皇巩固统一",
    subtitle: "文化 · 经济 · 交通 · 军事与疆域",
    branches: [
      { title: "文化", tone: "blue", items: ["统一文字：以小篆为通用文字"] },
      {
        title: "经济",
        tone: "amber",
        items: ["统一货币：圆形方孔半两钱", "统一度量衡"],
      },
      {
        title: "交通",
        tone: "green",
        items: ["统一车轨和道路宽度", "开凿灵渠，连接湘江和漓江"],
      },
      {
        title: "军事与疆域",
        tone: "red",
        items: [
          "修万里长城：西起临洮，东到辽东",
          "统一岭南，设置桂林、南海、象郡",
        ],
      },
    ],
    footnote: "统一文字、货币、度量衡，加强了全国管理，促进了经济文化交流。",
  },
};

export const TREE_QIN_TYRANNY: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "秦的暴政",
    subtitle: "税重 · 役重 · 法严 · 思想控制",
    branches: [
      { title: "赋税", tone: "red", items: ["向农民征收沉重的赋税"] },
      {
        title: "徭役兵役",
        tone: "amber",
        items: ["大规模征调民力", "大量农民被迫脱离农业生产"],
      },
      {
        title: "刑罚",
        tone: "blue",
        items: ["法律非常严苛", "一人犯法，亲属和邻里受牵连"],
      },
      { title: "思想", tone: "green", items: ["焚书坑儒，禁锢思想言论"] },
    ],
  },
};

export const TREE_HAN_REST: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "汉高祖：休养生息",
    subtitle: "人 · 地 · 税 · 外",
    branches: [
      { title: "人", tone: "blue", items: ["士兵还乡务农", "释放奴婢为平民"] },
      { title: "地", tone: "green", items: ["鼓励农业生产"] },
      { title: "税", tone: "amber", items: ["轻徭薄赋"] },
      { title: "外", tone: "red", items: ["与匈奴和亲"] },
    ],
    footnote: "作用：汉初经济得到恢复，国家局势稳定下来。",
  },
};

export const TREE_WENJING: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "文景之治",
    subtitle: "原因 · 表现 · 启示",
    branches: [
      {
        title: "原因",
        tone: "green",
        items: ["提倡以农为本", "进一步减轻赋税", "积极赈济灾民", "提倡勤俭治国"],
      },
      {
        title: "表现",
        tone: "blue",
        items: ["政治清明", "经济发展", "人口增长", "人民生活安定"],
      },
      {
        title: "启示",
        tone: "amber",
        items: ["国家统一、政局稳定是前提", "政策调整推动社会发展"],
      },
    ],
  },
};

export const TREE_WUDI_POLITICS: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "汉武帝：政治",
    subtitle: "削弱地方势力，加强中央集权",
    branches: [
      {
        title: "推恩令",
        tone: "blue",
        items: ["采纳主父偃的建议", "诸侯王把封地分给子弟", "侯国越分越小"],
      },
      {
        title: "刺史制度",
        tone: "green",
        items: ["派刺史监察地方", "加强中央对地方的控制"],
      },
    ],
    footnote: "背景：诸侯王势力强大，地方豪强兼并土地，威胁中央。",
  },
};

export const TREE_WUDI_ECONOMY: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "汉武帝：经济",
    subtitle: "把铸币、盐铁和物价管起来",
    branches: [
      { title: "货币", tone: "amber", items: ["统一铸造五铢钱"] },
      { title: "专卖", tone: "red", items: ["盐铁官营、专卖"] },
      { title: "物价", tone: "blue", items: ["平抑物价"] },
      { title: "税收", tone: "green", items: ["向商人征收车船税"] },
    ],
    footnote: "作用：中央加强对经济的掌控，财政状况改善，为其他政策奠定经济基础。",
  },
};

export const TREE_WUDI_IDEOLOGY: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "汉武帝：思想与军事",
    subtitle: "尊崇儒术 · 北击匈奴",
    branches: [
      {
        title: "思想",
        tone: "blue",
        items: ["尊崇儒术（董仲舒）", "在长安兴办太学", "儒学成为正统思想"],
      },
      {
        title: "军事",
        tone: "red",
        items: ["北击匈奴", "卫青、霍去病", "前 119 年漠北战役"],
      },
    ],
    footnote: "共同影响：巩固大一统局面，使西汉进入鼎盛时期。",
  },
};

export const TREE_GUANGWU: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "光武中兴",
    subtitle: "人 · 税 · 法 · 官",
    branches: [
      { title: "人", tone: "blue", items: ["释放奴婢", "允许北方少数民族内迁"] },
      { title: "税", tone: "amber", items: ["轻徭薄赋"] },
      { title: "法", tone: "green", items: ["减轻刑罚"] },
      { title: "官", tone: "red", items: ["合并郡县，整顿吏治"] },
    ],
  },
};

export const TREE_DONGHAN_DECLINE: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "东汉中后期政局动荡",
    subtitle: "中央 · 地方",
    branches: [
      { title: "中央", tone: "red", items: ["外戚宦官交替专权"] },
      { title: "地方", tone: "amber", items: ["豪强大族势力膨胀"] },
    ],
    footnote: "影响：政治动荡，社会矛盾加深。",
  },
};

export const TREE_TECH: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "秦汉科技",
    subtitle: "造纸 · 医学",
    branches: [
      {
        title: "造纸",
        tone: "amber",
        items: ["西汉发明造纸术", "东汉蔡伦改进造纸术", "蔡侯纸：原料易找、价格便宜"],
      },
      {
        title: "医学",
        tone: "green",
        items: ["张仲景《伤寒杂病论》", "华佗：麻沸散、五禽戏"],
      },
    ],
    footnote: "造纸术的传播，便利了典籍流传，推动了世界科学文化交流。",
  },
};

export const TREE_CULTURE: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "秦汉文化",
    subtitle: "农学 · 数学 · 史学",
    branches: [
      { title: "农学", tone: "green", items: ["《氾胜之书》"] },
      { title: "数学", tone: "blue", items: ["《九章算术》"] },
      {
        title: "史学",
        tone: "amber",
        items: [
          "司马迁《史记》：第一部纪传体通史",
          "班固《汉书》：第一部纪传体断代史",
        ],
      },
    ],
  },
};

export const TREE_RELIGION: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "宗教与繁荣原因",
    subtitle: "道教 · 佛教 · 秦汉文化繁荣的原因",
    branches: [
      {
        title: "道教",
        tone: "amber",
        items: ["本土宗教", "张角：太平道", "张陵：五斗米道", "青城山：张陵修道传教地"],
      },
      {
        title: "佛教",
        tone: "blue",
        items: ["产生于古印度", "两汉之际传入中国", "洛阳白马寺"],
      },
      {
        title: "繁荣原因",
        tone: "green",
        items: ["国家统一、社会安定", "经济发展", "民族交融加强", "丝绸之路开通"],
      },
    ],
  },
};

export const ROUTE_SILK: RouteMapScene = {
  type: "routeMap",
  props: { mode: "both" },
};

export const DEFAULT_SCENE_BY_LESSON: Record<string, HistoryScene> = {
  l9: TL_QIN221,
  l10: TL_UPRISING,
  l11: TL_HAN202,
  l12: TREE_WUDI_POLITICS,
  l13: TREE_GUANGWU,
  l14: TL_ZHANGQIAN138,
  l15: TREE_TECH,
  review: TL_UNIT,
};
