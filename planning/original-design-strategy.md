# 第四套原创视觉设计策略（`original-design-strategy.md`）

- **项目**：2027机场库（`2027jichangku.homes`）
- **核心约束**：绝对禁止复用前三个博客的视觉语言（航海星盘 `#FAF9F6`、瑞士建筑杂志 `#FAFAF8`、四线地铁拓扑 `#FFFFFF`+四色轨）、绝对禁止使用四宫格/六宫格等宽卡片、绝对禁止沿用 7 个顶栏下拉菜单、绝对禁止仅换色换 Logo。

---

## 1. 原创视觉方向定义：「矿石档案库 × 工程规格终端」（Archival Mineral Vault & Engineering Terminal）

结合「**机场库**」这一“仓库 / 档案索引 / 规格名录 / 工具终端”的命名气质，本设计系统以**高密度专业资料库与工程规范手稿**为灵感（接近现代技术文档库、Package Registry 与数据档案终端的克制美感）：

1. **色彩令牌体系（CSS 命名空间 `--jk-*`，100% 独立）**：
   - **主画布与纸面**：
     - `--jk-canvas: #F3F5F8`（冷矿岩档案底，区别于暖米白与纯白）
     - `--jk-surface: #FFFFFF`（主规格表单与文章纸面）
     - `--jk-surface-tint: #EAEFF5`（筛选条与表头检索带）
     - `--jk-rail-bg: #0D1520`（深曜青墨常驻左侧索引轨，赋予「档案库」独有的结构锚定感）
     - `--jk-rail-border: #1E293B`
   - **排印墨色阶**：
     - `--jk-ink: #0F172A`（深靛炭主标题）
     - `--jk-ink-body: #334155`（高对比正文）
     - `--jk-ink-muted: #64748B`（辅助刻度与元数据）
   - **交互与语义信号色**：
     - `--jk-cobalt: #1D4ED8` / `--jk-cobalt-deep: #1E3A8A` / `--jk-cobalt-soft: #EFF6FF`（档案检索主交互色）
     - `--jk-verdigris: #0F766E` / `--jk-verdigris-soft: #F0FDFA`（核心数据锁定 / 官方核验已确认 / 1× 倍率标识）
     - `--jk-copper: #B45309` / `--jk-copper-soft: #FFFBEB`（`recorded_pending_checkout` 光速云 `AMM` 提醒与 `annual_total` 整年总量风险警示）
     - `--jk-crimson: #B91C1C` / `--jk-crimson-soft: #FEF2F2`（异常阻断与报错标记）

2. **排印系统（Typography）**：
   - 正文与界面：`--jk-font-sans: "HarmonyOS Sans SC", "PingFang SC", "Microsoft YaHei UI", system-ui, -apple-system, sans-serif`
   - 数据、协议、CLI 命令与价格账本：`--jk-font-mono: "JetBrains Mono", "Cascadia Mono", "SFMono-Regular", Consolas, monospace`（全站数字强制 `font-variant-numeric: tabular-nums`，保证单 GB 算价对齐精度）。

3. **原创品牌 Logo（`/assets/logo-jichangku.svg`）**：
   - 造型概念：**「分层数据仓 × 节点路由枢纽」**（三层错位档案库栅格叠加斜向路由连线节点，深曜青墨底框搭配电钴蓝与青碧高亮节点，彻底区别于星盘、屋脊阶梯与地铁四线圆点）。

---

## 2. 首页与核心页面的非对称版式突破

- **打破前代固定居中单栏 + 4/6 宫格卡片模式**：
  1. **桌面端双栏工作台（`260px` 深色常驻左侧档案索引轨 + `1fr` 主工作区）**：
     - 左侧轨固定展示：档案版本锁标识（`20 Brands · 61 Plans · SHA-256 Locked`）、首页快速段锚点（`#01 档案检索台`、`#02 主从品牌库`、`#03 算价与优惠台账`、`#04 八域技术文库`、`#05 图示与问答`）、以及 8 大工程知识域直达目录。
  2. **首页主从联动档案浏览器（Master-Detail Vault Explorer）**：
     - 告别前代静态大宽表与手风琴长条！在首页提供**双栏主从组件**：左侧为带即时搜索与协议/周期筛选的 20 家序列清单（`#1 环球梯` 固定首位高亮，`#11 闪跃` 显式官方 4 档角标）；右侧（或窄屏下内嵌抽屉）即时展示选中品牌的完整规格卡、全周期套餐单 GB 折算（可一键切换 `1×` / `2×` 倍率）、优惠码核验状态与 `/go/[brandId]/` 直达按钮。
  3. **非对称 70/30 知识与风险双联区**：
     - 左 70% 为「按 Linux / OpenWrt / 协议 / 路由 / AI / DNS / 排障 分组的可折叠索引目录行」（紧凑列表行，非 4 宫格或 6 宫格卡片）；
     - 右 30% 为「优惠码三态核验面板（高亮 `光速云 AMM` 待结账核销状态）+ 整年总量风险警示器（灵动云/暮光 `70GB/年`）」。
  4. **34 张结构完全独立的原创 SVG 技术图示展台**：
     - 摒弃模板复用，采用「领域切换器 + 独立工程矢量图预览台」呈现序列图、报文帧结构、路由决策树、内核 Hook 流向与拓扑结构图。
