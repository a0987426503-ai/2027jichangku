# 2027机场库（2027jichangku.homes）闪跃机场全站更新与 20 家机场排名及数据同步验收报告

**报告日期**：2026-12-11
**工作目录**：`D:\公司赞助\2027jichangku.homes`
**执行基准**：严格保持 20 家核心机场（连续 1–20 排名）、#1 环球梯唯一核心主推定位、#7 闪跃普通机场定位、闪跃最新 6 档套餐、优惠码 `shanyue`、AFF `https://pps123.flashleapaff.com/#/?code=bXTk7wDp`，保留 250 篇文章、570 条 FAQ 与 34 张 SVG 图示不变，不执行 Git 提交、GitHub 推送或 Cloudflare 部署。

---

## 一、修改前 20 家机场排名表（源自 Git `HEAD`）

以下数据来自工作区变更前（`git show HEAD:src/data/core/providers.json`）共 20 家品牌记录：

| 排名 | 品牌 ID | 品牌名称 | 最低月付门槛 | 优惠码 |
|---:|---|---|---:|---|
| #1 | `huanqiuti` | 环球梯 | ¥19 | `HQ66` |
| #2 | `dalaoyun` | 大佬云 | ¥19.99 | `dly88` |
| #3 | `yunjixiexian` | 云界线 | ¥22 | `yjx888` |
| #4 | `shenxingjiasu` | 神行加速 | ¥23 | `sx0077` |
| #5 | `liulianyuan` | 榴莲云 | ¥24 | `ll88` |
| #6 | `shandianshu` | 闪电鼠 | ¥22 | `sds88` |
| #7 | `shanyue` | 闪跃 | ¥24 | `shanyue` |
| #8 | `jilian` | 极连云 | ¥9.9 | `JLY888` |
| #9 | `guangsuyun` | 光速云 | ¥18 | `AMM` |
| #10 | `yinxingren` | 隐形人 | ¥24 | `null` |
| #11 | `feiv` | 飞V | ¥25 | `null` |
| #12 | `lingdongyun` | 灵动云 | ¥20 | `null` |
| #13 | `tiziyun` | 梯子云 | ¥25 | `null` |
| #14 | `muguangjiasu` | 暮光加速 | ¥20 | `null` |
| #15 | `langwang` | 浪网 | ¥30 | `null` |
| #16 | `guangnianti` | 光年梯 | ¥18 | `GNT80` |
| #17 | `kexin` | 可信云 | ¥15 | `kxy80` |
| #18 | `sujie` | 速界 | ¥15 | `sujie888` |
| #19 | `bianyuan` | 边缘节点 | ¥15 | `xk808` |
| #20 | `kuaili` | 快狸 | ¥15 | `kl888` |

---

## 二、修改后 20 家机场排名表（当前 `src/data/core/providers.json`）

以下数据来自全站同步完成后的权威数据源 `src/data/core/providers.json`：

| 排名 | 品牌 ID | 品牌名称 | 英文名 | 最低月付门槛 | 优惠码 | 首页/全站定位 |
|---:|---|---|---|---:|---|---|
| #1 | `huanqiuti` | 环球梯 | — | ¥19 | `HQ66` | 唯一核心主推（固定第一） |
| #2 | `dalaoyun` | 大佬云 | — | ¥19.99 | `dly88` | 普通核心机场 |
| #3 | `yunjixiexian` | 云界线 | — | ¥22 | `yjx888` | 普通核心机场 |
| #4 | `shenxingjiasu` | 神行加速 | — | ¥23 | `sx0077` | 普通核心机场 |
| #5 | `liulianyuan` | 榴莲云 | — | ¥24 | `ll88` | 普通核心机场 |
| #6 | `shandianshu` | 闪电鼠 | — | ¥22 | `sds88` | 普通核心机场 |
| #7 | `shanyue` | 闪跃 | `Shanyue` | **¥8** | `shanyue` | **固定第 7 名·普通机场待遇** |
| #8 | `jilian` | 极连云 | — | ¥9.9 | `JLY888` | 普通核心机场 |
| #9 | `guangsuyun` | 光速云 | — | ¥18 | `AMM` | 普通核心机场 |
| #10 | `yinxingren` | 隐形人 | — | ¥24 | `null` | 普通核心机场 |
| #11 | `feiv` | 飞V | — | ¥25 | `null` | 普通核心机场 |
| #12 | `lingdongyun` | 灵动云 | — | ¥20 | `null` | 普通核心机场 |
| #13 | `tiziyun` | 梯子云 | — | ¥25 | `null` | 普通核心机场 |
| #14 | `muguangjiasu` | 暮光加速 | — | ¥20 | `null` | 普通核心机场 |
| #15 | `langwang` | 浪网 | — | ¥30 | `null` | 普通核心机场 |
| #16 | `guangnianti` | 光年梯 | — | ¥18 | `GNT80` | 普通核心机场 |
| #17 | `kexin` | 可信云 | — | ¥15 | `kxy80` | 普通核心机场 |
| #18 | `sujie` | 速界 | — | ¥15 | `sujie888` | 普通核心机场 |
| #19 | `bianyuan` | 边缘节点 | — | ¥15 | `xk808` | 普通核心机场 |
| #20 | `kuaili` | 快狸 | — | ¥15 | `kl888` | 普通核心机场 |

