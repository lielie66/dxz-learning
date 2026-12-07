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

export const TL_UNIT: TimelineScene = {
  type: "timeline",
  props: { title: "秦汉时间轴" },
};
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

/* ---------- 第 1 单元：史前时期 ---------- */

export const UNIT1_EVENTS: TimelineEvent[] = [
  {
    id: "u1-yuanmou",
    year: "约 170 万年前",
    sort: -1700000,
    title: "元谋人",
    detail: "我国境内目前已知最早的古人类之一，生活在云南元谋。",
    lessonId: "l1",
  },
  {
    id: "u1-beijing",
    year: "约 70 万年前",
    sort: -700000,
    title: "北京人",
    detail: "生活在今北京周口店，使用打制石器，会使用天然火。",
    lessonId: "l1",
  },
  {
    id: "u1-shandingdong",
    year: "约 3 万年前",
    sort: -30000,
    title: "山顶洞人",
    detail: "掌握磨光和钻孔技术，会人工取火，有爱美意识。",
    lessonId: "l1",
  },
  {
    id: "u1-agriculture",
    year: "约 1 万年前",
    sort: -10000,
    title: "原始农业兴起",
    detail: "农作物种植、家畜饲养、制作陶器、磨制石器、定居生活。",
    lessonId: "l2",
  },
  {
    id: "u1-hemudu",
    year: "约 7000 年前",
    sort: -7000,
    title: "河姆渡文化",
    detail: "长江流域，干栏式建筑，种植水稻。",
    lessonId: "l2",
  },
  {
    id: "u1-banpo",
    year: "约 6000 年前",
    sort: -6000,
    title: "半坡文化",
    detail: "黄河流域，半地穴式房屋，种植粟。",
    lessonId: "l2",
  },
  {
    id: "u1-liangzhu",
    year: "约 5000 年前",
    sort: -5000,
    title: "良渚、陶寺",
    detail: "出现私有制、阶级和国家，中华文明呈现多元一体特征。",
    lessonId: "l3",
  },
];

const U1_TIMELINE = "史前时期时间轴";

export const TL_U1_UNIT: TimelineScene = {
  type: "timeline",
  props: { title: U1_TIMELINE, showCenturyHelp: false },
};
export const TL_U1_YUANMOU: TimelineScene = {
  type: "timeline",
  props: { highlight: "u1-yuanmou", title: U1_TIMELINE, showCenturyHelp: false },
};
export const TL_U1_BEIJING: TimelineScene = {
  type: "timeline",
  props: { highlight: "u1-beijing", title: U1_TIMELINE, showCenturyHelp: false },
};
export const TL_U1_SHANDINGDONG: TimelineScene = {
  type: "timeline",
  props: { highlight: "u1-shandingdong", title: U1_TIMELINE, showCenturyHelp: false },
};
export const TL_U1_AGRICULTURE: TimelineScene = {
  type: "timeline",
  props: { highlight: "u1-agriculture", title: U1_TIMELINE, showCenturyHelp: false },
};
export const TL_U1_LIANGZHU: TimelineScene = {
  type: "timeline",
  props: { highlight: "u1-liangzhu", title: U1_TIMELINE, showCenturyHelp: false },
};

export const TREE_PALEOLITHIC: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "北京人 vs 山顶洞人",
    subtitle: "工具 · 用火 · 生活",
    branches: [
      {
        title: "北京人",
        tone: "blue",
        items: ["使用打制石器", "会使用天然火", "群体生活"],
      },
      {
        title: "山顶洞人",
        tone: "amber",
        items: ["掌握磨光和钻孔技术", "会人工取火", "有爱美意识"],
      },
    ],
  },
};

