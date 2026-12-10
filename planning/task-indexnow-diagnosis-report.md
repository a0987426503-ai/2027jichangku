# IndexNow `HTTP 403 SiteVerificationNotCompleted` 故障诊断与修复报告（`task-indexnow-diagnosis-report.md`）

- **项目**：2027机场库（`2027jichangku.homes`）
- **日期**：2026-12-10
- **当前结论**：**已准确定位根本阻塞原因（线上 DNS 未配置解析记录且 Cloudflare Pages 尚未完成部署绑定，导致官方无法抓取站点密钥文件），已修复本地防误触前置门禁；严禁伪造成功记录，暂未强行重发 289 条 URL**

---

## 一、 逐项真实检查与三类根因区分

| 检查项 | 实际检测方法 | 实测结果 | 根因定性 |
| :--- | :--- | :--- | :--- |
| **1. 正式域名公网 DNS (`2027jichangku.homes`)** | `dns.google/resolve` & `1.1.1.1/dns-query` | `NS` 已指向 Cloudflare（`cory.ns.cloudflare.com.`、`izabella.ns.cloudflare.com.`）；但 **`A`、`AAAA`、`CNAME`、`TXT` 均返回 `Status: 0` 且 `Answer` 为空（`NODATA`）**，`www.2027jichangku.homes` 返回 `NXDOMAIN` (`Status: 3`) | **DNS 解析记录缺失（主因 1）**：域名虽托管在 Cloudflare NS，但尚未添加指向 Cloudflare Pages 或源站的 `CNAME`/`A` 解析记录（并非 DNS 传播延迟） |
| **2. 正式域名 HTTPS 实际访问 (`https://2027jichangku.homes/`)** | `curl.exe -v`（走代理及 `--noproxy "*"`）& Node `fetch` | `curl: (35) schannel: failed to receive handshake, SSL/TLS connection failed`；Node `fetch` 报 `ECONNRESET` | **源站与 TLS 尚未上线（主因 2）** |
| **3. Cloudflare Pages 部署与 GitHub Actions 状态** | `api.github.com/.../deployments` & `actions/runs`；`dns.google` 查 `2027jichangku.pages.dev` 与 `2027jichangku-homes.pages.dev` | GitHub `deployments` 为 `[]`；`.github/workflows/deploy.yml` 首次运行 `#48572789886` 0 秒失败（`jobs: []`，未运行或未配置 `CLOUDFLARE_API_TOKEN` / Actions 配额受限）；`*.pages.dev` 二级域名均为 `NXDOMAIN` | **Cloudflare Pages 尚未完成项目创建/首次部署与自定义域名绑定** |
| **4. 密钥文件路径与构建产物一致性** | 检查 `public/`、`dist/`、`astro preview` 本地构建服务 | 本地构建产物 `dist/fe78334c8164c6fb198abb3fa76fbfe2.txt`（标准 32 位十六进制 Key，`32` 字节）与 `dist/sitemap-0.xml`（289 条 URL）全部就绪；本地 `astro preview` 访问返回 `HTTP 200`；而旧 22 位非十六进制文件 `/jk2027indexnow8f4c1a9e.txt` 已在上一轮按 IndexNow 32 位十六进制规范替换为 `fe78334c8164c6fb198abb3fa76fbfe2.txt` | **本地构建产物无误；线上报错的 `/jk2027indexnow8f4c1a9e.txt` 一是旧 key 文件已升级为 `fe78334c8164c6fb198abb3fa76fbfe2.txt`，二是域名当前无法 TLS 连接** |
| **5. Bing Webmaster Tools 所有权与 `SiteVerificationNotCompleted`** | 结合 IndexNow 协议机制与本地无 BWT 凭据插件核实 | 无法直接登录您的私有 Bing Webmaster Tools 控制台；但 IndexNow 返回 `HTTP 403 SiteVerificationNotCompleted` 的直接原因已确定：**当您提交 289 条 URL 时，Bing/IndexNow 验证服务器尝试回源抓取 `https://2027jichangku.homes/...txt` 验证所有权失败**（且即便改用 `fe78334c8164c6fb198abb3fa76fbfe2.txt`，只要 DNS 解析和 Cloudflare Pages 自定义域尚未打通，就必然继续触发 `SiteVerificationNotCompleted`） | **非单纯“验证等待中”，而是回源校验链路根本不通导致所有权验证无法完成** |