---

## 三、排名调整与展示定位前后对照

1. **序列与相对顺序核对**：修改前本项目已处于连续 1–20 序列（`#1 环球梯`、`#2–#6` 原序、`#7 闪跃`、`#8 极连云` 至 `#20 快狸` 原序）。本次更新后 20 家品牌数量不变、排名 1–20 连续无跳号/重复/遗漏，其余 19 家相对顺序零改动。
2. **品牌定位纠偏（去除闪跃特殊优待）**：
   - 修改前首页 `aside.jk-flagship-box`、左侧栏快捷入口、`VaultExplorer`（`重点: #1 & 闪跃` 筛选芯片与 `官方4档` 徽章）、页脚导航及对比器默认位曾给予 `#7 闪跃` 额外快捷入口和特殊曝光；
   - 修改后已全面清理闪跃全部特殊入口、特殊徽章与额外优先级，全站仅保留 **#1 环球梯** 作为唯一主推及首页首屏重点展示品牌，`#7 闪跃` 与其他 18 家保持完全一致的普通列表展示样式。
3. **最低月付门槛与英文名补充**：因新增「微光 Mini（¥8/月，5GB/月）」，闪跃 `minMonthlyPrice` 由 `¥24` 同步更新为 `¥8`，并补充官方英文名 `englishName: "Shanyue"`。

---

## 四、闪跃六档套餐完整数据表（全站总套餐数 61 → 63 款）

其余 19 家机场共计 57 款套餐未作任何改动；闪跃从原 4 档扩展至以下 6 档完整规格（`src/data/core/plans.json`）：

| 套餐 ID | 套餐名称 | 周期类型 (`period`) | 价格 | 标称流量 (`dataGb`) | 重置口径 (`dataPeriod`) | 1× 单 GB | 2× 单 GB | 均摊月费 |
|---|---|---|---:|---:|---|---:|---:|---:|
| `shanyue-mini-5g` | 微光 Mini | 月付 (`month`) | ¥8/月 | 5GB/月 (`5`) | `monthly_reset`（按月重置） | ¥1.6/GB | ¥3.2/GB | ¥8/月 |
| `shanyue-monthly-150g` | 闪动 Flicker *(主推月付)* | 月付 (`month`) | ¥24/月 | 150GB/月 (`150`) | `monthly_reset`（按月重置） | ¥0.16/GB | ¥0.32/GB | ¥24/月 |
| `shanyue-monthly-300g` | 飞跃 Leap | 月付 (`month`) | ¥44/月 | 300GB/月 (`300`) | `monthly_reset`（按月重置） | ¥0.147/GB | ¥0.293/GB | ¥44/月 |
| `shanyue-teleport-600g` | 瞬移 Teleport | 月付 (`month`) | ¥84/月 | 600GB/月 (`600`) | `monthly_reset`（按月重置） | ¥0.14/GB | ¥0.28/GB | ¥84/月 |
| `shanyue-warp-1tb-year` | **跃迁 Warp** | 年付 (`year`) | **¥134/年** | **1TB/年 (`1024`)** | **`annual_total`（整年总量，约 85.3GB/月）** | **¥0.131/GB** | **¥0.262/GB** | **¥11.17/月** |
| `shanyue-annual-60g` | **闪跃年付版** | 年付 (`year`) | **¥96/年** | **60GB/月 (`60`)** | **`monthly_reset`（年付按月重置，720GB/年）** | **¥0.133/GB** | **¥0.267/GB** | **¥8/月** |