export const TREE_AGRICULTURE: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "原始农业兴起的标志",
    subtitle: "种 · 养 · 陶 · 磨 · 定居",
    branches: [
      { title: "种植", tone: "green", items: ["农作物种植"] },
      { title: "饲养", tone: "amber", items: ["家畜饲养"] },
      { title: "工具", tone: "blue", items: ["磨制石器"] },
      { title: "生活", tone: "red", items: ["制作陶器", "定居生活"] },
    ],
  },
};

export const TREE_HEMUDU_BANPO: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "河姆渡 vs 半坡",
    subtitle: "长江 · 黄河",
    branches: [
      {
        title: "河姆渡（长江）",
        tone: "blue",
        items: ["干栏式建筑", "种植水稻", "天然漆", "象牙雕刻"],
      },
      {
        title: "半坡（黄河）",
        tone: "amber",
        items: ["半地穴式房屋", "种植粟", "陶埙", "制衣"],
      },
      {
        title: "共同点",
        tone: "green",
        items: ["磨制石器", "制作陶器", "定居生活", "原始农业"],
      },
    ],
  },
};

export const TREE_CIVILIZATION: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "进入文明社会",
    subtitle: "私有制 · 阶级 · 国家",
    branches: [
      { title: "标志", tone: "red", items: ["私有制", "阶级", "国家"] },
      {
        title: "代表",
        tone: "blue",
        items: ["良渚古城（长江下游）", "陶寺都城（黄河中游）"],
      },
      { title: "特征", tone: "green", items: ["多元一体"] },
    ],
  },
};

export const TREE_LEGEND: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "传说时代",
    subtitle: "炎黄 · 禅让 · 治水",
    branches: [
      {
        title: "炎黄",
        tone: "amber",
        items: ["炎帝、黄帝部落联盟", "逐渐形成华夏族"],
      },
      {
        title: "禅让",
        tone: "blue",
        items: ["尧 → 舜 → 禹", "推举贤能者做首领"],
      },
      { title: "治水", tone: "green", items: ["大禹治水"] },
    ],
  },
};

/* ---------- 第 2 单元：夏商周时期 ---------- */

export const UNIT2_EVENTS: TimelineEvent[] = [
  {
    id: "u2-xia",
    year: "约前 2070",
    sort: -2070,
    title: "夏朝建立",
    detail: "禹建立夏朝；启开始世袭制，取代禅让制。",
    lessonId: "l4",
  },
  {
    id: "u2-shang",
    year: "约前 1600",
    sort: -1600,
    title: "商朝建立",
    detail: "汤建立商朝，后来盘庚迁殷。",
    lessonId: "l4",
  },
  {
    id: "u2-zhou",
    year: "前 1046",
    sort: -1046,
    title: "西周建立",
    detail: "武王伐纣，牧野之战，定都镐京。",
    lessonId: "l4",
  },
  {
    id: "u2-spring",
    year: "前 770",
    sort: -770,
    title: "东周开始",
    detail: "周平王东迁洛邑，春秋时期开始。",
    lessonId: "l5",
  },
  {
    id: "u2-warring",
    year: "前 475",
    sort: -475,
    title: "战国开始",
    detail: "战国七雄并立，各国变法图强。",
    lessonId: "l6",
  },
  {
    id: "u2-shangyang",
    year: "前 356",
    sort: -356,
    title: "商鞅变法",
    detail: "秦孝公任用商鞅变法，秦国富强。",
    lessonId: "l6",
  },
  {
    id: "u2-dujiangyan",
    year: "前 256",
    sort: -256,
    title: "都江堰修建",
    detail: "李冰主持修建，使成都平原成为“天府之国”。",
    lessonId: "l6",
  },
  {
    id: "u2-qin",
    year: "前 221",
    sort: -221,
    title: "秦统一中国",
    detail: "结束战国割据，建立统一多民族封建国家。",
    lessonId: "l9",
  },
];

const U2_TIMELINE = "夏商周时间轴";

