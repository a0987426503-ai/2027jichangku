# 网站信息架构、全新导航与全栈技术规范（`website-information-architecture.md`）

---

## 1. 全新导航系统设计（彻底告别 7 个下拉菜单）

### 导航核心指标对比
- **历史三站**：均使用 `7` 个一级导航，且 `5~6` 个带有悬停下拉菜单（下拉占比 `71%–86%`）。
- **2027机场库新方案**：采用 **「5 个一级入口 + 顶栏内置搜索终端 + 4:1 直链/抽屉比例」**：

| 序号 | 一级入口 | 目标路径 | 交互形式 | 说明 |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **机场库** | `/vault/` | **直接链接（无下拉）** | 核心 20 家档案浏览器、锁定 1–20 序列与品牌详情枢纽 |
| **2** | **算价比对** | `/ledger/` | **直接链接（无下拉）** | 集成 61 款套餐矩阵、单 GB/倍率算价器与优惠码核验台账 |
| **3** | **技术文库** | `/kb/` | **点击触发全宽索引抽屉（唯一展开面板）** | 收纳 8 大工程知识域（Linux、OpenWrt、协议、路由、AI开发、DNS/IPv6、排障、成本），支持键盘 `Esc` 关闭 |
| **4** | **图示库** | `/diagrams/` | **直接链接（无下拉）** | 34 张独立绘图的工程原理 SVG 图鉴与关联文章入口 |
| **5** | **问答库** | `/faq/` | **直接链接（无下拉）** | 550+ 条结构化 FAQ 实时过滤检索与分类锚点 |
| **+** | **全站检索框** | `/search/` | **顶栏内嵌搜索输入框（支持 `/` 与 `Ctrl+K` 快捷键）** | 桌面端直接显示搜索框，移动端位于顶栏右侧触发快捷检索面板 |

- **直链与展开面板比例**：**4 个直链 : 1 个点击式目录抽屉（80% 直接跳转，20% 结构化抽屉）**，彻底消除悬停误触与导航菜单臃肿。
- **桌面端双轨协同**：顶栏负责跨模块切换与搜索，左侧 `260px` 深色常驻档案轨负责当前视口目录跳转与 8 大技术域一键切换。
- **手机端导航交互**：顶栏精简为「品牌标 + 快捷搜索按钮 + 单一菜单按钮」；点击菜单按钮拉出全屏分类抽屉（含直链入口与可折叠 `技术文库` 8 域列表），底部无遮挡，严格保证 `<=375px` 视口零横向溢出。

---

## 2. 全站路由与 URL 架构

| 路由模式 | 页面功能 | 索引策略 (`robots`) |
| :--- | :--- | :--- |
| `/` | 档案库工作台首页（主从品牌器 + 算价警示 + 八域目录 + 图示预览 + FAQ） | `index, follow` |
| `/vault/` | 20 家核心机场完整档案库（锁定 1–20 排序 + 多维筛选） | `index, follow` |
| `/vault/[brandId]/` | 单品牌独立档案页（20 页：全套餐明细、单 GB 折算、优惠码、关联教程与 FAQ） | `index, follow` |
| `/ledger/` | 61 款套餐对比账本、单 GB 倍率算价器与 20 家优惠码三态台账整合页 | `index, follow` |
| `/kb/` | 8 大知识域 × 250 篇深度文章总索引目录 | `index, follow` |
| `/kb/[domain]/` | 8 个独立技术专题枢纽页（`pricing-vault` / `linux` / `openwrt` / `protocols` / `routing` / `ai-dev` / `dns-ipv6` / `troubleshoot`） | `index, follow` |
| `/articles/[slug]/` | 250 篇原创深度技术文章全文页（含目录 TOC、内嵌 SVG 图示、相关品牌与 FAQ） | `index, follow` |
| `/diagrams/` | 34 张独立 SVG 原创技术图示图鉴库 | `index, follow` |
| `/faq/` | 550+ 条独立 FAQ 可检索百科库（分 8 大类） | `index, follow` |
| `/search/` | 全站离线检索页（读取 `/search-index.json`） | `noindex, follow` |
| `/go/[brandId]/` | 20 家品牌独立 AFF 跳转网关页（含品牌核验提示、优惠码一键复制与 `rel="sponsored noopener noreferrer"`） | `noindex, nofollow` |
| `/methodology/` · `/changelog/` · `/about/` · `/disclaimer/` | 收录口径、变更记录、关于与合规免责页 | `index, follow` |
| `/404.html` | 自定义离线引导 404 页 | `noindex, nofollow` |
| `/sitemap-index.xml` · `/robots.txt` · `/search-index.json` | SEO 站点地图、爬虫策略、全站离线搜索索引 | 静态构建生成 |

