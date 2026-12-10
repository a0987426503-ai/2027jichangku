# 文章与 FAQ 无法打开故障诊断、源码修复与全量回归报告（`task-article-faq-repair-report.md`）

- **项目**：2027机场库（`2027jichangku.homes`）
- **目录**：`D:\公司赞助\2027jichangku.homes`
- **日期**：2026-12-10
- **状态**：**全部真实故障已定位并从源码层彻底修复，全量 250 篇文章与 570 条 FAQ 回归及 Chrome 真机验证通过**

---

## 一、 故障根因复盘与定位证据（区分 HTTP 站点路由与 `file://` 离线预览限制）

通过对 `src/pages/`、`astro.config.mjs`、`astro preview`（`一键启动本地站点预览.bat` 使用的本地服务器）及单文件 `本地预览.html` 在真实 Chrome 中的交互逐项复现，共定位出 **4 类真实故障**（非单一表面问题）：

1. **故障 1（HTTP 站点路由缺失与严格尾斜杠 404）**：
   - **出问题文件**：`src/pages/articles/` 目录及 [astro.config.mjs](file:///D:/公司赞助/2027jichangku.homes/astro.config.mjs) 第 9 行。
   - **实测失败现象**：`src/pages/articles/` 下仅存在动态页 `[slug].astro`，缺失索引页 `index.astro`，导致直接访问 `http://127.0.0.1:4329/articles/` 返回 **HTTP 404**（`404 · 未找到对应档案条目`）及 4 条 Console `404 (Not Found)`；同时 `astro.config.mjs` 原本配置 `trailingSlash: 'always'`，导致本地 `astro preview` 下直接输入不带尾部 `/` 的链接（`/articles`、`/articles/<slug>`、`/faq`、`/kb`）均返回 **HTTP 404**。
2. **故障 2（FAQ 页面缺失展开与收起交互、未对齐宽窄视口防溢出细节）**：
   - **出问题文件**：[src/pages/faq/index.astro](file:///D:/公司赞助/2027jichangku.homes/src/pages/faq/index.astro)、[src/pages/index.astro](file:///D:/公司赞助/2027jichangku.homes/src/pages/index.astro) 第 208 行、[src/pages/kb/[domain].astro](file:///D:/公司赞助/2027jichangku.homes/src/pages/kb/[domain].astro) 第 57 行。
   - **实测失败现象**：`/faq/` 仅铺陈静态条目和域过滤，缺失单条问答折叠/展开按钮（`aria-expanded`）及批量「全部展开 / 全部收起」控制，也不解析 `?q=` / `?domain=` 查询参数；此外首页与知识域详情页内嵌栅格采用固定 `minmax(340px,1fr)` / `minmax(330px,1fr)`，在 `360px` 窄手机视口存在挤压风险。
3. **故障 3（`本地预览.html` 单文件 `file://` 下文章不可点击、FAQ 被截断为 120 条且站内导航全报 `ERR_FILE_NOT_FOUND`）**：
   - **出问题文件**：[scripts/build-offline-preview.mjs](file:///D:/公司赞助/2027jichangku.homes/scripts/build-offline-preview.mjs) 及 `本地预览.html`。
   - **实测失败现象**：
     - (a) 当用户双击打开单文件 `本地预览.html`（`file://` 协议）时，点击顶栏「问答库（`/faq/`）」「机场库（`/vault/`）」或侧栏 `/kb/...` 会被浏览器解析为 `file:///D:/faq/`，导致 **Chrome 报 `net::ERR_FILE_NOT_FOUND`（`chrome-error://chromewebdata/`）**；
     - (b) 「250篇文章目录」面板仅嵌入了 `registry.json` 元数据且标题仅为纯文本 `<strong>`，`rowLinks = 0`，无法点击阅读任意文章正文；
     - (c) 「570条FAQ检索」面板代码写了 `.slice(0, 120)`，仅显示 120 条，且无域分类芯片与展开/收起交互。
4. **故障 4（离线脚本构建中 `String.prototype.replace` `$` 字符替换引发内联 JS 语法错）**：
   - **定位过程**：修复上述第 3 项并在初次生成后用 Chrome 复测时，捕获 `offFaq.total = 0` 与 `proto: "chrome-error:"`。经 `node:vm.Script` 语法校验 `本地预览.html` 第 3 段内联脚本捕获 `SyntaxError: Unexpected token 'if'`——根因在于 `build-offline-preview.mjs` 内嵌模板字符串与 `html.replace('</body>', str)` 存在双重反斜杠转义缺失（`\/\/` 变为 `//` 注释）及文中 `$` 特殊字符触发 JS `.replace()` 替换模式截断，导致点击拦截监听脚本未成功绑定。

---

## 二、 实际源码修复明细

| 文件 | 实际修复内容 |
| :--- | :--- |
| [astro.config.mjs](file:///D:/公司赞助/2027jichangku.homes/astro.config.mjs) | 将 `trailingSlash` 由 `'always'` 改为 `'ignore'`（保持 `build.format: 'directory'` 与尾部 `/` canonical 规范），使 `astro preview` 同时支持带或不带 `/` 正常返回 HTTP 200 |
| [src/pages/articles/index.astro](file:///D:/公司赞助/2027jichangku.homes/src/pages/articles/index.astro) | **新建 `/articles/` 250 篇全站工程文章目录页**，完整挂载搜索过滤、D1–D8 知识域芯片、文章类型下拉框与 250 条直达 `/articles/<slug>/` 链接 |
| [src/pages/faq/index.astro](file:///D:/公司赞助/2027jichangku.homes/src/pages/faq/index.astro) | 新增每条 FAQ 独立 `.jk-faq-toggle` 展开/收起手风琴按钮（`aria-expanded`）、`全部展开` / `全部收起` 按钮及 URL `?q=` / `?domain=` 自动激活过滤，保留全量 570 条默认可见与精准关联文章链接 |
| [src/styles/components.css](file:///D:/公司赞助/2027jichangku.homes/src/styles/components.css) | 补充 `.jk-faq-item` / `.jk-faq-toggle` / `.jk-faq-body` 桌面与 `<=640px` 移动端适配样式 |
| [src/layouts/BaseLayout.astro](file:///D:/公司赞助/2027jichangku.homes/src/layouts/BaseLayout.astro) | 顶栏知识抽屉增加直达 `/articles/` 入口，移动端抽屉内点击任意链接自动关闭抽屉防止遮挡跳转状态 |
| [src/pages/index.astro](file:///D:/公司赞助/2027jichangku.homes/src/pages/index.astro) & [src/pages/kb/index.astro](file:///D:/公司赞助/2027jichangku.homes/src/pages/kb/index.astro) & [src/pages/kb/[domain].astro](file:///D:/公司赞助/2027jichangku.homes/src/pages/kb/[domain].astro) | 修正窄屏卡片网格为 `minmax(min(330px/340px,100%),1fr)` 防止 `360px` 溢出，并在 `/kb/` 顶部提供直达 `/articles/` 的交叉入口 |
| [scripts/offline-preview-client.js](file:///D:/公司赞助/2027jichangku.homes/scripts/offline-preview-client.js) & [scripts/build-offline-preview.mjs](file:///D:/公司赞助/2027jichangku.homes/scripts/build-offline-preview.mjs) | 抽离纯 JS 客户端脚本避免反斜杠转义破坏，`.replace()` 改用回调函数防止 `$` 误解析，并强制执行 `new vm.Script()` 语法门禁；内嵌全量 **250 篇完整正文**与 **570 条完整 FAQ**，在 `file://` 下自动拦截站内路由点击与 `history.pushState` / `popstate` 前进后退 |
| [scripts/verify-articles-faq-e2e.mjs](file:///D:/公司赞助/2027jichangku.homes/scripts/verify-articles-faq-e2e.mjs) | 新建专项回归脚本：对 `astro preview` 执行 **250/250** 文章 HTTP 探测、无尾斜杠路由探测、Chrome 点击/刷新/前进/返回、FAQ 570 条展开/收起/筛选、`1440/768/390/360px` 4 视口零溢出校验及 `file://` 离线预览全链点击校验 |

---

## 三、 修复后实测回归与逐条校验结果

以下全部结果均在最终代码与文本编辑**之后**实测获得（详见 `scripts/verify-articles-faq-e2e.mjs`、`scripts/chrome-qa.mjs` 与 `npm.cmd run verify:all`）：

1. **250 篇文章逐条 HTTP 访问与目录进出**：
   - `astro preview` 全量遍历 `/articles/<slug>/` **250/250 全部 HTTP 200 OK**（核验含 `<h1` 及 `ART-001`–`ART-250` 编号）。
   - 无尾斜杠与目录入口：`/articles/` (`200`)、`/articles` (`200`)、`/articles/core-20-archive-methodology-2027` (`200`)、`/articles/dual-airport-failover-local-chaos-drill` (`200`)、`/faq/` (`200`)、`/faq` (`200`)、`/kb/` (`200`)、`/kb` (`200`)。
   - Chrome 真实用户操作路径：进入 `/articles/`（渲染 `250` 条） -> 点击首篇进入 `/articles/core-20-archive-methodology-2027/` -> 强制刷新详情页 (`Page.reload`) 保持 200 与一致标题 -> 浏览器后退 (`history.back()`) 回到 `/articles/` -> 浏览器前进 (`history.forward()`) 回到详情页。
2. **FAQ 前台渲染与交互核验**：
   - `/faq/` 页面 DOM 实际渲染并展示 **`570 / 570` 条**；
   - 点击「全部收起」：`570 / 570` 条内容体切换 `hidden=true`；点击「全部展开」：`570 / 570` 条恢复展开；
   - 点击单条 `.jk-faq-toggle` 按钮：`aria-expanded` 在 `'false'` / `'true'` 间正确切换；
   - 切换知识域筛选芯片 `D7`：实时显示 `显示 56 / 570 条`；切回全部并搜索 `AMM`：实时显示 `显示 5 / 570 条`；
   - 点击过滤结果中的 `关联教程` 链接：正常跳转打开 `/articles/guangsuyun-amm-coupon-pending-checkout-audit/`（`200`）。
3. **四档响应式视口 Chrome 实测（`1440px` / `768px` / `390px` / `360px`）**：
   - 覆盖 `/`、`/articles/`、`/articles/core-20-archive-methodology-2027/`、`/faq/`、`/kb/`、`/kb/pricing-vault/` 共 **24 次**视口页面组合检查：`0` 例横向溢出（`scrollWidth <= innerWidth`），`0` 条 Console/JS 异常，`0` 条 HTTP 4xx/5xx 错误，`0` 条网络失败。
4. **`本地预览.html`（`file://` 协议）离线预览 Chrome 实测**：
   - 浏览器 Console 报错：`0`；网络失败请求：`0`；
   - 点击顶栏 `问答库`：无 `ERR_FILE_NOT_FOUND`，直接展现全量 **570** 条 FAQ，支持「全部展开/全部收起」与单条折叠；
   - 点击 `250篇文章全库` 渲染 `250` 条可点击文章链接 -> 点击首篇直接展开完整图文正文与 SVG 图示 -> `history.back()` 正确退回 `250` 条目录页。
5. **全站数据锁与构建安全门禁（`verify:all` & `audit`）**：
   - 核心数据锁（`verify:data`）：`#1 环球梯`、`#7 闪跃`（优惠码 `shanyue`）、`#8–#11`（极连/光速云/隐形人/飞V）、20 家核心品牌、61 款套餐、现行 AFF 链接、6 份 SHA-256 指纹、250 篇文章、570 条 FAQ 全部锁定无篡改；
   - 311 个静态页面、25,831 条站内引用 0 死链、跨站 10-gram 相似度 < 4%、生产依赖审计 `found 0 vulnerabilities`；
   - `.git` 初始化状态：`False`（未修改任何历史博客、未执行 Git/Cloudflare/DNS 操作）。

---

## 四、 尚未解决的问题

无阻塞未解决问题。所有线上 HTTP 路由故障、窄屏布局兼容风险与本地单文件 `file://` 离线预览拦截失效问题均已彻底修复并完成回归验证。