export const TL_U2_UNIT: TimelineScene = {
  type: "timeline",
  props: { title: U2_TIMELINE },
};
export const TL_U2_XIA: TimelineScene = {
  type: "timeline",
  props: { highlight: "u2-xia", title: U2_TIMELINE },
};
export const TL_U2_SHANG: TimelineScene = {
  type: "timeline",
  props: { highlight: "u2-shang", title: U2_TIMELINE },
};
export const TL_U2_ZHOU: TimelineScene = {
  type: "timeline",
  props: { highlight: "u2-zhou", title: U2_TIMELINE },
};
export const TL_U2_SPRING: TimelineScene = {
  type: "timeline",
  props: { highlight: "u2-spring", title: U2_TIMELINE },
};
export const TL_U2_WARRING: TimelineScene = {
  type: "timeline",
  props: { highlight: "u2-warring", title: U2_TIMELINE },
};
export const TL_U2_SHANGYANG: TimelineScene = {
  type: "timeline",
  props: { highlight: "u2-shangyang", title: U2_TIMELINE },
};
export const TL_U2_DUJIANGYAN: TimelineScene = {
  type: "timeline",
  props: { highlight: "u2-dujiangyan", title: U2_TIMELINE },
};

export const TREE_XIA_SHANG_ZHOU: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "夏商西周更替",
    subtitle: "建立 · 都城 · 灭亡",
    branches: [
      {
        title: "夏",
        tone: "amber",
        items: ["约前 2070，禹建立", "启开始世袭制", "桀，夏朝灭亡"],
      },
      {
        title: "商",
        tone: "blue",
        items: ["约前 1600，汤建立", "盘庚迁殷", "纣，商朝灭亡"],
      },
      {
        title: "西周",
        tone: "green",
        items: ["前 1046，武王伐纣", "定都镐京", "前 771，西周灭亡"],
      },
    ],
  },
};

export const TREE_FENGFENG: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "西周分封制",
    subtitle: "目的 · 对象 · 义务 · 作用 · 隐患",
    branches: [
      { title: "目的", tone: "blue", items: ["稳定周初政治形势", "巩固统治"] },
      { title: "对象", tone: "green", items: ["宗亲", "功臣"] },
      {
        title: "义务",
        tone: "amber",
        items: ["向周王进献贡赋", "服从周王调兵"],
      },
      {
        title: "作用",
        tone: "red",
        items: ["巩固对地方的控制", "扩大统治范围", "确立等级结构"],
      },
      {
        title: "隐患",
        tone: "blue",
        items: ["诸侯独立性强", "为诸侯争霸埋下隐患"],
      },
    ],
  },
};

export const TREE_SPRING_EVAL: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "评价诸侯争霸",
    subtitle: "积极 · 消极",
    branches: [
      { title: "积极", tone: "green", items: ["有利于局部统一", "促进民族交融"] },
      { title: "消极", tone: "red", items: ["给人民带来巨大灾难"] },
    ],
  },
};

export const TREE_SHANGYANG: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "商鞅变法",
    subtitle: "前 356 · 秦孝公 · 富国强兵",
    branches: [
      { title: "目的", tone: "blue", items: ["富国强兵"] },
      {
        title: "政治",
        tone: "green",
        items: ["确立县制", "废除贵族世袭特权", "改革户籍", "严明法度"],
      },
      {
        title: "经济",
        tone: "amber",
        items: ["废除井田制，允许土地自由买卖", "鼓励耕织", "统一度量衡"],
      },
      { title: "军事", tone: "red", items: ["奖励军功，按功授爵"] },
      {
        title: "影响",
        tone: "blue",
        items: ["秦国综合国力大为增强", "提高军队战斗力", "为秦统一奠定基础"],
      },
    ],
  },
};

export const TREE_DUJIANGYAN: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "都江堰",
    subtitle: "前 256 · 李冰 · 成都平原",
    branches: [
      { title: "时间", tone: "blue", items: ["公元前 256 年"] },
      { title: "人物", tone: "green", items: ["李冰"] },
      {
        title: "作用",
        tone: "amber",
        items: ["防洪", "灌溉", "水运", "使成都平原成为“天府之国”"],
      },
    ],
  },
};

