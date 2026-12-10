// 17 bespoke, non-templated SVG technical diagrams: JK-SVG-18 through JK-SVG-34

export function renderSvgPartB(id: string): string | null {
  switch (id) {
    case 'JK-SVG-18':
      return `<svg viewBox="0 0 760 220" role="img" aria-label="Hysteria 2 Brutal 速率控制与端口跳跃时序">
  <rect width="760" height="220" fill="#F8FAFC"/>
  <text x="24" y="28" font-size="13" font-weight="800" fill="#0F172A">Hysteria 2：Brutal 恒速发包 + Port-Hopping UDP 端口跃迁时序</text>
  <line x1="24" y1="68" x2="730" y2="68" stroke="#94A3B8" stroke-width="1.5"/>
  <rect x="40" y="48" width="190" height="38" rx="4" fill="#1D4ED8"/><text x="135" y="71" text-anchor="middle" font-size="11" fill="#FFF">t=0~30s · UDP :20014</text>
  <rect x="260" y="48" width="190" height="38" rx="4" fill="#0F766E"/><text x="355" y="71" text-anchor="middle" font-size="11" fill="#FFF">t=30~60s · UDP :34892</text>
  <rect x="480" y="48" width="190" height="38" rx="4" fill="#4338CA"/><text x="575" y="71" text-anchor="middle" font-size="11" fill="#FFF">t=60~90s · UDP :41105</text>
  <path d="M230 67 H256" stroke="#B45309" stroke-width="2"/><path d="M450 67 H476" stroke="#B45309" stroke-width="2"/>
  <rect x="24" y="114" width="712" height="82" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
  <text x="40" y="138" font-size="12" font-weight="700" fill="#1E3A8A">Brutal 拥塞模型：目标发包率 = 设定带宽 / (1 - 当前丢包率)</text>
  <text x="40" y="160" font-size="11" fill="#334155">1. 若物理上行仅 30Mbps 却填写 up_mbps: 200，将人为制造严重队列拥塞与暴增重传；</text>
  <text x="40" y="180" font-size="11" fill="#334155">2. hop_interval 建议设定为 30s~60s，避开单端口长时间大流量 UDP QoS 限速。</text>
</svg>`;

    case 'JK-SVG-19':
      return `<svg viewBox="0 0 760 205" role="img" aria-label="Shadowsocks-2022 BLAKE3 与时间窗抗重放报文格式">
  <rect width="760" height="205" fill="#0F172A"/>
  <text x="24" y="28" font-size="13" font-weight="700" fill="#93C5FD">Shadowsocks-2022 AEAD 报文头部与 30 秒抗重放窗口</text>
  <rect x="24" y="52" width="130" height="52" fill="#1E293B" stroke="#38BDF8"/><text x="89" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#38BDF8">Salt (16/32B)</text><text x="89" y="92" text-anchor="middle" font-size="10" fill="#CBD5E1">BLAKE3 派生密钥</text>
  <rect x="158" y="52" width="150" height="52" fill="#172554" stroke="#60A5FA"/><text x="233" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">Header Type (1B)</text><text x="233" y="92" text-anchor="middle" font-size="10" fill="#93C5FD">Client/Server 区分</text>
  <rect x="312" y="52" width="210" height="52" fill="#0F292E" stroke="#14B8A6"/><text x="417" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#5EEAD4">Unix Timestamp (8B)</text><text x="417" y="92" text-anchor="middle" font-size="10" fill="#E2E8F0">|本地时钟 - 节点时钟| ≤ 30s</text>
  <rect x="526" y="52" width="210" height="52" fill="#1E293B" stroke="#94A3B8"/><text x="631" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">Padding + Payload</text><text x="631" y="92" text-anchor="middle" font-size="10" fill="#CBD5E1">AES-GCM / ChaCha20 密文</text>
  <text x="24" y="142" font-size="11" fill="#FDE68A">⚠ 时钟偏移超过 30 秒将立即拒收，无硬件 RTC 的开发板或双系统需开启 chrony 校时。</text>
  <text x="24" y="166" font-size="11" fill="#94A3B8">同一 Salt+Timestamp 组合进重放过滤器缓存，彻底拦截历史被动抓包重放探测。</text>
</svg>`;

    case 'JK-SVG-20':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="sing-box 1.12 声明式动作路由管线">
  <rect width="760" height="210" fill="#F8FAFC"/>
  <rect x="20" y="64" width="110" height="52" rx="4" fill="#0D1520"/><text x="75" y="94" text-anchor="middle" font-size="11" fill="#FFF">tun / mixed</text>
  <path d="M130 90 H164" stroke="#1D4ED8" stroke-width="2"/><polygon points="164,85 174,90 164,95" fill="#1D4ED8"/>
  <rect x="174" y="64" width="118" height="52" rx="4" fill="#EFF6FF" stroke="#1D4ED8"/><text x="233" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">action: sniff</text><text x="233" y="103" text-anchor="middle" font-size="10" fill="#475569">提取 TLS SNI/HTTP</text>
  <path d="M292 90 H326" stroke="#1D4ED8" stroke-width="2"/><polygon points="326,85 336,90 326,95" fill="#1D4ED8"/>
  <rect x="336" y="64" width="128" height="52" rx="4" fill="#FFFBEB" stroke="#B45309"/><text x="400" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">hijack-dns</text><text x="400" y="103" text-anchor="middle" font-size="10" fill="#78350F">protocol: dns 拦截</text>
  <path d="M464 90 H498" stroke="#0F766E" stroke-width="2"/><polygon points="498,85 508,90 498,95" fill="#0F766E"/>
  <rect x="508" y="64" width="115" height="52" rx="4" fill="#F0FDFA" stroke="#0F766E"/><text x="565" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">.srs 规则集</text><text x="565" y="103" text-anchor="middle" font-size="10" fill="#334155">二进制树零停顿</text>
  <path d="M623 90 H650" stroke="#0F766E" stroke-width="2"/><polygon points="650,85 660,90 650,95" fill="#0F766E"/>
  <rect x="660" y="64" width="80" height="52" rx="4" fill="#0F766E"/><text x="700" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">outbound</text>
  <text x="20" y="160" font-size="11" fill="#475569">sing-box 1.11+ 已全面弃用 inbound.sniff 与 outbound.domain_strategy，改由路由 actions 数组显式顺序执行。</text>
</svg>`;

    case 'JK-SVG-21':
      return `<svg viewBox="0 0 760 220" role="img" aria-label="直连、公网中转与 IEPL/IPLC 三代路径物理对照">
  <rect width="760" height="220" fill="#F8FAFC"/>
  <text x="22" y="28" font-size="12" font-weight="800" fill="#B91C1C">① 直连线路：本地 → 运营商出口 (GFW 审查/晚高峰拥塞) → 海外落地</text>
  <line x1="30" y1="44" x2="720" y2="44" stroke="#FCA5A5" stroke-width="4" stroke-dasharray="6 4"/>
  <text x="22" y="88" font-size="12" font-weight="800" fill="#B45309">② 公网中转：本地 → 国内 BGP 入口 → 公网国际段 (仍受海缆与 QoS 波动) → 落地</text>
  <line x1="30" y1="104" x2="310" y2="104" stroke="#1D4ED8" stroke-width="4"/>
  <line x1="310" y1="104" x2="720" y2="104" stroke="#F59E0B" stroke-width="4" stroke-dasharray="8 3"/>
  <text x="22" y="148" font-size="12" font-weight="800" fill="#0F766E">③ IEPL / IPLC 二层物理专线（核心 20 家主力架构）：本地 → 国内接入 → 二层专线直通海外</text>
  <rect x="30" y="162" width="180" height="28" rx="4" fill="#1D4ED8"/><text x="120" y="180" text-anchor="middle" font-size="11" fill="#FFF">国内 BGP 入口节点</text>
  <rect x="220" y="162" width="320" height="28" rx="4" fill="#0F766E"/><text x="380" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">二层内网专线过境（不经公网防火墙）</text>
  <rect x="550" y="162" width="170" height="28" rx="4" fill="#0D1520"/><text x="635" y="180" text-anchor="middle" font-size="11" fill="#5EEAD4">原生 / 清洁海外出口</text>
</svg>`;

    case 'JK-SVG-22':
      return `<svg viewBox="0 0 760 215" role="img" aria-label="BGP Anycast 三网就近收敛拓扑">
  <rect width="760" height="215" fill="#F8FAFC"/>
  <rect x="24" y="24" width="150" height="44" rx="4" fill="#1D4ED8"/><text x="99" y="50" text-anchor="middle" font-size="11" fill="#FFF">中国电信 AS4134/4809</text>
  <rect x="24" y="84" width="150" height="44" rx="4" fill="#B45309"/><text x="99" y="110" text-anchor="middle" font-size="11" fill="#FFF">中国联通 AS4837/9929</text>
  <rect x="24" y="144" width="150" height="44" rx="4" fill="#0F766E"/><text x="99" y="170" text-anchor="middle" font-size="11" fill="#FFF">中国移动 AS9808/58453</text>
  <path d="M174 46 L350 96" stroke="#1D4ED8" stroke-width="2"/>
  <path d="M174 106 L350 106" stroke="#B45309" stroke-width="2"/>
  <path d="M174 166 L350 116" stroke="#0F766E" stroke-width="2"/>
  <circle cx="400" cy="106" r="46" fill="#0D1520" stroke="#38BDF8" stroke-width="2"/>
  <text x="400" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">BGP Anycast</text>
  <text x="400" y="120" text-anchor="middle" font-size="10" fill="#5EEAD4">三网最短路径入口</text>
  <path d="M446 106 H550" stroke="#0F766E" stroke-width="3"/><polygon points="550,101 560,106 550,111" fill="#0F766E"/>
  <rect x="560" y="76" width="176" height="60" rx="5" fill="#F0FDFA" stroke="#0F766E"/><text x="648" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">同城 / 最优物理中转</text><text x="648" y="120" text-anchor="middle" font-size="10" fill="#334155">消除跨网南电信北联通绕行</text>
</svg>`;

    case 'JK-SVG-23':
      return `<svg viewBox="0 0 760 220" role="img" aria-label="MTR 报告 ICMP 限速与真实尾部丢包对照">
  <rect width="760" height="220" fill="#F8FAFC"/>
  <text x="24" y="28" font-size="13" font-weight="800" fill="#0F172A">MTR 跳数丢包率科学判读准则</text>
  <!-- Case A: False alarm -->
  <rect x="24" y="44" width="712" height="68" rx="4" fill="#F0FDFA" stroke="#0F766E"/>
  <text x="38" y="66" font-size="12" font-weight="700" fill="#115E59">场景 A（正常 · 控制面限速）：中间跳显示丢包 45%，但末跳目标丢包 0%</text>
  <text x="38" y="88" font-size="11" fill="#334155">Hop1 0% → Hop2 0% → Hop3 (骨干路由器降级ICMP) 45% → Hop4 0% → 末跳 0.0% ✓ 链路健康</text>
  <!-- Case B: Real congestion -->
  <rect x="24" y="126" width="712" height="72" rx="4" fill="#FEF2F2" stroke="#B91C1C"/>
  <text x="38" y="148" font-size="12" font-weight="700" fill="#B91C1C">场景 B（真实故障）：从第 5 跳开始持续丢包并线性传导至最后一跳</text>
  <text x="38" y="170" font-size="11" fill="#7F1D1D">Hop1 0% → Hop4 0% → Hop5 (国际出口拥塞) 18% → Hop6 19% → 末跳 18.5% ✕ 真实链路丢包</text>
</svg>`;

    case 'JK-SVG-24':
      return `<svg viewBox="0 0 760 215" role="img" aria-label="代理规则优先级漏斗与 no-resolve 位置图">
  <rect width="760" height="215" fill="#F8FAFC"/>
  <polygon points="120,30 640,30 580,74 180,74" fill="#0D1520"/>
  <text x="380" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">1. 局域网 / 内网段直连 + PROCESS-NAME 白名单</text>
  <polygon points="180,80 580,80 520,124 240,124" fill="#1D4ED8"/>
  <text x="380" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">2. DOMAIN / RULE-SET (.mrs / .srs 零 DNS 判定)</text>
  <polygon points="240,130 520,130 460,174 300,174" fill="#0F766E"/>
  <text x="380" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">3. GEOIP,CN,DIRECT,no-resolve</text>
  <rect x="290" y="180" width="180" height="24" rx="4" fill="#B45309"/>
  <text x="380" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">4. MATCH 兜底策略组</text>
</svg>`;

    case 'JK-SVG-25':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="Claude Code Codex CLI OAuth 本地回环放行">
  <rect width="760" height="210" fill="#F8FAFC"/>
  <rect x="24" y="64" width="150" height="72" rx="5" fill="#0D1520"/><text x="99" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">Claude Code / Codex</text><text x="99" y="116" text-anchor="middle" font-size="10" fill="#94A3B8">读取 ENV 变量</text>
  <path d="M174 82 H305" stroke="#1D4ED8" stroke-width="2.5"/><polygon points="305,77 315,82 305,87" fill="#1D4ED8"/>
  <path d="M174 118 H305" stroke="#0F766E" stroke-width="2.5"/><polygon points="305,113 315,118 305,123" fill="#0F766E"/>
  <rect x="315" y="48" width="210" height="48" rx="4" fill="#EFF6FF" stroke="#1D4ED8"/><text x="420" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">api.anthropic.com / openai.com</text><text x="420" y="85" text-anchor="middle" font-size="10" fill="#334155">HTTPS_PROXY=http://127.0.0.1:7890</text>
  <rect x="315" y="108" width="210" height="48" rx="4" fill="#F0FDFA" stroke="#0F766E"/><text x="420" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">OAuth 回调 localhost:54321</text><text x="420" y="145" text-anchor="middle" font-size="10" fill="#334155">NO_PROXY=localhost,127.0.0.1,::1</text>
  <rect x="556" y="48" width="180" height="108" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/><text x="646" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">Node.js 24+ 补充：</text><text x="646" y="106" text-anchor="middle" font-size="10" fill="#475569">需 NODE_USE_ENV_PROXY=1</text><text x="646" y="126" text-anchor="middle" font-size="10" fill="#475569">否则原生 fetch 忽略代理</text>
</svg>`;

    case 'JK-SVG-26':
      return `<svg viewBox="0 0 760 215" role="img" aria-label="Docker Daemon 与 BuildKit 容器构建代理隔离图">
  <rect width="760" height="215" fill="#F8FAFC"/>
  <rect x="24" y="26" width="340" height="162" rx="6" fill="#EFF6FF" stroke="#1D4ED8"/><text x="40" y="50" font-size="12" font-weight="800" fill="#1E3A8A">通道 1：Docker Daemon（拉取镜像）</text><text x="40" y="76" font-size="11" fill="#334155">配置位置：systemd override.conf</text><text x="40" y="98" font-size="11" fill="#334155">目标：hub.docker.com / ghcr.io</text><rect x="40" y="118" width="306" height="48" rx="4" fill="#FFFFFF" stroke="#93C5FD"/><text x="193" y="146" text-anchor="middle" font-size="11" fill="#1E3A8A">Daemon 直连宿主机 127.0.0.1:7890</text>
  <rect x="396" y="26" width="340" height="162" rx="6" fill="#F0FDFA" stroke="#0F766E"/><text x="412" y="50" font-size="12" font-weight="800" fill="#115E59">通道 2：BuildKit 构建容器内部</text><text x="412" y="76" font-size="11" fill="#334155">配置位置：--build-arg HTTP_PROXY=...</text><text x="412" y="98" font-size="11" fill="#334155">目标：npm / apt / pip / cargo</text><rect x="412" y="118" width="306" height="48" rx="4" fill="#FFFFFF" stroke="#5EEAD4"/><text x="565" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">禁止填 127.0.0.1（容器自身回环）</text><text x="565" y="156" text-anchor="middle" font-size="10" fill="#334155">改用 host.docker.internal + allow-lan</text>
</svg>`;

    case 'JK-SVG-27':
      return `<svg viewBox="0 0 760 205" role="img" aria-label="MCP Server stdio 与远程 SSE 代理隧道图">
  <rect width="760" height="205" fill="#F8FAFC"/>
  <rect x="24" y="52" width="150" height="96" rx="5" fill="#0D1520"/><text x="99" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">Cursor / Claude</text><text x="99" y="116" text-anchor="middle" font-size="10" fill="#93C5FD">MCP Host</text>
  <path d="M174 74 H310" stroke="#0F766E" stroke-width="2"/><rect x="310" y="52" width="426" height="42" rx="4" fill="#F0FDFA" stroke="#0F766E"/><text x="523" y="77" text-anchor="middle" font-size="11" fill="#115E59">stdio 模式：本机子进程管道 stdin/stdout（零网络代理介入）</text>
  <path d="M174 126 H310" stroke="#1D4ED8" stroke-width="2"/><rect x="310" y="106" width="210" height="42" rx="4" fill="#EFF6FF" stroke="#1D4ED8"/><text x="415" y="131" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">SSE / Streamable HTTP</text>
  <path d="M520 127 H564" stroke="#1D4ED8" stroke-width="2"/><polygon points="564,122 574,127 564,132" fill="#1D4ED8"/>
  <rect x="574" y="106" width="162" height="42" rx="4" fill="#1D4ED8"/><text x="655" y="131" text-anchor="middle" font-size="11" fill="#FFF">远程 MCP 工具端点</text>
</svg>`;

    case 'JK-SVG-28':
      return `<svg viewBox="0 0 760 205" role="img" aria-label="AI SSE 流式长连接防断链时序">
  <rect width="760" height="205" fill="#0F172A"/>
  <text x="24" y="28" font-size="13" font-weight="700" fill="#93C5FD">SSE 流式输出长推理阶段保活时序（防 30 秒空闲掐断）</text>
  <line x1="80" y1="54" x2="80" y2="180" stroke="#60A5FA" stroke-width="2"/><text x="80" y="46" text-anchor="middle" font-size="11" fill="#FFF">IDE / CLI</text>
  <line x1="380" y1="54" x2="380" y2="180" stroke="#14B8A6" stroke-width="2"/><text x="380" y="46" text-anchor="middle" font-size="11" fill="#5EEAD4">代理通道</text>
  <line x1="660" y1="54" x2="660" y2="180" stroke="#F59E0B" stroke-width="2"/><text x="660" y="46" text-anchor="middle" font-size="11" fill="#FDE68A">模型 API</text>
  <path d="M80 76 H660" stroke="#60A5FA" stroke-width="2"/><text x="380" y="70" text-anchor="middle" font-size="10" fill="#CBD5E1">POST /v1/messages (stream: true)</text>
  <path d="M660 110 H80" stroke="#14B8A6" stroke-width="2" stroke-dasharray="4 3"/><text x="380" y="104" text-anchor="middle" font-size="10" fill="#5EEAD4">: ping / keep-alive 注释帧 (每 15s 维持活跃)</text>
  <path d="M660 148 H80" stroke="#FDE68A" stroke-width="2"/><text x="380" y="142" text-anchor="middle" font-size="10" fill="#FDE68A">data: {"delta": "..."} 连续流式分块到达</text>
</svg>`;

    case 'JK-SVG-29':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="Fake-IP 198.18.0.0/16 内存映射池生命周期">
  <rect width="760" height="210" fill="#F8FAFC"/>
  <rect x="24" y="42" width="146" height="54" rx="4" fill="#0D1520"/><text x="97" y="66" text-anchor="middle" font-size="11" fill="#FFF">浏览器查 github.com</text><text x="97" y="84" text-anchor="middle" font-size="10" fill="#94A3B8">本地请求 A 记录</text>
  <path d="M170 69 H214" stroke="#1D4ED8" stroke-width="2"/><polygon points="214,64 224,69 214,74" fill="#1D4ED8"/>
  <rect x="224" y="38" width="210" height="62" rx="4" fill="#EFF6FF" stroke="#1D4ED8"/><text x="329" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">Fake-IP 池秒返 198.18.0.42</text><text x="329" y="82" text-anchor="middle" font-size="10" fill="#334155">内存双向表: .0.42 ↔ github.com</text>
  <path d="M434 69 H478" stroke="#0F766E" stroke-width="2"/><polygon points="478,64 488,69 478,74" fill="#0F766E"/>
  <rect x="488" y="38" width="248" height="62" rx="4" fill="#F0FDFA" stroke="#0F766E"/><text x="612" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">内核反查真域名直交远端</text><text x="612" y="82" text-anchor="middle" font-size="10" fill="#334155">零本地远程 DNS 阻塞 · 需排除内网/STUN</text>
  <rect x="24" y="128" width="712" height="58" rx="4" fill="#FFFBEB" stroke="#F59E0B"/><text x="40" y="152" font-size="11" font-weight="700" fill="#92400E">异常处理：关闭代理后若浏览器仍缓存 198.18.x.x，必须执行 ipconfig /flushdns 或重启网络清理</text><text x="40" y="172" font-size="11" fill="#78350F">M3U8、游戏服务器与企业内网后缀应写入 fake-ip-filter。</text>
</svg>`;

    case 'JK-SVG-30':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="proxy-server-nameserver 防解析死锁架构图">
  <rect width="760" height="210" fill="#F8FAFC"/>
  <rect x="24" y="36" width="320" height="140" rx="6" fill="#FEF2F2" stroke="#FCA5A5"/>
  <text x="40" y="60" font-size="12" font-weight="800" fill="#B91C1C">死锁误区：节点域名反走代理隧道解析</text>
  <text x="40" y="88" font-size="11" fill="#7F1D1D">1. 准备连接 node.airport.com</text>
  <text x="40" y="112" font-size="11" fill="#7F1D1D">2. 尝试通过代理隧道查其 IP</text>
  <text x="40" y="136" font-size="11" fill="#7F1D1D">3. 隧道尚未建立 → 永久超时死循环</text>
  <rect x="392" y="36" width="344" height="140" rx="6" fill="#F0FDFA" stroke="#0F766E"/>
  <text x="408" y="60" font-size="12" font-weight="800" fill="#115E59">正确分层：proxy-server-nameserver</text>
  <text x="408" y="88" font-size="11" fill="#0F766E">1. 节点自身域名 → 走直连加密 DoH (223.5.5.5)</text>
  <text x="408" y="112" font-size="11" fill="#0F766E">2. 拿到节点入口 IP → 建立 IEPL/VLESS 隧道</text>
  <text x="408" y="136" font-size="11" fill="#0F766E">3. 其余海外域名 → 安全由隧道远端解析</text>
</svg>`;

    case 'JK-SVG-31':
      return `<svg viewBox="0 0 760 205" role="img" aria-label="IPv6 双栈宽带 AAAA 泄漏封堵流程">
  <rect width="760" height="205" fill="#F8FAFC"/>
  <rect x="24" y="42" width="168" height="50" rx="4" fill="#0D1520"/><text x="108" y="71" text-anchor="middle" font-size="11" fill="#FFF">双栈主机请求目标站</text>
  <path d="M192 67 H252" stroke="#B91C1C" stroke-width="2"/><polygon points="252,62 262,67 252,72" fill="#B91C1C"/>
  <rect x="262" y="42" width="210" height="50" rx="4" fill="#FEF2F2" stroke="#B91C1C"/><text x="367" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#B91C1C">同时返回 A 与 AAAA 记录</text><text x="367" y="81" text-anchor="middle" font-size="10" fill="#7F1D1D">若代理未接管 IPv6 将直出泄漏</text>
  <path d="M472 67 H532" stroke="#0F766E" stroke-width="2"/><polygon points="532,62 542,67 532,72" fill="#0F766E"/>
  <rect x="542" y="42" width="194" height="50" rx="4" fill="#F0FDFA" stroke="#0F766E"/><text x="639" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">双保险防泄漏</text><text x="639" y="81" text-anchor="middle" font-size="10" fill="#334155">ipv6: false + 拦截非CN AAAA</text>
  <text x="24" y="140" font-size="11" fill="#475569">针对机场节点仅支持 IPv4 出口的场景，必须关闭隧道 IPv6 或启用 domain_strategy: prefer_ipv4。</text>
</svg>`;

    case 'JK-SVG-32':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="curl --trace-time 四阶段耗时分解标尺">
  <rect width="760" height="210" fill="#0F172A"/>
  <text x="24" y="28" font-size="13" font-weight="700" fill="#5EEAD4">curl -w 分段耗时标尺：30 秒锁定代理卡点阶段</text>
  <rect x="24" y="60" width="150" height="44" fill="#1D4ED8"/><text x="99" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">time_namelookup</text>
  <rect x="178" y="60" width="160" height="44" fill="#0F766E"/><text x="258" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">time_connect (TCP)</text>
  <rect x="342" y="60" width="190" height="44" fill="#4338CA"/><text x="437" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">time_appconnect (TLS)</text>
  <rect x="536" y="60" width="200" height="44" fill="#B45309"/><text x="636" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">time_starttransfer (TTFB)</text>
  <text x="99" y="132" text-anchor="middle" font-size="10" fill="#93C5FD">异常 → 查本地 DNS</text>
  <text x="258" y="132" text-anchor="middle" font-size="10" fill="#5EEAD4">异常 → 入口不通/端口错</text>
  <text x="437" y="132" text-anchor="middle" font-size="10" fill="#C7D2FE">异常 → 系统时钟/SNI/证书</text>
  <text x="636" y="132" text-anchor="middle" font-size="10" fill="#FDE68A">异常 → 远端落地负载</text>
  <text x="24" y="176" font-size="11" fill="#CBD5E1">命令示例：curl -x http://127.0.0.1:7890 -o /dev/null -s -w "dns:%{time_namelookup} tcp:%{time_connect} tls:%{time_appconnect}\n" URL</text>
</svg>`;

    case 'JK-SVG-33':
      return `<svg viewBox="0 0 760 215" role="img" aria-label="tcpdump TUN 虚拟网卡黑洞诊断决策树">
  <rect width="760" height="215" fill="#F8FAFC"/>
  <rect x="24" y="34" width="150" height="44" rx="4" fill="#0D1520"/><text x="99" y="60" text-anchor="middle" font-size="11" fill="#FFF">1. 抓包 tun0 接口</text>
  <path d="M174 56 H226" stroke="#1D4ED8" stroke-width="2"/><polygon points="226,51 236,56 226,61" fill="#1D4ED8"/>
  <rect x="236" y="34" width="190" height="44" rx="4" fill="#EFF6FF" stroke="#1D4ED8"/><text x="331" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">能看到目标 SYN 包吗？</text>
  <path d="M426 56 H490" stroke="#0F766E" stroke-width="2"/><polygon points="490,51 500,56 490,61" fill="#0F766E"/>
  <text x="460" y="48" font-size="10" fill="#0F766E">YES</text>
  <rect x="500" y="34" width="236" height="44" rx="4" fill="#F0FDFA" stroke="#0F766E"/><text x="618" y="60" text-anchor="middle" font-size="11" fill="#115E59">2. 检查物理网卡代理出站回包</text>
  <path d="M331 78 V136 H490" stroke="#B91C1C" stroke-width="2" fill="none"/><polygon points="490,131 500,136 490,141" fill="#B91C1C"/>
  <text x="410" y="128" font-size="10" fill="#B91C1C">NO (无流量入 tun0)</text>
  <rect x="500" y="114" width="236" height="48" rx="4" fill="#FEF2F2" stroke="#B91C1C"/><text x="618" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#B91C1C">系统路由表未指向 TUN</text><text x="618" y="152" text-anchor="middle" font-size="10" fill="#7F1D1D">排查 ip rule / 杀软驱动 / VPN 冲突</text>
</svg>`;

    case 'JK-SVG-34':
      return `<svg viewBox="0 0 760 205" role="img" aria-label="Windows Hyper-V ExcludedPortRange 7890 端口冲突">
  <rect width="760" height="205" fill="#F8FAFC"/>
  <text x="24" y="28" font-size="13" font-weight="800" fill="#0F172A">Windows 端口保留冲突：bind: An attempt was made to access a socket...</text>
  <rect x="24" y="54" width="712" height="36" rx="4" fill="#E2E8F0"/>
  <rect x="260" y="54" width="210" height="36" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.5"/>
  <text x="365" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#B91C1C">Hyper-V 动态保留段 (含 7890)</text>
  <rect x="540" y="54" width="140" height="36" fill="#DCFCE7" stroke="#0F766E" stroke-width="1.5"/>
  <text x="610" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">安全避让: 17890 / 27890</text>
  <rect x="24" y="114" width="712" height="68" rx="4" fill="#FFFFFF" stroke="#CBD5E1"/>
  <text x="38" y="138" font-size="11" font-weight="700" fill="#0F172A">验证命令：netsh interface ipv4 show excludedportrange protocol=tcp</text>
  <text x="38" y="160" font-size="11" fill="#334155">重启 WinNAT 或在客户端将 mixed-port 从 7890 迁移至未落入保留区的高位端口即可立刻恢复。</text>
</svg>`;

    default:
      return null;
  }
}
