# HANDOFF · 进度交接

> 更新时间：2026-12-07
> 交接基线：以 `git log --oneline -1` 为准
> 读者：下一个接手的 agent / 另一个 session / 另一台电脑

---

## 0. 一页结论

- **monorepo Phase 1 已完成**：地理迁入 `apps/geo`，根目录是 npm workspaces。
- **Phase 2 已完成（2a + 2b）**：`@dxz/core` 抽出外壳 UI、练习会话（`useQuizSession`）、错题本状态（`useWrongBook`）、洗牌/去重、通用 CSS；`@dxz/content` 建好 schema + 校验。
- 地理仍可构建、可运行；构建产物在 `docs/geo/index.html`。
- 根路径 `docs/index.html` 是**学科落地页**，地理入口 `/geo/`；历史入口 `/history/`（部署后可用）。
- 历史已基于 `@dxz/core` 完成第 1–4 单元（全册）；生物可以照同样方式接入，只需提供 manifest / lessons / quiz / scenes。
- **历史全册四单元已完成 v0.3 并上线**：`apps/history`，1–20 课 + 4 个单元总结，97 道题，时间轴 / 措施树 / 丝路示意 3 个 scene；线上地址 <https://dxz.flowzen.cn/history/>（2026-12-07 部署）。
- 线上 `https://dxz.flowzen.cn/` 现在是“落地页 + `/geo/` + `/history/`”结构；落地页历史卡片已标记“已上线”。

---

## 1. 线上资产

| 渠道 | 地址 | 状态 |
|---|---|---|
| 主站（EdgeOne Pages） | <https://dxz.flowzen.cn/> | 落地页 + `/geo/` + `/history/` |
| GitHub 仓库 | <https://github.com/lielie66/dxz-learning> | `main` |
| GitHub Pages | <https://lielie66.github.io/dxz-learning/> | 推送后自动构建 |
| Gitee 镜像 | <https://gitee.com/acef09/dxz-learning> | 已与 GitHub 同一提交 |
| Gitee 离线包 | <https://gitee.com/acef09/dxz-learning/raw/main/release/geo-lab-offline.zip> | 415,042 B |
| GitHub Release | `v0.1.0` → `geo-lab-offline.zip` | 当前版本 |
| 历史（EdgeOne） | <https://dxz.flowzen.cn/history/> | 已上线（2026-12-07） |

EdgeOne：

- 项目 `xenogeneic-red-rnv9axnn`，ProjectId `makers-dlyjvw6e9jvt`
- 域名 `dxz.flowzen.cn`，CNAME `dxz.flowzen.cn.pages.dnsoe8.com`
- 证书 TrustAsia DV，2026-11-09 → 2027-02-07
- 部署方式：控制台手动上传（未接 Git 自动部署）

账号密码不写进仓库，由用户保管。

---

## 2. 仓库结构

```text
dxz-learning/
├── apps/
│   ├── geo/                  @dxz/geo
│   └── history/              @dxz/history（全册四单元 v0.3）
├── packages/core/            @dxz/core（类型 / 存储 / 错题本）
├── packages/content/         @dxz/content（schema / 校验）
├── site/index.html           落地页源
├── docs/
│   ├── index.html            落地页（生成）
│   ├── geo/index.html        地理（生成）
│   └── history/index.html    历史（生成）
├── scripts/
├── handoff/
├── AGENTS.md / CLAUDE.md
├── SPEC.md / HANDOFF.md
└── package.json             workspaces 根
```

命令：

```powershell
npm ci
npm run dev:geo
npm run dev:history
npm run build          # build:geo + build:history + build:site
npm run preview:geo
npm run preview:history
npm run lint
npm run release:geo
```

---

## 3. 最近完成