---

## 3. 技术栈与上线级工程保护架构

1. **核心构建栈**：
   - `astro@^7.4.14` (`output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`)
   - `@astrojs/sitemap@^3.7.7`（自动过滤 `/go/`、`/search/`、`/404/`）
   - `typescript@^5.8.2` + `@astrojs/check@^0.9.12`
   - `zod@^4.6.7`（用于运行时与构建时双重校验：品牌/套餐/优惠码/文章/FAQ 全部经由 Zod Schema 强类型约束）
2. **20 家核心数据保护锁 (`scripts/verify-core-data.mjs` + `src/lib/core-guard.ts`)**：
   - 硬锁定 20 个 `brandId` 与 1–20 顺序（#1 必须为 `huanqiuti`）；
   - 硬锁定 61 条套餐总数、闪跃 4 款官方套餐价格与流量、闪跃 AFF URL (`https://pps123.flashleapaff.com/#/?code=bXTk7wDp`)、光速云优惠码 `AMM` (`recorded_pending_checkout`)；
   - 通过 `sync-manifest.json` 校验 6 个核心 JSON 文件 SHA-256；一旦发现篡改或引入第三方机场立即中断构建。
3. **优惠码三态数据库 (`src/data/core/coupons.json`)**：
   - `recorded_pending_checkout`（光速云 `AMM`：明确标示“新人注册8折，已记录待结账页实测核销”）；
   - `snapshot_recorded`（环球梯 `HQ66` 等 12 家：标明历史快照收录，提醒结算页核实）；
   - `no_coupon`（隐形人、闪跃等 7 家：不虚构不存在的优惠码）。
4. **全站离线搜索 (`/search-index.json`)**：
   - 构建期预编译轻量级 JSON 索引（覆盖 20 家品牌、61 款套餐、250 篇文章标题/关键词/摘要、550+ 条 FAQ 与 34 张图示），零外部后端依赖，完美兼容 Cloudflare Pages 免费静态托管。
5. **SEO、Schema.org 与 IndexNow**：
   - 全站注入合规 JSON-LD（`WebSite` + `SearchAction`、`BreadcrumbList`、`TechArticle` / `Article`、`FAQPage`、`ItemList`、`SoftwareApplication` / `Product` 谨慎合规模板）；
   - 提供 `public/<indexnow-key>.txt`（可配置环境变量或默认发布密钥占位与核验脚本）、`scripts/indexnow-verify.mjs` 与 `scripts/indexnow-submit.mjs`（构建后检查可提交 URL 列表，**未获人工授权前不主动外发请求**）。
6. **自动化质量与安全门禁 (`npm.cmd run verify:all`)**：
   - `verify:data`：Zod + SHA-256 数据锁 + 250 篇注册表 + 550+ FAQ 唯一性；
   - `typecheck`：`astro check && tsc --noEmit`；
   - `build`：`astro build`；
   - `verify:copy`：反虚构声明扫描（严禁“亲测跑满”“实测延迟 XXms”“自费购买”等伪造话术，以及禁止第三方机场名称混入核心榜）；
   - `verify:seo`：全量 HTML 唯一 `<title>`、`description`、`canonical`、`robots`、合法 JSON-LD、图片 `alt`、sitemap 与 robots.txt 核验；
   - `verify:links`：全量内部 `href` 与静态资源存在性校验（zero 404）；
   - `verify:similarity`：CSS 命名空间隔离校验（严禁 `--zn-`/`--zh-`/`--jt-`）+ 首页及代表页面与三大历史站 10-gram 重合率 `< 5%`；
   - `verify:security`：XSS/内联事件风险、硬编码密钥、危险外部外链（非受控 `http://` 或缺 `noopener`）扫描。
