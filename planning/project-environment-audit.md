# 项目环境与目录审计报告（`project-environment-audit.md`）

- **项目名称**：2027机场库
- **正式域名**：`2027jichangku.homes`
- **工作目录**：`D:\公司赞助\2027jichangku.homes`
- **审计时间**：2026-12-10
- **审计方式**：只读盘点本机文件系统、终端工具链、浏览器环境与历史兄弟站点目录（零修改任何历史项目）。

---

## 1. 目标工作区现状核查

对 `D:\公司赞助\2027jichangku.homes` 执行 `Get-ChildItem -Force` 检查：
- 目录已预先建立，但**内部完全为空**（0 个文件、0 个子目录，未初始化 Git，无历史遗留代码）。
- 与历史项目（`tiziznz2027.mom`、`tizizhijia2027.click`、`jichangtu2027.top`、`2027kexueshangwang.homes` 等同级目录）物理隔离，不存在覆盖或混用根目录风险。
- 本次构建将严格保持在 `D:\公司赞助\2027jichangku.homes` 内独立开发，且不执行 `git init`、不提交或推送 Git、不操作 Cloudflare/DNS/域名购买。

---

## 2. 本机操作系统与硬件磁盘环境

| 检查项 | 实测结果 | 备注 |
| :--- | :--- | :--- |
| 操作系统 | Microsoft Windows 10 专业版（`10.0.19045`，64 位） | PowerShell 5.1 默认执行策略禁用 `.ps1` 脚本 |
| 磁盘分区 `D:` | 已用 `79.37 GB` / 剩余 `59.68 GB` | 空间充裕，满足静态生成、产物缓存与截图验收 |
| 本地 Chrome | `C:\Program Files\Google\Chrome\Application\chrome.exe`（存在，版本 `158.0.8127.109`） | 可直接用于真实桌面端与移动端视口验收 |

---

## 3. 开发工具链与包管理实测

| 工具 | 实测版本 / 状态 | 执行说明 |
| :--- | :--- | :--- |
| Node.js | `v24.21.0` | 满足 Astro 7 要求（历史项目要求 `>=22.23.4`） |
| npm | `11.19.0`（需通过 `npm.cmd` 调用） | PowerShell 下直接调用 `npm` 会因 `npm.ps1` 签名策略报错 `UnauthorizedAccess`，必须统一使用 `npm.cmd` / `npx.cmd` |
| pnpm | 未安装 | 本项目统一采用 `npm.cmd` + `package-lock.json` |
| Git | `2.56.0.windows.1` | 已安装，但本项目严禁初始化或提交 Git |
| Python | WindowsApps 桩存在（`python.exe`） | 构建与校验脚本全部采用 Node.js ESM（`.mjs`），不依赖 Python |
| Playwright / Puppeteer | 历史站点 `node_modules` 中未预装 | 本项目可在开发/验收时使用全局/临时 Playwright-core 连接本地 Chrome，或调用无头 Chrome CDP 脚本进行真实渲染校验 |

---

## 4. 历史项目技术栈基线对照

只读检查三个核心历史站点的 `package.json` 与 `astro.config.mjs`：

| 项目 | Astro | `@astrojs/sitemap` | `zod` | `typescript` | `@astrojs/check` | 输出配置 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `tiziznz2027.mom` | `^7.4.14` | `^3.7.7` | `^4.6.7` | `^5.8.2` | `^0.9.12` | `output: 'static'`, `trailingSlash: 'always'`, `format: 'directory'` |
| `tizizhijia2027.click` | `^7.4.14` | `^3.7.7` | `^4.6.7` | `^5.8.2` | `^0.9.12` | `output: 'static'`, `trailingSlash: 'always'`, `format: 'directory'`，含 `overrides.css-what: ^8.1.0` |
| `jichangtu2027.top` | `^7.4.14` | `^3.7.7` | `^4.6.7` | `^5.8.2` | `^0.9.12` | `output: 'static'`, `trailingSlash: 'always'`, `format: 'directory'`，含 `overrides.css-what: ^8.1.0` |

### 关键工程经验吸收
1. **Zod v4 + Astro 7 静态输出**：已在本机经过三代项目验证稳定，适合作为 `2027jichangku.homes` 核心技术基线。
2. **PowerShell 调用规范**：所有 `package.json` 串行命令或自动化验证链使用 `npm.cmd` 或 Node 原生子进程，规避 Windows ExecutionPolicy 阻断。
3. **Cloudflare Pages 兼容**：坚持纯静态产物（`dist/`）、`directory` 路由格式、无服务端 SSR 运行时依赖、单页体积可控与零超限静态资源。
4. **早期即植入验收门禁**：从 TASK 02 起即同步配置 `verify:data`（SHA-256 数据锁）、`typecheck`、`verify:copy`（反虚构测速/主观用量审计）、`verify:seo`、`verify:links`、`verify:similarity`（对比三大历史站全站 10-gram 相似度 < 5%）与 `verify:security`。