1. **monorepo Phase 1**：`apps/geo` + 根 workspaces + `docs/geo/` 输出。
2. `packages/core`：`createWrongBook()`、`readMigratedJSON()`，地理错题本键迁到 `dxz:geo:wrongbook:v1`（自动读旧键 `geo-lab:wrongbook:v1`）。
3. `packages/content`：`SubjectManifest` / `LessonStepBase` / `QuestionBase` + 基础校验。
4. 落地页 `site/index.html`：地理已上线，历史/生物当时为“开发中”，含离线包入口（历史入口已在第 12 条更新）。
5. 构建验证：`npm run build` 通过，地理 1.47 MB；`/geo/` 页面、等高线实验室、错题本迁移均验证。
6. EdgeOne 已部署 `docs/` ZIP：`https://dxz.flowzen.cn/` 为落地页，`/geo/` 为地理。
7. **Phase 2a**：抽出 `AppShell` / `Tabs` / `LessonChips` / `LessonHead` / `StepCard` / `StepNav` / `StartScreen` / `QuizHeader` / `Feedback` / `ChoiceQuestion` / `WrongBookPanel` 到 `@dxz/core`，地理改为组合这些组件；外壳 CSS 移到 `packages/core/src/ui.css`。
8. **Phase 2b**：抽出 `useQuizSession`（练习历史 / 选择 / 下一题 / 错题重练）、`useWrongBook`（错题本状态 + 旧键迁移）、`shuffle` / `createShuffleBag` / `createRecentTracker`；CSS 拆成 `packages/core/src/ui.css` + `apps/geo/src/geo.css`。
9. **历史 app 脚手架**：新增 `apps/history`，复用 `@dxz/core` 的 `AppShell` / `Tabs` / `Lesson*` / `StartScreen` / `ChoiceQuestion` / `WrongBookPanel` / `useQuizSession` / `useWrongBook`；不改 core。
10. **历史全册四单元 v0.3**：统编版 2024 修订版七上第 1–20 课 + 4 个单元总结，53 个讲解步骤、97 道单选；按老师复习清单（1–10 课 + 11–15 课）加权，16–20 课以教材为主。
11. **历史 scene**：`timeline`（竖向时间轴 + 世纪换算）、`measureTree`（措施树 + 遮住自测）、`routeMap`（陆上/海上丝路示意）。
12. **构建与入口**：根 `package.json` 加 `dev:history` / `build:history` / `preview:history`，`npm run build` 同时构建地理+历史；落地页历史卡片已改为“已上线”；核对记录在 `apps/history/SOURCES.md`。
13. **历史 v0.3 部署**：2026-12-07 上传 `docs/` ZIP 到 EdgeOne；`/`、`/geo/`、`/history/` 均 200；历史单文件 373,042 B。

---

## 4. 待办

### P0 · Phase 2（已完成）

- [x] `AppShell` / 顶栏 / 左右布局
- [x] 页签（讲解 / 练习 / 错题本）
- [x] `StepCard` / `ChoiceQuestion` / `WrongBookPanel`
- [x] 外壳 CSS 移到 `packages/core/src/ui.css`
- [x] 通用练习会话状态机 `useQuizSession`
- [x] 通用洗牌袋 / 最近签名去重
- [x] CSS 拆成 core base + 各学科样式
- [~] 地理仍保留自己的 scene 配置与 click 模式（这是学科职责，不是缺口）

### P1 · 历史

- [x] 确认教材版本：统编版（2024 年修订版）七上；印次待补
- [x] 确认范围：期末考全册；老师已发 1–10 课、11–15 课清单，16–20 课待补
- [ ] 考试日期 / 题型分值待学校通知（`manifest.examDate` 暂空）
- [x] `apps/history` 脚手架（复用 `@dxz/core`）
- [x] 第 1 单元（史前时期：1–3 课 + 总结）v0.3
- [x] 第 2 单元（夏商周：4–8 课 + 总结）v0.3
- [x] 第 3 单元（秦汉：9–15 课 + 总结）v0.3
- [x] 第 4 单元（三国两晋南北朝：16–20 课 + 总结）v0.3
- [x] 全册合计：53 步 / 97 题
- [x] 时间轴 / 措施树 / 丝路路线 scene
- [x] 针对薄弱点：时间线专项、措施专项、材料专项、易错字专项入口
- [x] `docs/history/index.html` 构建 + 落地页入口
- [ ] 校方第 16–20 课复习清单（到了以后再加权）
- [ ] 材料分析 / 简答题型（当前只有单选）
- [ ] 全册时间线总览（把四个单元串成一条线）
- [ ] 易错字题库扩展（老师清单已列 30+ 个易错字）
- [ ] 部署 `docs/history/` 到 EdgeOne / GitHub Pages

