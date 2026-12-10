# 跨境代理与机场工程全维知识图谱（`industry-knowledge-map.md`）

为支撑 250 篇原创深度文章（`ART-001`–`ART-250`）、550+ 条结构化 FAQ 与 30+ 张独立 SVG 原创技术图示，`2027机场库` 构建以下 **8 大知识域 × 32 个子模块** 的工程知识图谱。

---

## 知识域全景结构

| 域 ID | 知识域名称 | 核心技术覆盖 | 对应站内专题路径 | 规划文章数 | 规划 SVG 数 |
| :---: | :--- | :--- | :--- | :---: | :---: |
| **D1** | **核心机场档案与成本精算** | 20 家核心品牌规格、61 款套餐口径、闪跃 4 档、光速云 `AMM` 核销、年付总量风险、倍率折损、异构双活容灾 | `/vault/` · `/ledger/` · `/kb/pricing-vault/` | 32 | 4 |
| **D2** | **Linux 代理与内核级透明网关** | systemd 服务隔离、`nftables` TProxy/Redirect、`cgroup v2` 进程路由、NetworkManager/netplan、无头服务器守护 | `/kb/linux/` | 34 | 5 |
| **D3** | **OpenWrt 与家庭网关工程** | OpenClash、HomeProxy (sing-box)、PassWall2、双线 `mwan3`、IPv6 PD 透传、PVE LXC / Docker 旁路由 ARP 防环 | `/kb/openwrt/` | 32 | 5 |
| **D4** | **现代代理协议与传输层工程** | VLESS Reality / XHTTP (SplitHTTP)、AnyTLS、Hysteria 2 Brutal/Port-Hopping、TUIC v5、SS-2022、Mihomo & sing-box 1.11+ | `/kb/protocols/` | 36 | 6 |
| **D5** | **网络路由、BGP 与专线架构** | IEPL/IPLC 二层专线差异、BGP Anycast 入口、CN2 GIA/9929/CMIN2、GeoSite/`.mrs`/`.srs` 二进制规则、策略组收敛 | `/kb/routing/` | 28 | 4 |
| **D6** | **AI 开发代理与研发工具链** | Claude Code / Codex CLI / Cursor / MCP Server / Docker Build / Git SSH / HuggingFace / uv & npm 镜像与回调放行 | `/kb/ai-dev/` | 34 | 4 |
| **D7** | **DNS、IPv6 双栈与隐私边界** | Fake-IP 冲突治理、Redir-Host、DoH/DoQ/DoH3、EDNS Client Subnet、IPv6 防泄漏 (`reject-all`)、WebRTC/TLS 边界 | `/kb/dns-ipv6/` | 28 | 3 |
| **D8** | **抓包排障与跨端故障矩阵** | `tcpdump`/`curl -v`/MTR 诊断、TUN 冲突、Windows/macOS/iOS/Android 特有异常、订阅解析崩溃与止损迁移 | `/kb/troubleshoot/` | 26 | 3 |
| **合计** | **8 大工程知识域** | **全链路覆盖选型、部署、路由、开发与排障** | — | **250** | **34** |

---

## 跨领域耦合关系（内链拓扑设计）

1. **成本与选型（D1）↔ 协议与线路（D4 / D5）**：IPLC/IEPL 专线成本差异直接关联 VLESS/Trojan/Hysteria 2 协议特性与倍率计费逻辑；不限时流量包 (`lifetime_quota`) 直接关联 Mihomo `fallback` 容灾策略组。
2. **Linux/OpenWrt（D2 / D3）↔ DNS/IPv6（D7）**：旁路由与 Linux TUN 场景下，`systemd-resolved`、`dnsmasq` 与 Fake-IP 网段冲突是最核心故障源，所有网关文章必须双向互链 DNS/IPv6 模块。
3. **AI 研发链（D6）↔ 协议与路由（D4 / D5）**：Claude/OpenAI/Gemini 对出口 IP 一致性与长连接 WebSocket/SSE 保活高度敏感，需联动 `url-test` 粘性会话与分流规则。
4. **排障矩阵（D8）↔ 全域文章与 FAQ 库（550+）**：每篇排障指南绑定至少 3 条结构化 FAQ 与 1 张诊断流程图 SVG。