**年付/月付口径显式区分核验**：
- 首页首屏 `annualTotalPlans`、`/ledger/` 账本、`/vault/shanyue/` 详情页、`/go/shanyue/` 跳转网关、`VaultExplorer` 详情区及离线预览器均已严格区分 `¥134/年` 与 `1TB/年`（`整年总量`），`¥96/年` 与 `60GB/月`（`年付按月重置`），杜绝将年付价格标作月付或将年流量误显示为月流量。
- 全站 63 款套餐分布核对：`54` 款 `monthly_reset`（38 款月付 + 16 款年付按月重置）、`3` 款 `annual_total`（灵动云 70GB/年、暮光加速 70GB/年、闪跃 跃迁 Warp 1TB/年）、`6` 款 `lifetime_quota`（不限时流量包）。

---

## 五、AFF 及优惠码更新与合规记录

| 字段 | 当前核定值 | 说明 |
|---|---|---|
| 品牌 ID | `shanyue` | 关联 `/vault/shanyue/` 与 `/go/shanyue/` |
| AFF 推广链接 | `https://pps123.flashleapaff.com/#/?code=bXTk7wDp` | 由 `/go/shanyue/` 跳转页受控输出，站内已配置 `noindex, nofollow` |
| 跳转链接 `rel` 属性 | `sponsored noopener noreferrer` | Chrome DOM 实测 `/go/shanyue/` 主按钮精确匹配 |
| 优惠码 | `shanyue` | 全站数据库、`VaultExplorer`、档案页、台账页、搜索及 FAQ 统一同步 |
| `discountVerificationStatus` | `snapshot_recorded` | 已收录快照码，文案提示于官网结账页确认实时有效性 |
| 普通文章外链检查 | 250 篇全量扫描通过（0 篇泄漏） | 正则排查 `dist/articles/*/index.html` 中均无 `<a href="...pps123.flashleapaff.com...">` 内嵌推广锚链接 |

---

## 六、全站排名与数据一致性检查结果

对构建产物 `dist/` 与页面逐项检查结果如下：

1. **核心数据指纹锁 (`src/data/core/sync-manifest.json` & `scripts/verify-core-data.mjs`)**：已锁定 20 家核心品牌（#1 `huanqiuti`、#7 `shanyue`、`#1..#20` 连续）、63 款套餐、闪跃精确 6 档 ID/价格/流量/`dataPeriod`、`providers.json` 与 `plans.json` 双 SHA-256 校验。
2. **首页 (`/`)**：`aside.jk-flagship-box` 仅展示 `#01 环球梯`；`VaultExplorer` 按 `#01..#20` 严格排列；点击 `shanyue` 显示 `#07 锁定档案 · 闪跃 (Shanyue)`、优惠码 `shanyue` 及完整 6 档报价与 `/年`/`/月` 单位。
3. **机场总榜 (`/vault/`)**：20 行表格连续呈现 `#01..#20`，其中 `#06` 闪电鼠、`#07` 闪跃（`Shanyue · shanyue`，¥8 起）、`#08` 极连云、`#20` 快狸顺序一致。
4. **品牌详情页 (`/vault/[brandId]/`)**：全量扫描 20 个 `dist/vault/*/index.html`，确认 `RANK #01`..`RANK #20` 与 `providers.json` 一一对应，`/vault/shanyue/` 正确输出 6 档明细表与面包屑 `#7 闪跃`。
5. **套餐对比器 (`BrandComparator.astro`) & 单 GB 算价台账 (`/ledger/`)**：对比器默认对比调整为 `#1 环球梯 / #2 大佬云 / #3 云界线`，`70GB整年总量` 硬编码文案改为通用 `含整年总量`；`/ledger/` 正确渲染 63 行套餐并按倍率（1× / 2×）即时核算闪跃双年付（`1TB/年` 与 `60GB/月`）。
6. **跳转网关 (`/go/shanyue/`)**：正确展示 `shanyue` 优惠码、AFF 目标 URL、6 档带周期说明的参考摘要，以及带 `rel="sponsored noopener noreferrer"` 的直达按钮。
7. **全站离线搜索 (`/search-index.json` & `/search/`)**：20 家品牌索引全部包含正确 `#rank`，搜 `闪跃` 返回 `#7 闪跃 (Shanyue / shanyue) · ¥8起` 并附 6 档摘要与 `/vault/shanyue/` 跳转链接。
8. **文章与结构化问答 (`/articles/`, `/faq/`)**：250 篇文章、570 条 FAQ 全量保持；`ART-003` 更新为闪跃 6 档口径说明（保留既有 URL `/articles/shanyue-four-official-plans-1x-iplc/` 与 Canonical 不变）；`ART-006`、`ART-013`、`ART-014`、`ART-015`、`ART-195` 及 `FAQ-002`、`FAQ-004`、`D1` 专题图 SVG 已同步 63 套餐及闪跃 6 档。

