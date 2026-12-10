import type { DiagramMeta } from '@/types/core';

export const DIAGRAMS: DiagramMeta[] = [
  // D1 (4)
  { id: 'JK-SVG-01', domainCode: 'D1', title: '61 款核心套餐周期分布与月重置结构图', subtitle: '区分 monthly_reset (53)、annual_total (2) 与 lifetime_quota (6)', mechanismNote: '核对计费周期结构再换算单 GB 边际价格。', relatedHub: '/kb/pricing-vault/', relatedArticleSlug: 'core-20-archive-methodology-2027' },
  { id: 'JK-SVG-02', domainCode: 'D1', title: '每月重置 vs 整年一次性总量累积曲线对照', subtitle: '直观识别灵动云 99元/70GB 年与暮光加速 109元/70GB 年配额陷阱', mechanismNote: 'annual_total 全年共享 70GB，均摊仅约 5.83GB/月。', relatedHub: '/kb/pricing-vault/', relatedArticleSlug: 'annual-total-quota-trap-70gb-audit' },
  { id: 'JK-SVG-03', domainCode: 'D1', title: '节点倍率（1× / 2× / 3×）账面消耗斜率图', subtitle: '以闪跃 150GB 1× 全倍率对比动态倍率套餐在月末余量表现', mechanismNote: '2× 倍率节点下载 50GB 文件实际扣减 100GB 配额。', relatedHub: '/kb/pricing-vault/', relatedArticleSlug: 'multiplier-slope-and-billing-formula' },
  { id: 'JK-SVG-04', domainCode: 'D1', title: '主备双活预算矩阵：主力月付 + 不限时备线流向图', subtitle: '通过月付控制沉没成本，不限时流量包兜底敏感期切换', mechanismNote: '在单月投入可控下保障主线波动时零中断接管。', relatedHub: '/kb/pricing-vault/', relatedArticleSlug: 'dual-provider-cashflow-backup-model' },

  // D2 (5)
  { id: 'JK-SVG-05', domainCode: 'D2', title: 'Linux nftables TProxy 数据包钩子链流向图', subtitle: 'inet 表 prerouting 与 output 链通过 fwmark=1 路由至表 100', mechanismNote: '本地 lo 回环将流量交由代理监听端口无拷贝透明接管。', relatedHub: '/kb/linux/', relatedArticleSlug: 'linux-nftables-tproxy-mangle-table-100' },
  { id: 'JK-SVG-06', domainCode: 'D2', title: 'systemd + cgroup v2 进程级分流打标架构', subtitle: '利用 meta cgroupv2 精准匹配指定 slice 走代理出口', mechanismNote: '绕过全局 TUN，使非目标服务原生直连无感知。', relatedHub: '/kb/linux/', relatedArticleSlug: 'systemd-cgroup-v2-process-routing' },
  { id: 'JK-SVG-07', domainCode: 'D2', title: 'systemd-resolved 53 端口冲突与解耦时序图', subtitle: '关闭 DNSStubListener 释放 127.0.0.53:53 给代理 DNS 核心', mechanismNote: '避免 Ubuntu/Debian 启用代理 DNS 后服务绑定端口失败。', relatedHub: '/kb/linux/', relatedArticleSlug: 'systemd-resolved-port-53-conflict-fix' },
  { id: 'JK-SVG-08', domainCode: 'D2', title: 'ip netns 独立网络命名空间 veth 沙盒隔离图', subtitle: '将特定 CLI 任务隔离至专属 netns 经 veth 对强制出站代理', mechanismNote: '宿主机默认路由保持纯净，高隔离无泄漏。', relatedHub: '/kb/linux/', relatedArticleSlug: 'linux-netns-isolated-proxy-sandbox' },
  { id: 'JK-SVG-09', domainCode: 'D2', title: 'NetworkManager 与 TUN 接口默认路由防抢占图', subtitle: '通过 route-metric 与 dispatcher 钩子抵御 DHCP 续租重置', mechanismNote: '确保休眠唤醒或 Wi-Fi 重连后代理路由表不失效。', relatedHub: '/kb/linux/', relatedArticleSlug: 'networkmanager-tun-route-competition' },

  // D3 (5)
  { id: 'JK-SVG-10', domainCode: 'D3', title: 'OpenWrt 单臂旁路由双跳绕行 vs 直返拓扑图', subtitle: '对比常规网关转发与静态路由/DHCP 优化后的低跳数路径', mechanismNote: '减少同网段去往主路由的无谓绕行与 ICMP 重定向告警。', relatedHub: '/kb/openwrt/', relatedArticleSlug: 'openwrt-single-arm-side-router-topology' },
  { id: 'JK-SVG-11', domainCode: 'D3', title: 'Flow Offloading 硬件加速旁路 TProxy 内核断点图', subtitle: '解释为何启用 flowtable 后后续报文直接跳过 nftables 代理链', mechanismNote: '透明代理网关必须关闭硬件加速或配置排除流表规则。', relatedHub: '/kb/openwrt/', relatedArticleSlug: 'openwrt-flow-offloading-tproxy-conflict' },
  { id: 'JK-SVG-12', domainCode: 'D3', title: 'mwan3 多线双拨出站接口绑定与防 IP 漂移图', subtitle: '将代理节点远端 IP 锁定至单一 WAN 出口防止会话中断', mechanismNote: '多宽带负载均衡若未绑定节点出站口易触发 AI/银行风控。', relatedHub: '/kb/openwrt/', relatedArticleSlug: 'openwrt-mwan3-multiwan-proxy-binding' },
  { id: 'JK-SVG-13', domainCode: 'D3', title: 'PVE LXC 运行 OpenWrt 的 /dev/net/tun 透传图', subtitle: '宿主 vmbr0/vmbr1 桥接与 lxc.cgroup2 设备放行权限边界', mechanismNote: '无特权容器需显式映射字符设备 10:200 才可启动 TUN。', relatedHub: '/kb/openwrt/', relatedArticleSlug: 'pve-lxc-openwrt-tun-passthrough' },
  { id: 'JK-SVG-14', domainCode: 'D3', title: 'OpenWrt 802.1Q 多 VLAN 隔离分流架构图', subtitle: '办公研发 VLAN10 走代理、访客 VLAN20 直连、IoT VLAN30 隔离', mechanismNote: '利用交换机与防火墙区域策略实现物理网段级安全分流。', relatedHub: '/kb/openwrt/', relatedArticleSlug: 'openwrt-multi-vlan-proxy-isolation' },

  // D4 (6)
  { id: 'JK-SVG-15', domainCode: 'D4', title: 'VLESS + XHTTP (SplitHTTP) 上下行双通道解耦模型', subtitle: '上行 POST 短包与下行长流分离穿越严格 HTTP 中间件', mechanismNote: '规避传统单条 WebSocket 或 gRPC 特征聚合检测。', relatedHub: '/kb/protocols/', relatedArticleSlug: 'vless-xhttp-splithttp-architecture' },
  { id: 'JK-SVG-16', domainCode: 'D4', title: 'VLESS Reality TLS 1.3 握手与非授权回落状态机', subtitle: '借用目标白名单站点证书链并通过 TempKey 验证合法客户端', mechanismNote: '主动爬虫探测时无缝回落真实网站响应，消除自建证书指纹。', relatedHub: '/kb/protocols/', relatedArticleSlug: 'vless-reality-tls13-handshake-dissection' },
  { id: 'JK-SVG-17', domainCode: 'D4', title: 'AnyTLS 可变长 Padding 与连接池复用帧结构图', subtitle: '动态填充打破首包长度分布规律，多路复用消除二次 TLS 握手', mechanismNote: '有效抑制基于包长序列统计的流量识别模型。', relatedHub: '/kb/protocols/', relatedArticleSlug: 'anytls-padding-scheme-state-machine' },
  { id: 'JK-SVG-18', domainCode: 'D4', title: 'Hysteria 2 Brutal 恒定发包与 Port-Hopping 时序图', subtitle: '按固定带宽目标发包抵御丢包降窗，并周期跃迁 UDP 目的端口', mechanismNote: '高丢包链路上显著稳定吞吐，端口跳跃减轻单口 UDP QoS。', relatedHub: '/kb/protocols/', relatedArticleSlug: 'hysteria2-brutal-congestion-control' },
  { id: 'JK-SVG-19', domainCode: 'D4', title: 'Shadowsocks-2022 BLAKE3 与时间窗防重放报文格式', subtitle: '独立 PSK 派生会话密钥 + 64位 Unix 时间戳 30 秒校验窗口', mechanismNote: '彻底封堵传统 SS AEAD 易受重放探测的协议漏洞。', relatedHub: '/kb/protocols/', relatedArticleSlug: 'shadowsocks-2022-blake3-replay-defense' },
  { id: 'JK-SVG-20', domainCode: 'D4', title: 'sing-box 1.12 声明式动作路由管线流程图', subtitle: 'inbound → sniff → hijack-dns → rule_set (.srs) → detour', mechanismNote: '用显式动作替代旧版隐式嗅探与域名策略字段。', relatedHub: '/kb/protocols/', relatedArticleSlug: 'sing-box-1-12-endpoints-route-actions' },

  // D5 (4)
  { id: 'JK-SVG-21', domainCode: 'D5', title: '直连 / 公网中转 / IEPL-IPLC 三代链路物理路径图', subtitle: '对比三类路径经过公网国际出口与二层专线的跳数与故障域', mechanismNote: 'core-20 全部采用 IEPL/IPLC 或 BGP 专线，绕开公网阻塞段。', relatedHub: '/kb/routing/', relatedArticleSlug: 'iepl-vs-iplc-layer2-architecture' },
  { id: 'JK-SVG-22', domainCode: 'D5', title: 'BGP Anycast 三网就近收敛接入拓扑图', subtitle: '电信/联通/移动用户由各自 AS 最短路径导入同一任播入口', mechanismNote: '大幅减少南北跨网绕行带来的首包抖动。', relatedHub: '/kb/routing/', relatedArticleSlug: 'bgp-anycast-entry-convergence-principle' },
  { id: 'JK-SVG-23', domainCode: 'D5', title: 'MTR 中间节点 ICMP 限速假象 vs 真实尾部丢包图', subtitle: '第 3 跳丢包 40% 但末跳 0% 丢包属于正常路由器控制面限速', mechanismNote: '仅当丢包延续至最后一跳时才判定为链路真实拥塞。', relatedHub: '/kb/routing/', relatedArticleSlug: 'mtr-icmp-ratelimit-vs-real-packet-loss' },
  { id: 'JK-SVG-24', domainCode: 'D5', title: '规则匹配漏斗与 no-resolve 跳过本地解析位置图', subtitle: 'DOMAIN/RULE-SET 先行，GEOIP/IP-ASN 附带 no-resolve 防止泄露', mechanismNote: '避免在规则判定前由本地 ISP DNS 抢答解析海外域名。', relatedHub: '/kb/routing/', relatedArticleSlug: 'proxy-rule-priority-and-no-resolve' },

  // D6 (4)
  { id: 'JK-SVG-25', domainCode: 'D6', title: 'Claude Code / Codex CLI OAuth 回调与代理分流图', subtitle: 'Api 请求走 HTTP_PROXY，localhost:callback 严格命中 NO_PROXY', mechanismNote: '防止授权完成回跳 127.0.0.1 时被代理拦截导致登录失败。', relatedHub: '/kb/ai-dev/', relatedArticleSlug: 'claude-code-proxy-oauth-loopback' },
  { id: 'JK-SVG-26', domainCode: 'D6', title: 'Docker Daemon vs BuildKit 构建期代理通道分离图', subtitle: 'daemon.json 仅管 pull 镜像，容器内部编译需传 --build-arg', mechanismNote: '使用 host.docker.internal 访问宿主机代理而非容器内回环。', relatedHub: '/kb/ai-dev/', relatedArticleSlug: 'docker-engine-buildkit-proxy-guide' },
  { id: 'JK-SVG-27', domainCode: 'D6', title: 'MCP Server stdio 与远程 SSE/Streamable HTTP 隧道图', subtitle: '本地进程通信零网络依赖，外部工具调用经代理保持长连接', mechanismNote: '保障 Agent 多轮工具调用在长耗时下不触发空闲断连。', relatedHub: '/kb/ai-dev/', relatedArticleSlug: 'mcp-server-stdio-sse-proxy-tunnel' },
  { id: 'JK-SVG-28', domainCode: 'D6', title: 'AI SSE 流式输出 30s 空闲超时保活时序图', subtitle: 'Heartbeat Keep-Alive 防止代理或 NAT 在长思考阶段掐断响应流', mechanismNote: '排查长推理任务吐字到一半突然中断的底层连接原因。', relatedHub: '/kb/ai-dev/', relatedArticleSlug: 'ai-sse-streaming-disconnect-keepalive' },

  // D7 (3)
  { id: 'JK-SVG-29', domainCode: 'D7', title: 'Fake-IP (198.18.0.0/16) 内存映射池生命周期图', subtitle: '分配虚构 IP → 内核反查真域名 → 远端节点直接按域名建连', mechanismNote: '节省一轮本地远程解析等待，但需 fake-ip-filter 放行内网域。', relatedHub: '/kb/dns-ipv6/', relatedArticleSlug: 'fake-ip-198-18-mechanism-and-conflicts' },
  { id: 'JK-SVG-30', domainCode: 'D7', title: 'proxy-server-nameserver 防解析死锁拓扑图', subtitle: '机场节点域名本身使用直连 DoH 解析，杜绝“先有鸡还是先有蛋”死循环', mechanismNote: '冷启动阶段必须保证节点落地 IP 先于代理隧道完成解析。', relatedHub: '/kb/dns-ipv6/', relatedArticleSlug: 'mihomo-proxy-server-nameserver-loop-fix' },
  { id: 'JK-SVG-31', domainCode: 'D7', title: 'IPv6 双栈宽带 AAAA 抢先直连与泄漏阻断图', subtitle: '本地运营商 IPv6 正常时浏览器优先直连海外 AAAA 导致分流绕过', mechanismNote: '在无海外 IPv6 出口时需拦截海外 AAAA 或启用 prefer_ipv4。', relatedHub: '/kb/dns-ipv6/', relatedArticleSlug: 'ipv6-dns-leak-aaaa-bypass-prevention' },

  // D8 (3)
  { id: 'JK-SVG-32', domainCode: 'D8', title: 'curl -v --trace-time 四阶段毫秒耗时标尺图', subtitle: '切分 DNS 解析 / TCP 建连 / TLS 握手 / TTFB 首字节四段瓶颈', mechanismNote: '30 秒定位究竟卡在本地解析、入口连接还是远端响应。', relatedHub: '/kb/troubleshoot/', relatedArticleSlug: 'curl-trace-time-four-stage-diagnosis' },
  { id: 'JK-SVG-33', domainCode: 'D8', title: 'Wireshark / tcpdump TUN 虚拟网卡黑洞诊断决策树', subtitle: '沿 应用 → tun0 → 代理进程 → 物理网卡 四检查点核验 SYN/RST', mechanismNote: '实证流量到底在哪一层被丢弃或被防火墙静默重置。', relatedHub: '/kb/troubleshoot/', relatedArticleSlug: 'wireshark-tcpdump-tun-blackhole-debug' },
  { id: 'JK-SVG-34', domainCode: 'D8', title: 'Windows Hyper-V ExcludedPortRange 7890 端口冲突图', subtitle: 'WSL2/Hyper-V 动态保留端口段吞并 7890 导致客户端绑定失败', mechanismNote: '查询 netsh excludedportrange 并将混合端口迁至非保留区。', relatedHub: '/kb/troubleshoot/', relatedArticleSlug: 'windows-hyperv-excluded-port-7890-fix' },
];

export function getDiagramById(id: string): DiagramMeta | undefined {
  return DIAGRAMS.find((d) => d.id === id);
}

export function getDiagramsByDomain(code: string): DiagramMeta[] {
  return DIAGRAMS.filter((d) => d.domainCode === code);
}