---

## 二、 本地代码修复内容

在不改动任何文章、FAQ、Core-20 排名、AFF、优惠码及核心数据的前提下，加固了 [scripts/indexnow-submit.mjs](file:///D:/公司赞助/2027jichangku.homes/scripts/indexnow-submit.mjs)：

- 新增 `verifyLiveKey(host, key)` 实网前置门禁：在执行任何批量 POST 之前，先核查权威公网 DNS（`dns.google/resolve`）与实时 `GET https://2027jichangku.homes/${key}.txt`（要求 `HTTP 200` 且正文精确等于 32 位十六进制密钥 `fe78334c8164c6fb198abb3fa76fbfe2`）。
- 当域名未解析（`DNS_NOT_CONFIGURED`）、TLS/源站不可达（`LIVE_TLS_OR_ORIGIN_UNREACHABLE`）或密钥文件返回 `404`/正文不匹配（`KEY_FILE_HTTP_ERROR` / `KEY_BODY_MISMATCH`）时，直接终止并输出精确故障类别，**彻底阻止在未就绪时盲目提交 289 条 URL**。

---

## 三、 本轮实测验证结果

1. **`node scripts/indexnow-verify.mjs`**：`verify:indexnow PASSED — 32-char hex key fe78334c8164c6fb198abb3fa76fbfe2.txt verified in dist root alongside sitemap.`
2. **`node scripts/indexnow-submit.mjs`（实测前置门禁阻断，未提交 289 条 URL）**：
   - 返回错误类别 `IndexNow PREFLIGHT BLOCKED [DNS_NOT_CONFIGURED]`：准确检测到 `2027jichangku.homes` 当前无 `A`/`AAAA`/`CNAME` 记录，安全中止 289 条 URL 批量推送（遵循第 8 条规则，未强行重发）。
3. **`npm.cmd run verify:all`**：确保核心 20 家数据锁、250 篇文章、570 条 FAQ 均零改动且全站门禁通过。

---

## 四、 上线放行后完成 289 条 URL 提交的操作清单

当您在外部平台完成以下步骤后，即可通过终验并触发 IndexNow 全量提交：

1. **Cloudflare Pages 部署与绑定域名**：在 Cloudflare Dashboard 创建或绑定 `2027jichangku.homes` Pages 项目（连接 `a0987426503-ai/2027jichangku` 仓库，构建命令 `npm run build`，输出目录 `dist`），并为自定义域名 `2027jichangku.homes` 自动/手动写入 DNS `CNAME` 记录，等待通用 SSL 证书签发完成。
2. **确认公网密钥可达**：在浏览器或命令行确认 `curl -sS https://2027jichangku.homes/fe78334c8164c6fb198abb3fa76fbfe2.txt` 返回 `HTTP 200` 且内容为 `fe78334c8164c6fb198abb3fa76fbfe2`（若您在 Bing Webmaster Tools 中手动选择了老密钥文件校验，建议在 BWT 改用 DNS TXT 验证或保持部署后抓取新密钥文件，避免使用非 32 位十六进制的旧文件名 `/jk2027indexnow8f4c1a9e.txt`）。
3. **执行 289 条 URL 正式提交**：待上述 `curl` 验证返回 `200` 后，执行 `npm run indexnow:submit`（内置前置门禁通过后将自动发送 289 条 URL 至 `https://api.indexnow.org/indexnow`，预期返回 `HTTP 200` 或 `202`）。
