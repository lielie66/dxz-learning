# 历史时间轴 · @dxz/history

统编版（2024 年修订版）《中国历史》七年级上册的复习工具。当前完成**全册四单元 v0.3**，复用 `@dxz/core` 的外壳、练习会话和错题本。

线上：<https://dxz.flowzen.cn/history/>

## 当前覆盖

- 第 1 单元 史前时期：第 1–3 课 + 单元总结
- 第 2 单元 夏商周时期：第 4–8 课 + 单元总结
- 第 3 单元 秦汉时期：第 9–15 课 + 单元总结
- 第 4 单元 三国两晋南北朝：第 16–20 课 + 单元总结

规模：53 个讲解步骤、97 道单选、3 个 scene（时间轴 / 措施树 / 丝路示意）。

## 命令

```powershell
npm run dev:history       # 开发服务器
npm run build:history     # 构建 → docs/history/index.html
npm run preview:history   # 预览 dist
```

## 目录

```text
apps/history/
├── src/
│   ├── App.tsx           状态、单元/课切换、练习/错题本组合
│   ├── content/          第 1–4 单元讲解（unit1 / unit2 / unit3 / unit4）
│   ├── manifest.ts       教材、章节、版本
│   ├── quiz/             固定题库 + 洗牌出题
│   ├── scenes/           时间轴 / 措施树 / 丝路路线
│   ├── lib/wrongbook.ts  错题本键 dxz:history:wrongbook:v1
│   └── history.css       历史场景样式
├── SOURCES.md            史实来源与核对记录
└── README.md
```

## 内容规则

- 教材顺序不变：第 1 → 20 课，不按难度重排。
- 史实至少两个来源核对，记录在 `SOURCES.md`。
- 不复制教材大段原文；材料题只用短引文或大意改写。
- 学校复习清单、试卷、孩子姓名/学校不进公开仓库。
- 题目答案必须唯一；解析按“正确答案 → 为什么 → 易错点”写。

## 下一步

1. 校方第 16–20 课复习清单到了以后，按清单再加权。
2. 材料分析 / 简答题型；易错字题库扩展。
3. 全册时间线总览（把四个单元串成一条线）。
4. 部署 `docs/history/` 到线上。