export const TREE_LAOZI_KONGZI: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "老子 vs 孔子",
    subtitle: "道家 · 儒家",
    branches: [
      {
        title: "老子",
        tone: "amber",
        items: ["春秋后期楚国人", "道家学派创始人", "《老子》/《道德经》", "无为而治"],
      },
      {
        title: "孔子",
        tone: "blue",
        items: [
          "春秋后期鲁国人",
          "儒家学派创始人",
          "核心思想“仁”",
          "为政以德",
          "《论语》由弟子整理",
        ],
      },
    ],
  },
};

export const TREE_ZHANGUO_THINKERS: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "诸子百家",
    subtitle: "春秋战国 · 儒 · 墨 · 法 · 兵",
    branches: [
      {
        title: "儒家",
        tone: "blue",
        items: ["孟子：仁政、民贵君轻", "荀子：礼治"],
      },
      {
        title: "墨家",
        tone: "amber",
        items: ["墨子：兼爱、非攻、尚贤、节俭"],
      },
      {
        title: "法家",
        tone: "red",
        items: ["韩非：以法治国、中央集权"],
      },
      {
        title: "兵家",
        tone: "green",
        items: ["孙武（春秋末期）：《孙子兵法》"],
      },
    ],
  },
};

export const TREE_BAIJIA: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "百家争鸣",
    subtitle: "影响",
    branches: [
      {
        title: "影响",
        tone: "blue",
        items: [
          "促进思想文化繁荣",
          "我国古代第一次思想文化发展高峰",
          "为古代思想文化发展奠定基础",
          "对后世影响深远",
        ],
      },
    ],
  },
};

export const TREE_ORACLE_BRONZE: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "甲骨文与青铜器",
    subtitle: "商朝 · 西周",
    branches: [
      {
        title: "甲骨文",
        tone: "blue",
        items: [
          "商朝，刻在龟甲、兽骨上",
          "年代最早、体系较为完整的成熟文字",
          "我国有文字可考的历史从商朝开始",
        ],
      },
      {
        title: "青铜器",
        tone: "amber",
        items: ["商周时期", "司母戊鼎：世界出土最重", "四羊方尊", "三星堆"],
      },
      {
        title: "金文",
        tone: "green",
        items: ["铸刻在青铜器上", "何尊铭文有“宅兹中国”"],
      },
    ],
  },
};

export const TREE_LITERATURE: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "《诗经》与屈原",
    subtitle: "诗歌 · 楚辞",
    branches: [
      {
        title: "《诗经》",
        tone: "green",
        items: ["我国第一部诗歌总集", "西周至春秋的诗歌"],
      },
      {
        title: "屈原",
        tone: "amber",
        items: ["战国时期楚国诗人", "楚辞", "《离骚》"],
      },
    ],
  },
};

/* ---------- 第 4 单元：三国两晋南北朝 ---------- */