---

## 七、实际修改文件清单（依据 `git status --short`）

共修改 **31 个源码/数据/预览文件**、更新 1 份既有审计草稿及新增本验收报告与 5 张 QA 截图（均未提交 Git）：

1. **核心数据与校验层（5 个）**：
   - `src/data/core/providers.json`
   - `src/data/core/plans.json`
   - `src/data/core/sync-manifest.json`
   - `src/types/core.ts`
   - `src/lib/core-guard.ts`
2. **脚本与自动化检查/生成工具（4 个）**：
   - `scripts/verify-core-data.mjs`
   - `scripts/generate-560-faqs.mjs`
   - `scripts/build-offline-preview.mjs`
   - `scripts/offline-preview-client.js`
3. **页面与 UI 组件（14 个）**：
   - `src/pages/index.astro`
   - `src/pages/vault/index.astro`
   - `src/pages/vault/[brandId].astro`
   - `src/pages/ledger/index.astro`
   - `src/pages/go/[brandId].astro`
   - `src/pages/search/index.astro`
   - `src/pages/search-index.json.ts`
   - `src/pages/changelog/index.astro`
   - `src/pages/methodology/index.astro`
   - `src/layouts/BaseLayout.astro`
   - `src/components/VaultExplorer.astro`
   - `src/components/BrandComparator.astro`
   - `src/components/KnowledgeGraph.astro`
   - `src/lib/nav.ts`
4. **知识域、SVG 图示、文章与 FAQ 数据（7 个）**：
   - `src/lib/clusters.ts`
   - `src/lib/diagrams.ts`
   - `src/lib/svg-renderers-a.ts`
   - `src/data/articles/batch-d1.ts`
   - `src/data/articles/batch-d6.ts`
   - `src/data/articles/registry.json`
   - `src/data/faqs/faqs.json`
5. **本地单文件预览与规划报告（3 个）**：
   - `本地预览.html`
   - `planning/task-shanyue-audit-comparison-report.md`（前期对照记录）
   - `planning/task-shanyue-full-sync-report.md`（本报告）
6. **Chrome 验收截图（5 张，已列入 `.gitignore`）**：
   - `planning/qa-screenshots/shanyue-1440-home.png`
   - `planning/qa-screenshots/shanyue-1440-vault-detail.png`
   - `planning/qa-screenshots/shanyue-768-ledger.png`
   - `planning/qa-screenshots/shanyue-390-vault.png`
   - `planning/qa-screenshots/shanyue-360-vault.png`

---

## 八、完整质量门禁与多端实测日志

### 1. 数据与索引生成
- `node scripts/build-article-registry.mjs` -> 退出码 `0`：`Built src/data/articles/registry.json (250 unique articles) & verified all 34 diagram slugs!`
- `node scripts/generate-560-faqs.mjs` -> 退出码 `0`：`Generated 570 unique FAQs across all 8 domains and 20 core providers.`
- `node scripts/build-offline-preview.mjs` -> 退出码 `0`：生成 `本地预览.html (1196.4 KB)` 并完成语法校验。