### P1 · 生物

- [ ] 确认教材版本（人教版/北师大版/苏教版）
- [ ] `apps/biology` 脚手架
- [ ] 细胞 / 显微镜 / 生态系统 scene

### P2 · 共同能力

- [ ] `npm run validate`（复用 `@dxz/content` 的校验）
- [ ] 错题本导出 / 导入 JSON
- [ ] 期末复习模式（章节 / 错题 / 真题模拟）
- [ ] 自动化测试
- [ ] 清理未引用的 `ValleyContour.tsx` / `Terrain3D.tsx`

---

## 5. 已知问题

| 问题 | 影响 | 处理 |
|---|---|---|
| Chrome Safe Browsing 红页 | 另一台电脑打开主站会先看到红页 | 已提交误报申诉；见 §6 |
| `npm run validate` 不存在 | SPEC 提到但未实现 | P2，用 `@dxz/content` 补 |
| 无自动化测试 | 改 quiz/错题本风险高 | P2 |
| `ValleyContour` / `Terrain3D` 已不被课程引用 | 死代码，仍进打包 | 确认后删除 |
| EdgeOne 根目录 `.zip` 404 | 离线包不能当站点静态文件 | 继续放 Release / Gitee raw |
| 16–20 课暂无校方清单 | 第 4 单元按教材编写，考点权重未校准 | 清单到了以后按点补题 |
| 历史题库只有单选 | 材料分析 / 简答还不能练 | 下一轮加材料题 scene + 非选择题 |
| GitHub Pages / Gitee 仍是旧版 | 线上主站已更新，但 `main` 还没合并历史分支 | 确认后把 `feat/history-unit3` 合并到 `main` 并推送 |

---

## 6. Chrome 红页记录

- 现象：另一台电脑 Chrome 打开 `https://dxz.flowzen.cn/` 出现红色“欺骗性网站”。
- 已排查：DNS（Google/Cloudflare/Quad9/OpenDNS）、腾讯网址安全、证书（TrustAsia → DigiCert G2）、HTTP→HTTPS、页面无外链/表单/下载，均正常。
- 已提交 Google 误报申诉（static educational site, new subdomain, false positive）。
- 待办：用能访问 Google 的网络看 Transparency Report（`dxz.flowzen.cn` 和 `flowzen.cn`）。
- 临时使用：红页 →「详细信息」→「访问这个不安全的网站」。

---

## 7. 学科认领表

| 学科 | 负责人 / Session | 状态 | 分支 |
|---|---|---|---|
| 地理 | 当前 session | 维护中 | `main` |
| 历史 | 当前 session | 全册四单元 v0.3 已上线（2026-12-07） | `feat/history-unit3` |
| 生物 | 待认领 | 可开始：内容 + app 脚手架 | `feat/biology-*` |
| 核心 / Phase 2 | 当前 session | 已完成 | `main` |

---

## 8. 下一个 agent 的第一条命令

```powershell
git clone https://github.com/lielie66/dxz-learning.git
cd dxz-learning
npm ci
npm run build
npx vite preview --outDir docs
```

然后：

1. 读 `AGENTS.md` → `SPEC.md` → 本文件 → `handoff/ARCHITECTURE.md`。
2. 确认学科在 §7 已认领；一个学科一个 owner。
3. 地理只改 `apps/geo`，历史只改 `apps/history`；共享代码改动先看 `handoff/DECISIONS.md`。
4. 历史下一步：等校方 16–20 课清单补权重，再做材料题 / 简答与全册时间线；改完更新本文件 §3 / §4 / §7。

---

## 9. 不要做的事

- 不要直接编辑 `docs/index.html` / `docs/geo/index.html` / `docs/history/index.html`（构建会覆盖）。
- 不要把历史/生物代码塞进 `apps/geo`；也不要让 `apps/history` import `apps/geo`。
- 不要复制 `packages/core` 到新学科。
- 不要把 `content-private/`、试卷、孩子信息推到公开仓库。
- 不要强推 `main`、不要改写历史。
- 不要在没有确认教材版本的情况下批量写课。
- 不要在仓库里写密码或 token。