export const UNIT4_EVENTS: TimelineEvent[] = [
  {
    id: "u4-guandu",
    year: "200 年",
    sort: 200,
    title: "官渡之战",
    detail: "曹操以少胜多击败袁绍，为统一北方奠定基础。",
    lessonId: "l16",
  },
  {
    id: "u4-chibi",
    year: "208 年",
    sort: 208,
    title: "赤壁之战",
    detail: "孙刘联军用火攻大败曹操，为三国鼎立局面形成奠定基础。",
    lessonId: "l16",
  },
  {
    id: "u4-wei220",
    year: "220 年",
    sort: 220,
    title: "曹丕称帝（魏）",
    detail: "曹丕定都洛阳，国号魏。",
    lessonId: "l16",
  },
  {
    id: "u4-shu221",
    year: "221 年",
    sort: 221,
    title: "刘备称帝（蜀汉）",
    detail: "刘备定都成都，国号汉，史称蜀汉。",
    lessonId: "l16",
  },
  {
    id: "u4-wu229",
    year: "229 年",
    sort: 229,
    title: "孙权称帝（吴）",
    detail: "孙权定都建业，国号吴，三国鼎立局面形成。",
    lessonId: "l16",
  },
  {
    id: "u4-jin266",
    year: "266 年",
    sort: 266,
    title: "西晋建立",
    detail: "司马炎建立西晋，定都洛阳。",
    lessonId: "l17",
  },
  {
    id: "u4-unite280",
    year: "280 年",
    sort: 280,
    title: "西晋统一全国",
    detail: "西晋灭吴，结束三国分裂局面。",
    lessonId: "l17",
  },
  {
    id: "u4-xijin316",
    year: "316 年",
    sort: 316,
    title: "西晋灭亡",
    detail: "内迁匈奴人攻陷西晋都城，西晋灭亡。",
    lessonId: "l17",
  },
  {
    id: "u4-dongjin317",
    year: "317 年",
    sort: 317,
    title: "东晋建立",
    detail: "司马睿在建康重建晋王朝，史称东晋。",
    lessonId: "l18",
  },
  {
    id: "u4-feishui383",
    year: "383 年",
    sort: 383,
    title: "淝水之战",
    detail: "东晋以少胜多大败前秦，前秦很快瓦解。",
    lessonId: "l19",
  },
  {
    id: "u4-nanchao420",
    year: "420 年",
    sort: 420,
    title: "南朝开始",
    detail: "东晋灭亡，南方相继出现宋、齐、梁、陈四个朝代，统称南朝。",
    lessonId: "l18",
  },
  {
    id: "u4-beiwei439",
    year: "439 年",
    sort: 439,
    title: "北魏统一北方",
    detail: "鲜卑拓跋部建立的北魏统一北方，结束十六国分裂割据局面。",
    lessonId: "l19",
  },
  {
    id: "u4-xiaowen494",
    year: "494 年",
    sort: 494,
    title: "孝文帝迁都洛阳",
    detail: "北魏孝文帝迁都洛阳，推行说汉语、穿汉服、改汉姓、通婚等汉化措施。",
    lessonId: "l19",
  },
  {
    id: "u4-beizhou577",
    year: "577 年",
    sort: 577,
    title: "北周统一北方",
    detail: "北周灭北齐，北方重归统一，为隋朝统一全国打下基础。",
    lessonId: "l19",
  },
];

const U4_TIMELINE = "三国两晋南北朝时间轴";

export const TL_U4_UNIT: TimelineScene = {
  type: "timeline",
  props: { title: U4_TIMELINE },
};
export const TL_U4_GUANDU: TimelineScene = {
  type: "timeline",
  props: { highlight: "u4-guandu", title: U4_TIMELINE },
};
export const TL_U4_CHIBI: TimelineScene = {
  type: "timeline",
  props: { highlight: "u4-chibi", title: U4_TIMELINE },
};
export const TL_U4_JIN: TimelineScene = {
  type: "timeline",
  props: { highlight: "u4-jin266", title: U4_TIMELINE },
};
export const TL_U4_XIJIN_END: TimelineScene = {
  type: "timeline",
  props: { highlight: "u4-xijin316", title: U4_TIMELINE },
};
export const TL_U4_DONGJIN: TimelineScene = {
  type: "timeline",
  props: { highlight: "u4-dongjin317", title: U4_TIMELINE },
};
export const TL_U4_FEISHUI: TimelineScene = {
  type: "timeline",
  props: { highlight: "u4-feishui383", title: U4_TIMELINE },
};
export const TL_U4_NANCHAO: TimelineScene = {
  type: "timeline",
  props: { highlight: "u4-nanchao420", title: U4_TIMELINE },
};
export const TL_U4_BEIWEI: TimelineScene = {
  type: "timeline",
  props: { highlight: "u4-beiwei439", title: U4_TIMELINE },
};
export const TL_U4_XIAOWEN: TimelineScene = {
  type: "timeline",
  props: { highlight: "u4-xiaowen494", title: U4_TIMELINE },
};
export const TL_U4_BEIZHOU: TimelineScene = {
  type: "timeline",
  props: { highlight: "u4-beizhou577", title: U4_TIMELINE },
};