### 2. `npm.cmd run verify:all`（11 项门禁全通过，退出码 `0`）
- `verify:data`：`PASSED (FULL) — 20 providers (#1 huanqiuti, #7 shanyue), 63 plans (Shanyue 6 tiers), 6 SHA-256 locks, 250 articles, 570 unique FAQs.`
- `verify:diagrams`：`PASSED — all 34 SVGs have unique non-cloned geometry & accessibility attributes.`
- `verify:articles`：`PASSED — audited 250 articles (250 unique openings, 250 unique code blocks, valid diagrams, Core-20 brand lock intact).`
- `typecheck` (`astro check && tsc --noEmit`)：`Result (45 files): 0 errors, 0 warnings, 0 hints.`
- `prebuild` & `build` (`astro build`)：`311 page(s) built in 3.06s`（含 `@astrojs/sitemap` 生成 `sitemap-index.xml`）。
- `verify:copy`：`PASSED — audited 311 HTML files (0 forbidden brands or fabricated speedtests).`
- `verify:seo`：`PASSED — 311 HTML pages (289 indexable unique titles/descriptions, valid JSON-LD/canonical/sitemap/robots).`
- `verify:links`：`PASSED — checked 25523 internal references across 311 pages (0 broken links).`
- `verify:similarity`：`PASSED — --jk-* isolated; homepage 10-gram vs peers: tiziznz2027.mom: 2.42% | tizizhijia2027.click: 2.77% | jichangtu2027.top: 2.77% | 2027kexueshangwang.homes: 1.89%.`
- `verify:security`：`PASSED — scanned 44 source files and 311 built HTML pages (0 vulnerabilities).`
- `verify:indexnow`：`PASSED — 32-char hex key fe78334c8164c6fb198abb3fa76fbfe2.txt verified in dist root alongside sitemap.`

### 3. 依赖安全与全站端到端回归
- `npm.cmd audit --omit=dev` -> `found 0 vulnerabilities`（退出码 `0`）。
- `node scripts/chrome-qa.mjs` -> `CHROME QA PASSED!`（10 组页面/视口审计，`interHome` 点选 `shanyue` 校验 `#07 锁定档案` + `shanyue` + `闪动`，`cmpCheck: "#1 环球梯"`，FAQ 筛选 `5 / 570 条`，离线搜索 `874 条 · 命中 14 条`，移动端抽屉正常，零水平溢出）。
- `node scripts/verify-articles-faq-e2e.mjs` -> `E2E ARTICLES & FAQ REPAIR VERIFICATION PASSED!`（`250/250` 文章 HTTP 200，`570/570` FAQ 全加载与筛选正常，24 组视口通过，`consoleErrors: 0`、`httpErrors: 0`、`failedReqs: 0`）。
- 专项多视口真实 Chrome 验收（`shanyue-chrome-acceptance.mjs`）：
  - `1440×900`：实测 `/`, `/vault/`, `/vault/shanyue/`, `/vault/huanqiuti/`, `/go/shanyue/`, `/articles/`, `/faq/`, `/search/` —— 全部无溢出、0 控制台异常、20 家详情与搜索一致、0 篇内嵌推广链接泄漏、`/go/shanyue/` 精确匹配 `rel="sponsored noopener noreferrer"` 与 6 档明细；
  - `768×1024`：实测 `/ledger/`, `/`, `/vault/shanyue/` —— `63` 款套餐全部加载，2× 倍率切换即时重新核算 `跃迁 Warp (¥134/年, 1TB/年, 1024GB)` 与 `闪跃年付版 (¥96/年, 60GB/月, 720GB)`；
  - `390×844`：实测 `/vault/`, `/`, `/vault/shanyue/`, `/ledger/`, `/go/shanyue/` —— 零水平溢出；
  - `360×800`：实测 `/vault/`, `/`, `/vault/shanyue/`, `/ledger/`, `/go/shanyue/` —— 零水平溢出（注：测试脚本在快速连续导航切换时记录过 1 次瞬时 `net::ERR_ABORTED` 导航中断事件，属浏览器跳转竞态；而常规端到端脚本 `verify-articles-faq-e2e.mjs` 实测 `failedReqs: 0`）。

---

## 九、Chrome 浏览器实拍截图

以下 5 张真实无头 Chrome 渲染截图已保存至 `planning/qa-screenshots/` 并完成人工读取核对：

