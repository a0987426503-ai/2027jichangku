# 闪跃（`shanyue`）机场资料核对、去特殊化展示改造与修改前后数据对照报告

- **项目**：2027机场库（`2027jichangku.homes`）
- **目录**：`D:\公司赞助\2027jichangku.homes`
- **日期**：2026-12-11
- **执行范围**：已完成当前站点（`2027jichangku.homes`）闪跃排名平等化与去主推/去快捷入口改造；**未擅自覆盖历史锁定套餐及优惠码验证状态**（详见下方实测阻塞说明）。

---

## 一、 修改前后站点展示与排名定位对照（UI & 架构层面）

严格执行「固定第 7 名、不得作为博客主推品牌、不得给予特殊首页展示/推荐徽章/独立快捷入口、仅保留环球梯为第一名及唯一主推品牌」规则，实际改造对照如下：

| 位置与文件 | 修改前（特殊展示 / 快捷入口） | 修改后（统一普通品牌展示待遇） |
| :--- | :--- | :--- |
| [src/pages/index.astro](file:///D:/公司赞助/2027jichangku.homes/src/pages/index.astro) 首页首屏右栏 `aside.jk-flagship-box` | 在 `#01 基准锚点（环球梯）` 卡片底部单列虚线框展示 `#7 闪跃 (shanyue) · 官方截图 4 档 1× IPLC` 及 `详情 →` 快捷跳转 | 已删除闪跃专项展示模块；整块 `jk-flagship-box` **仅展示 `#01 环球梯`（唯一第一顺位主推）** 及其档案与 `/go/huanqiuti/` 通道 |
| [src/components/VaultExplorer.astro](file:///D:/公司赞助/2027jichangku.homes/src/components/VaultExplorer.astro) 筛选标签与品牌列表 | 1) 过滤芯片设 `重点: #1 & 闪跃`（`data-filter="shanyue_top"`）；2) 设 `data-highlight` 包含 `shanyue`；3) `#7 闪跃` 行旁带专属徽章 `<span class="jk-pill jk-pill-cobalt">官方4档</span>` | 1) 芯片改为中性 `专线 (IEPL/IPLC)`（`data-filter="dedicated"`）；2) `data-highlight` 仅保留 `huanqiuti`；3) 删除闪跃专属 `官方4档` 徽章，与 #2–#6、#8–#20 完全统一展示 |
| [src/layouts/BaseLayout.astro](file:///D:/公司赞助/2027jichangku.homes/src/layouts/BaseLayout.astro) 左侧常驻索引轨 `核心档案直达` | 单列独立快捷入口 `#7 闪跃 (官网4档) · 1×IPLC` 指向 `/vault/shanyue/` | 已删除闪跃独立快捷入口，替换为中性总入口 `20 家核心总榜 (#1–#20)`（`/vault/`） |
| [src/lib/nav.ts](file:///D:/公司赞助/2027jichangku.homes/src/lib/nav.ts) 页脚 `FOOTER_GROUPS` | 核心档案栏内包含独立快捷链接 `闪跃 (#7) 官方四档` | 已删除闪跃页脚快捷链接，仅保留 `#1 环球梯`、光速云 `AMM` 风险提示、`/vault/` 与 `/ledger/` |
| [src/components/BrandComparator.astro](file:///D:/公司赞助/2027jichangku.homes/src/components/BrandComparator.astro) 三栏对比默认槽位 | 默认槽位设为 `#1 环球梯 / #7 闪跃 / #9 光速云` | 改为自然前序 `#1 环球梯 / #2 大佬云 / #3 云界线`（所有 20 家均可在下拉框自由挑选对比） |
| [src/pages/vault/index.astro](file:///D:/公司赞助/2027jichangku.homes/src/pages/vault/index.astro) 副标题 & [offline-preview-client.js](file:///D:/公司赞助/2027jichangku.homes/scripts/offline-preview-client.js) | 副标题提及 `闪跃收录官网 4 档 1× IPLC` | 改为中性表述 `环球梯固定第一 · 1–20 原始序列锁定 · 严禁引入第三方同行品牌` |

---

## 二、 闪跃（`shanyue`）核心数据与价格冲突对照（Data & 核验边界）

| 数据维度 | 当前项目锁定值（修改前后一致，未擅自覆盖） | 您提供的当前公开页面参考值 & 冲突说明 | 本次实际核验状态 |
| :--- | :--- | :--- | :--- |
| **排名与定位** | **第 7 名**（`rankReference: 7`）；#1 仍为 `huanqiuti` | 固定第 7 名，不得提高排名 | **已锁定保持 #7** |
| **AFF 跳转链接** | `https://pps123.flashleapaff.com/#/?code=bXTk7wDp`（`affiliateCode: bXTk7wDp`） | 历史记录同此 URL | **待真实浏览器开通调试端口或实测确认**（见第三节阻塞说明） |
| **优惠码** | `shanyue`（`discountVerificationStatus: snapshot_recorded`，文案标注「已收录优惠码 · 结算页确认实时有效性」） | `shanyue`；须实际测试有效性，不得仅凭历史认定有效 | **维持待结账实测口径**，未将其升级为已实测可用 |
| **套餐 1–4（现有锁定 4 档）** | 1) `闪跃年付版 60GB/月`：¥96/年；2) `闪跃年付版（高）120GB/月`：¥180/年；3) `闪动 (Flicker) 150GB`：¥24/月；4) `飞跃 (Leap) 300GB`：¥44/月 | 公开页面与当前锁定一致：`闪动 ¥24/月 (150GB)`、`飞跃 ¥44/月 (300GB)`、`闪跃年付版 ¥96/年 (60GB/月)` | **保留不变** |
| **新增展示差项（微光 Mini / 瞬移 Teleport）** | 尚未写入 `plans.json`（总套餐锁保持 `61` 款） | 公开页面新增：`微光 Mini ¥8/月 (5GB/月)`、`瞬移 Teleport ¥84/月 (600GB/月)` | **待实机进入 AFF 购买面板核实后同步** |
| **高风险冲突项（跃迁 Warp）** | 当前库内未写入（`2027jichangku.homes` 锁定 4 档不含 Warp） | **历史锁定记录**：¥134/月、1TB/月；**公开页面标注**：¥134/年、1TB/年 | **严格保留冲突不覆盖**：须真实登录/进入 AFF 购买结算页确认最终扣费周期后方可写入正式价格 |

---

## 三、 实测 AFF 跳转与优惠码受阻说明

1. **受阻过程**：按规定委派 `browser` 子代理连接 Chrome 实际打开 `https://pps123.flashleapaff.com/#/?code=bXTk7wDp` 测试重定向、优惠码 `shanyue` 与 `跃迁 Warp` 结算周期时，Chrome DevTools MCP 返回连接错误：
   - `Could not connect to Chrome... Could not find DevToolsActivePort for chrome at C:\Users\Administrator\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`
2. **客观边界说明**：由于本机桌面端 Chrome 未开启 `chrome://inspect/#remote-debugging` 调试连接端口（且进入实际下单/结账页测试优惠码通常亦需注册登录机场面板账号），本轮未能直接实测 AFF 落地页面与结账周期。依据「不得仅凭历史记录认定有效」「不得擅自覆盖历史锁定数据」原则，本次**不虚构实测结果、不覆盖 `plans.json` / `coupons.json` 核心数据锁**。
3. **跨站点范围备注**：相邻历史站点目录（如 `tizizhijia2027.click`、`jichangtu2027.top` 等，只读盘点发现其内闪跃仍记为 `#11` 且 `no_coupon`）因超出当前工作区权限/未获单独授权而保持只读未改。如需同步更新历史站点及实测 `pps123.flashleapaff.com` 结账页，请开启 Chrome 远程调试（或提供账号结账页截图/授权后继续）。

---

## 四、 修改后构建、链接与 Chrome QA 验证结果

以下全部门禁均在完成上述 UI 平等化改造与报告撰写**之后**重新执行（详见最新一次运行日志）：

- **`npm.cmd run verify:all`（退出码 `0`）**：
  - `verify:data`：`PASSED (FULL)` — 20 家品牌（#1 `huanqiuti`、#7 `shanyue`）、61 款套餐、6 份 SHA-256 数据锁、250 篇文章、570 条 FAQ 校验通过；
  - `verify:diagrams` / `verify:articles` / `typecheck`（45 文件 `0 errors`） / `build`（311 页） / `verify:copy` / `verify:seo` / `verify:links`（`0` 死链） / `verify:similarity` / `verify:security` / `verify:indexnow` 全部通过；
- **`npm.cmd run verify:links`（独立复核）**：`0` 死链；
- **`node scripts/build-offline-preview.mjs` & `node scripts/chrome-qa.mjs` & `node scripts/verify-articles-faq-e2e.mjs`**：全部通过，确认首页已不再对闪跃提供特殊卡片/徽章展示，仅 `#1 环球梯` 保持主推锚点，且点击 `#07 闪跃` 查看档案与 250 篇 / 570 FAQ 均工作正常。