export const TREE_GUANDU_CHIBI: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "官渡 vs 赤壁",
    subtitle: "时间 · 双方 · 结果 · 影响",
    branches: [
      {
        title: "官渡之战",
        tone: "blue",
        items: ["200 年", "曹操 vs 袁绍", "曹操以少胜多", "为统一北方奠定基础"],
      },
      {
        title: "赤壁之战",
        tone: "red",
        items: ["208 年", "曹操 vs 孙刘联军", "孙刘联军火攻取胜", "为三国鼎立局面形成奠定基础"],
      },
    ],
  },
};

export const TREE_THREE_KINGDOMS: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "三国鼎立",
    subtitle: "魏 · 蜀 · 吴",
    branches: [
      {
        title: "魏",
        tone: "blue",
        items: ["220 年", "曹丕称帝", "定都洛阳", "重视农业，兴修水利"],
      },
      {
        title: "蜀汉",
        tone: "green",
        items: ["221 年", "刘备称帝", "定都成都", "诸葛亮治理，开发西南"],
      },
      {
        title: "吴",
        tone: "amber",
        items: ["229 年", "孙权称帝", "定都建业", "开发江东，230 年卫温到夷洲"],
      },
    ],
    footnote: "三国鼎立改变了天下分崩的局面，实现了局部统一。",
  },
};

export const TREE_WEST_JIN: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "西晋",
    subtitle: "建立 · 统一 · 内乱 · 灭亡",
    branches: [
      { title: "建立", tone: "blue", items: ["266 年", "司马炎", "定都洛阳"] },
      { title: "统一", tone: "green", items: ["280 年灭吴", "结束三国分裂"] },
      {
        title: "内乱",
        tone: "amber",
        items: ["晋惠帝时八王之乱", "八个宗室亲王争权", "持续十几年", "由盛而衰的转折点"],
      },
      { title: "灭亡", tone: "red", items: ["316 年", "内迁匈奴人攻陷都城"] },
    ],
  },
};

export const TREE_NORTH_MIGRATION: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "北方各族内迁",
    subtitle: "五胡 · 分布 · 影响",
    branches: [
      {
        title: "五胡",
        tone: "blue",
        items: ["匈奴", "鲜卑", "羯", "氐", "羌"],
      },
      {
        title: "分布",
        tone: "green",
        items: ["氐、羌迁入关中", "匈奴、羯迁到汾河流域", "鲜卑迁到辽河流域、河套、河西走廊"],
      },
      {
        title: "影响",
        tone: "amber",
        items: ["西晋向内迁各族收重税、征兵派役", "激起反抗", "316 年西晋灭亡", "北方进入十六国时期"],
      },
    ],
  },
};

export const TREE_JINAN: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "江南地区开发",
    subtitle: "原因 · 表现 · 影响",
    branches: [
      {
        title: "原因",
        tone: "blue",
        items: ["北方人口南迁，带来劳动力和技术", "江南自然条件优越", "社会秩序相对安定"],
      },
      {
        title: "表现",
        tone: "green",
        items: ["开垦荒地、兴修水利", "育秧移栽、麦稻兼作、双季稻", "缫丝、织布、制瓷、冶铸、造船", "建康商业繁荣"],
      },
      {
        title: "影响",
        tone: "amber",
        items: ["为经济重心南移奠定基础"],
      },
    ],
  },
};