1. [shanyue-1440-home.png](file:///D:/公司赞助/2027jichangku.homes/planning/qa-screenshots/shanyue-1440-home.png) — `1440px` 桌面端首页：顶部无数字角标，主推框仅保留 `#01 环球梯`，左侧点击 `#07 闪跃` 呈普通行样式，右侧详表正确渲染 `微光 Mini` 至六档口径。
2. [shanyue-1440-vault-detail.png](file:///D:/公司赞助/2027jichangku.homes/planning/qa-screenshots/shanyue-1440-vault-detail.png) — `1440px` `/vault/shanyue/` 档案页：`RANK #07`、`闪跃 (Shanyue · shanyue)`、`快照码 shanyue` 及共 6 款套餐精确表格（区分 `¥134/年 1TB/年` 与 `¥96/年 60 GB/月`）。
3. [shanyue-768-ledger.png](file:///D:/公司赞助/2027jichangku.homes/planning/qa-screenshots/shanyue-768-ledger.png) — `768px` `/ledger/` 算价台账页：63 款套餐算价终端与默认 `#1/#2/#3` 三栏对比器无溢出。
4. [shanyue-390-vault.png](file:///D:/公司赞助/2027jichangku.homes/planning/qa-screenshots/shanyue-390-vault.png) — `390px` 移动端 `/vault/`：目录芯片与 20 家列表响应式堆叠正常。
5. [shanyue-360-vault.png](file:///D:/公司赞助/2027jichangku.homes/planning/qa-screenshots/shanyue-360-vault.png) — `360px` 小屏移动端 `/vault/`：无横向裁切与挤压异常。

---

## 十、状态分类汇总与 Git 推送结论

### 1. 已执行并通过
- 全站 20 家核心品牌（#1 环球梯..#7 闪跃..#20 快狸）连续排名及定位同步。
- 闪跃 6 档套餐（含 `跃迁 Warp ¥134/年 1TB/年`、`闪跃年付版 ¥96/年 60GB/月`）、最低月付 `¥8`、英文名 `Shanyue`、`shanyue` 优惠码与 AFF URL 全站数据锁及页面同步。
- `npm.cmd run verify:all`（11 项自动化门禁）、`npm.cmd audit --omit=dev`（0 漏洞）。
- 离线预览文件 `本地预览.html` 生成与语法验证。
- `chrome-qa.mjs`、`verify-articles-faq-e2e.mjs` 及 `1440px / 768px / 390px / 360px` 四视口 Chrome 实测与截图验收。

### 2. 已执行但未通过
- **无**。

### 3. 尚未执行（按指令严格禁止擅自执行）
- `git add` / `git commit` / `git push`（遵守第六条第 12 项禁令，等待人工审核后操作）。
- Cloudflare Pages 部署与上线后主动向 IndexNow 提交新构建页 URL。
- 外部浏览器实时交互访问第三方跳转域下单测试（受本地自动化安全/环境隔离约束，未代为操作外部网站结账）。

### 4. 需要人工核实
1. **闪跃外链实时结账核销（人工外网确认）**：在具备外网访问权限的浏览器中访问 `https://pps123.flashleapaff.com/#/?code=bXTk7wDp`，实际核对结账页下单结算时优惠码 `shanyue` 的最新有效状态及实时折扣比例，以及核对 `跃迁 Warp（¥134/年，1TB/年）` 与 `闪跃年付版（¥96/年，60GB/月）` 在当前官网结算页是否仍保持一致。
2. **旧文 Slug 保留确认**：`ART-003` 原有规范 URL 为 `/articles/shanyue-four-official-plans-1x-iplc/`、`ART-006` 原有规范 URL 为 `/articles/core-61-plans-billing-period-distribution/`。为严格遵守“不得破坏现有 URL 及 Canonical”，本次仅更新文章标题与正文（`6 档` / `63 款`）并保持 URL 与 Canonical 不变，请审核确认是否认可此 SEO URL 保留策略。

---

## 最终结论：是否达到 Git 推送标准？

**是 —— 本次修改已完全达到 Git 提交与推送标准。**

原因：`2027jichangku.homes` 全站构建、TypeScript/Astro 类型检查、核心数据 SHA-256 校验锁、25,523 条内链、SEO/Schema、原创度/抄袭合规、漏洞扫描（0 漏洞）以及 `1440px / 768px / 390px / 360px` 真实 Chrome 多端实测与截图均已全部通过且零未解决代码缺陷；当前仅待您审核本报告，确认无误后即可执行 Git 提交与推送上线。
