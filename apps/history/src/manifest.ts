import type { SubjectManifest } from "@dxz/content";

/**
 * 统编版（2024 年修订版）中国历史七年级上册。
 * 目录已按国家中小学智慧教育平台电子教材核对；
 * 版次/印次以学校纸质书版权页为准，确认后补。
 */
export const manifest: SubjectManifest = {
  id: "history",
  name: "历史",
  grade: "七年级",
  term: "上册",
  edition: "统编版（2024 年修订版）",
  region: "使用统编版的地区",
  examDate: "",
  version: "0.2.0",
  chapters: [
    {
      id: "u1",
      title: "第一单元 史前时期：原始社会与中华文明的起源",
      sections: [
        { id: "l1", title: "第 1 课 远古时期的人类活动" },
        { id: "l2", title: "第 2 课 原始农业与史前社会" },
        { id: "l3", title: "第 3 课 中华文明的起源" },
      ],
    },
    {
      id: "u2",
      title: "第二单元 夏商周时期：奴隶制王朝的更替和向封建社会的过渡",
      sections: [
        { id: "l4", title: "第 4 课 夏商西周王朝的更替" },
        { id: "l5", title: "第 5 课 动荡变化中的春秋时期" },
        { id: "l6", title: "第 6 课 战国时期的社会变革" },
        { id: "l7", title: "第 7 课 百家争鸣" },
        { id: "l8", title: "第 8 课 夏商周时期的科技与文化" },
      ],
    },
    {
      id: "u3",
      title: "第三单元 秦汉时期：统一多民族封建国家的建立和巩固",
      sections: [
        { id: "l9", title: "第 9 课 秦统一中国" },
        { id: "l10", title: "第 10 课 秦末农民大起义" },
        { id: "l11", title: "第 11 课 西汉建立和“文景之治”" },
        { id: "l12", title: "第 12 课 大一统王朝的巩固" },
        { id: "l13", title: "第 13 课 东汉的兴衰" },
        { id: "l14", title: "第 14 课 丝绸之路的开通与经营西域" },
        { id: "l15", title: "第 15 课 秦汉时期的科技与文化" },
      ],
    },
    {
      id: "u4",
      title: "第四单元 三国两晋南北朝时期：政权分立与民族交融",
      sections: [
        { id: "l16", title: "第 16 课 三国鼎立" },
        { id: "l17", title: "第 17 课 西晋的短暂统一和北方各族的内迁" },
        { id: "l18", title: "第 18 课 东晋南朝政治和江南地区开发" },
        { id: "l19", title: "第 19 课 北朝政治和北方民族大交融" },
        { id: "l20", title: "第 20 课 三国两晋南北朝时期的科技与文化" },
      ],
    },
    {
      id: "activity",
      title: "活动课与学史方法",
      sections: [
        {
          id: "l21",
          title: "第 21 课 活动课 从考古发现看中华文明的起源",
        },
      ],
    },
  ],
};
