# SEO 关键词规划与跨站去重矩阵（`keyword-research-plan.md`）

- **目标域名**：`https://2027jichangku.homes`
- **去重基线**：已导出并比对三大历史站点全部 749 篇历史标题（`tiziznz2027.mom` 249 篇、`tizizhijia2027.click` 250 篇、`jichangtu2027.top` 250 篇）。

---

## 1. 搜索意图分层模型

| 意图层级 | 用户搜索特征 | 站点承载页面 | 内容规范 |
| :--- | :--- | :--- | :--- |
| **T1：品牌与核心库导航词** | `2027机场库`、`环球梯官网/套餐`、`闪跃 IPLC 套餐`、`光速云优惠码 AMM` | `/` · `/vault/` · `/vault/[brandId]/` · `/ledger/` | 严格绑定 20 家核心数据库，锁定排名 #1 环球梯，显式标注优惠码三态核验口径 |
| **T2：资费精算与场景词** | `机场单GB成本怎么算`、`年付总流量陷阱`、`不限时流量包哪家好`、`双机场 fallback 成本` | `/ledger/` · `/calculator/` · `/kb/pricing-vault/*` | 提供透明数学换算公式，不编造测速结果或虚构主观评测 |
| **T3：硬核工程配置词** | `Linux nftables tproxy mihomo`、`OpenWrt HomeProxy IPv6`、`sing-box 1.12 dns rule_set` | `/kb/linux/*` · `/kb/openwrt/*` · `/kb/protocols/*` | 聚焦可验证的配置文件语法、内核机制与排障步骤 |
| **T4：AI 开发与 CLI 工具链词** | `Claude Code HTTP_PROXY MCP`、`Cursor Agent 代理报错`、`Docker BuildKit 代理认证` | `/kb/ai-dev/*` | 聚焦终端环境变量、证书信任链、SSE/gRPC 流式保活与本地回环排除 |
| **T5：长尾排障与问答词** | `Fake-IP 断网恢复`、`ICMP 正常但 TLS 握手超时`、`systemd-resolved 53端口冲突` | `/faq/` · `/kb/troubleshoot/*` | 550+ 条唯一 FAQ 每条匹配唯一问答意图并支持离线检索与 Schema.org `FAQPage` |

---

## 2. 跨历史站点关键词差异化策略

为彻底避免与 `tiziznz2027.mom`（偏新手导购+入门教程）、`tizizhijia2027.click`（偏 18 大基础客户端/协议科普）、`jichangtu2027.top`（偏坐标对比+4线地铁拓扑）撞车，本项目遵循以下**三条关键词增量规则**：
1. **切入点下沉至工程配置与真实账本口径**：例如不再写笼统的“Windows Clash Verge Rev 怎么安装”，而是写“Clash Verge Rev `service_mode` 权限隔离、混合端口与企业内网代理脚本共存”。
2. **Linux 与 OpenWrt 占比显著拉升**：共规划 66 篇 Linux + OpenWrt 深度工程文（占全站 26.4%），切入 `cgroup v2`、`nftables`、NetworkManager、`HomeProxy`、VLAN 隔离、多 WAN `mwan3` 与旁路由 IPv6 PD。
3. **禁止同一核心词站内自相残杀（Cannibalization Guard）**：250 篇文章每篇设定唯一 `primaryKeyword` 与唯一 `searchIntent`，构建阶段由脚本校验全站 `title`、`slug`、`primaryKeyword` 三重唯一性，并与历史 749 篇标题进行归一化词干去重。