export const TREE_XIAOWEN: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "北魏孝文帝改革",
    subtitle: "背景 · 措施 · 影响",
    branches: [
      {
        title: "背景",
        tone: "blue",
        items: ["439 年北魏统一北方", "鲜卑拓跋部保持鲜卑习俗", "治理北方困难重重"],
      },
      {
        title: "措施",
        tone: "green",
        items: ["494 年迁都洛阳", "朝廷上说汉语，禁用鲜卑语", "以汉服代替鲜卑服", "改鲜卑姓为汉姓", "鼓励鲜卑贵族与汉人通婚"],
      },
      {
        title: "影响",
        tone: "amber",
        items: ["改善和巩固鲜卑与汉人的关系", "促进民族交融"],
      },
    ],
  },
};

export const TREE_NORTH_DYNASTIES: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "北朝更替",
    subtitle: "北魏 · 东魏西魏 · 北齐北周",
    branches: [
      { title: "北魏", tone: "blue", items: ["439 年统一北方", "494 年孝文帝迁都洛阳"] },
      { title: "分裂", tone: "amber", items: ["东魏、西魏"] },
      { title: "取代", tone: "green", items: ["东魏 → 北齐", "西魏 → 北周"] },
      { title: "统一", tone: "red", items: ["577 年北周灭北齐", "北方重归统一", "为隋朝统一奠定基础"] },
    ],
  },
};

export const TREE_SCIENCE: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "科技",
    subtitle: "农学 · 数学 · 地理",
    branches: [
      {
        title: "贾思勰",
        tone: "green",
        items: ["北朝", "《齐民要术》", "我国现存最早的一部完整农书"],
      },
      {
        title: "祖冲之",
        tone: "blue",
        items: ["南朝宋齐之间", "圆周率精确到小数点后第七位", "《缀术》", "《大明历》"],
      },
      {
        title: "郦道元",
        tone: "amber",
        items: ["北魏", "《水经注》", "综合性地理学著作"],
      },
    ],
  },
};

export const TREE_ART: MeasureTreeScene = {
  type: "measureTree",
  props: {
    root: "文化",
    subtitle: "书法 · 绘画 · 石窟",
    branches: [
      {
        title: "书法",
        tone: "blue",
        items: ["钟繇、胡昭（曹魏）", "王羲之（东晋）", "《兰亭集序》", "“书圣”"],
      },
      {
        title: "绘画",
        tone: "green",
        items: ["顾恺之（东晋）", "《女史箴图》", "《洛神赋图》"],
      },
      {
        title: "石窟",
        tone: "amber",
        items: ["云冈石窟（山西大同）", "龙门石窟（河南洛阳）"],
      },
      {
        title: "文学",
        tone: "red",
        items: ["曹操父子", "陶渊明田园诗", "北朝民歌豪迈，南朝民歌细腻"],
      },
    ],
  },
};

export const DEFAULT_SCENE_BY_LESSON: Record<string, HistoryScene> = {
  l1: TL_U1_YUANMOU,
  l2: TL_U1_AGRICULTURE,
  l3: TL_U1_LIANGZHU,
  "u1-review": TL_U1_UNIT,
  l4: TREE_XIA_SHANG_ZHOU,
  l5: TL_U2_SPRING,
  l6: TL_U2_WARRING,
  l7: TREE_LAOZI_KONGZI,
  l8: TREE_ORACLE_BRONZE,
  "u2-review": TL_U2_UNIT,
  l16: TL_U4_GUANDU,
  l17: TREE_WEST_JIN,
  l18: TL_U4_DONGJIN,
  l19: TREE_XIAOWEN,
  l20: TREE_SCIENCE,
  "u4-review": TL_U4_UNIT,
  l9: TL_QIN221,
  l10: TL_UPRISING,
  l11: TL_HAN202,
  l12: TREE_WUDI_POLITICS,
  l13: TREE_GUANGWU,
  l14: TL_ZHANGQIAN138,
  l15: TREE_TECH,
  "u3-review": TL_UNIT,
};
