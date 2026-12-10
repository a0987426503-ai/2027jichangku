// 17 bespoke, non-templated SVG technical diagrams: JK-SVG-01 through JK-SVG-17

export function renderSvgPartA(id: string): string | null {
  switch (id) {
    case 'JK-SVG-01':
      return `<svg viewBox="0 0 760 220" role="img" aria-label="61款核心套餐周期分布结构图">
  <rect width="760" height="220" fill="#F8FAFC"/>
  <text x="24" y="30" font-size="14" font-weight="800" fill="#0F172A">核心 61 款套餐计费周期比例与月重置口径结构</text>
  <rect x="24" y="54" width="618" height="44" rx="4" fill="#0F766E"/>
  <text x="333" y="81" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">monthly_reset（按月重置：53 款 · 86.9%）</text>
  <rect x="646" y="54" width="24" height="44" rx="3" fill="#B45309"/>
  <rect x="674" y="54" width="62" height="44" rx="4" fill="#1D4ED8"/>
  <text x="705" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">6款</text>
  <!-- Callout lines -->
  <line x1="658" y1="98" x2="658" y2="132" stroke="#B45309" stroke-width="2"/>
  <rect x="440" y="132" width="296" height="66" rx="4" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="452" y="154" font-size="12" font-weight="700" fill="#92400E">annual_total 整年总量：仅 2 款（3.3%）</text>
  <text x="452" y="174" font-size="11" fill="#78350F">灵动云 ¥99/70GB年 · 暮光加速 ¥109/70GB年</text>
  <text x="452" y="190" font-size="11" fill="#78350F">全年共享 70GB（折合约 5.83GB/月）</text>
  <rect x="24" y="122" width="195" height="76" rx="4" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.2"/>
  <text x="36" y="144" font-size="12" font-weight="700" fill="#115E59">月付主力 + 月重置年付</text>
  <text x="36" y="164" font-size="11" fill="#334155">含环球梯 ¥96/60GB月等 13 款年包</text>
  <text x="36" y="182" font-size="11" fill="#334155">以及闪跃 4 档全 1× 倍率官方套餐</text>
  <rect x="232" y="122" width="195" height="76" rx="4" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.2"/>
  <text x="244" y="144" font-size="12" font-weight="700" fill="#1E3A8A">lifetime_quota 不限时：6 款</text>
  <text x="244" y="164" font-size="11" fill="#334155">隐形人 / 飞V / 灵动云 / 梯子云</text>
  <text x="244" y="182" font-size="11" fill="#334155">暮光加速 / 浪网（适合备线兜底）</text>
</svg>`;

    case 'JK-SVG-02':
      return `<svg viewBox="0 0 760 230" role="img" aria-label="每月重置与整年总量累积流量对比曲线">
  <rect width="760" height="230" fill="#F8FAFC"/>
  <line x1="70" y1="30" x2="70" y2="185" stroke="#475569" stroke-width="1.5"/>
  <line x1="70" y1="185" x2="720" y2="185" stroke="#475569" stroke-width="1.5"/>
  <!-- Grid & Y labels -->
  <line x1="70" y1="145" x2="720" y2="145" stroke="#E2E8F0" stroke-dasharray="4 4"/>
  <line x1="70" y1="100" x2="720" y2="100" stroke="#E2E8F0" stroke-dasharray="4 4"/>
  <line x1="70" y1="55" x2="720" y2="55" stroke="#E2E8F0" stroke-dasharray="4 4"/>
  <text x="62" y="188" text-anchor="end" font-size="11" fill="#64748B">0GB</text>
  <text x="62" y="148" text-anchor="end" font-size="11" fill="#64748B">70GB</text>
  <text x="62" y="103" text-anchor="end" font-size="11" fill="#64748B">360GB</text>
  <text x="62" y="58" text-anchor="end" font-size="11" fill="#64748B">720GB</text>
  <!-- Step curve monthly_reset 60GB*12 = 720GB -->
  <polyline points="70,175 124,175 124,164 178,164 178,153 232,153 232,142 286,142 286,131 340,131 340,120 394,120 394,109 448,109 448,98 502,98 502,87 556,87 556,76 610,76 610,65 664,65 664,55 710,55" fill="none" stroke="#0F766E" stroke-width="3"/>
  <!-- Flat annual_total 70GB cap -->
  <line x1="70" y1="145" x2="710" y2="145" stroke="#B45309" stroke-width="3" stroke-dasharray="8 4"/>
  <text x="100" y="34" font-size="12" font-weight="700" fill="#0F766E">monthly_reset (60GB/月 × 12 = 720GB 累计可用)</text>
  <text x="380" y="136" font-size="12" font-weight="700" fill="#B45309">annual_total 上限锁死 70GB/年 (月均 5.83GB)</text>
  <text x="70" y="206" font-size="11" fill="#475569">M1</text><text x="232" y="206" font-size="11" fill="#475569">M4</text><text x="394" y="206" font-size="11" fill="#475569">M7</text><text x="556" y="206" font-size="11" fill="#475569">M10</text><text x="690" y="206" font-size="11" fill="#475569">M12</text>
</svg>`;

    case 'JK-SVG-03':
      return `<svg viewBox="0 0 760 220" role="img" aria-label="节点倍率账面流量扣减斜率对照">
  <rect width="760" height="220" fill="#F8FAFC"/>
  <line x1="65" y1="28" x2="65" y2="180" stroke="#334155" stroke-width="1.5"/>
  <line x1="65" y1="180" x2="540" y2="180" stroke="#334155" stroke-width="1.5"/>
  <text x="65" y="198" font-size="11" fill="#475569">实际下载 0GB</text>
  <text x="280" y="198" font-size="11" fill="#475569">50GB 实际传输</text>
  <text x="485" y="198" font-size="11" fill="#475569">100GB 实际传输</text>
  <text x="56" y="45" text-anchor="end" font-size="11" fill="#475569">300GB</text>
  <text x="56" y="110" text-anchor="end" font-size="11" fill="#475569">150GB</text>
  <!-- 3x line -->
  <line x1="65" y1="180" x2="520" y2="35" stroke="#B91C1C" stroke-width="2.5"/>
  <!-- 2x line -->
  <line x1="65" y1="180" x2="520" y2="83" stroke="#B45309" stroke-width="2.5"/>
  <!-- 1x line -->
  <line x1="65" y1="180" x2="520" y2="132" stroke="#0F766E" stroke-width="3"/>
  <rect x="545" y="34" width="195" height="142" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
  <text x="560" y="58" font-size="12" font-weight="800" fill="#B91C1C">3× 倍率：消耗 300GB</text>
  <text x="560" y="75" font-size="11" fill="#64748B">实际 100GB 传输触发 3 倍扣减</text>
  <text x="560" y="102" font-size="12" font-weight="800" fill="#B45309">2× 倍率：消耗 200GB</text>
  <text x="560" y="119" font-size="11" fill="#64748B">单 GB 有效成本翻倍</text>
  <text x="560" y="146" font-size="12" font-weight="800" fill="#0F766E">1× 全节点：严格 100GB</text>
  <text x="560" y="163" font-size="11" fill="#64748B">闪跃官网 4 档标明全 1× 倍率</text>
</svg>`;

    case 'JK-SVG-04':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="主力月付与不限时备线双活容灾swimlane图">
  <rect width="760" height="210" fill="#F8FAFC"/>
  <rect x="20" y="24" width="720" height="72" rx="6" fill="#EFF6FF" stroke="#93C5FD"/>
  <text x="34" y="47" font-size="12" font-weight="800" fill="#1E3A8A">主力通道：月付 IEPL / IPLC（如环球梯 ¥19 或 闪跃 Flicker ¥24）</text>
  <rect x="34" y="58" width="150" height="26" rx="4" fill="#1D4ED8"/><text x="109" y="75" text-anchor="middle" font-size="11" fill="#FFF">日常高频研发与影音</text>
  <path d="M188 71 H250" stroke="#1D4ED8" stroke-width="2"/><polygon points="250,66 260,71 250,76" fill="#1D4ED8"/>
  <rect x="262" y="58" width="185" height="26" rx="4" fill="#FFFFFF" stroke="#1D4ED8"/><text x="354" y="75" text-anchor="middle" font-size="11" fill="#1E3A8A">url-test / fallback 探活</text>
  <path d="M450 71 H512" stroke="#0F766E" stroke-width="2"/><polygon points="512,66 522,71 512,76" fill="#0F766E"/>
  <rect x="524" y="58" width="198" height="26" rx="4" fill="#0F766E"/><text x="623" y="75" text-anchor="middle" font-size="11" fill="#FFF">健康期 100% 走主力月付</text>
  <!-- Backup lane -->
  <rect x="20" y="114" width="720" height="72" rx="6" fill="#FFFBEB" stroke="#FCD34D"/>
  <text x="34" y="137" font-size="12" font-weight="800" fill="#92400E">容灾通道：不限时流量包（隐形人 ¥229 / 飞V ¥189 / 梯子云 ¥169 等）</text>
  <path d="M354 84 V142 H512" stroke="#B45309" stroke-width="2" stroke-dasharray="5 3" fill="none"/><polygon points="512,137 522,142 512,147" fill="#B45309"/>
  <text x="366" y="110" font-size="11" font-weight="700" fill="#B45309">主线波动超时 → 自动回落</text>
  <rect x="524" y="148" width="198" height="26" rx="4" fill="#B45309"/><text x="623" y="165" text-anchor="middle" font-size="11" fill="#FFF">零月租待命 · 按实际字节扣减</text>
</svg>`;

    case 'JK-SVG-05':
      return `<svg viewBox="0 0 760 220" role="img" aria-label="Linux nftables TProxy 钩子链流量路径">
  <rect width="760" height="220" fill="#0F172A"/>
  <text x="22" y="28" font-size="13" font-weight="700" fill="#93C5FD">Linux Netfilter inet 表：nftables TProxy + ip rule table 100</text>
  <rect x="22" y="54" width="120" height="46" rx="4" fill="#1E293B" stroke="#38BDF8"/><text x="82" y="81" text-anchor="middle" font-size="12" fill="#F8FAFC">物理网卡入站</text>
  <path d="M142 77 H178" stroke="#38BDF8" stroke-width="2"/><polygon points="178,72 188,77 178,82" fill="#38BDF8"/>
  <rect x="188" y="48" width="160" height="58" rx="4" fill="#172554" stroke="#60A5FA"/><text x="268" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">prerouting (mangle)</text><text x="268" y="92" text-anchor="middle" font-size="10" fill="#93C5FD">tproxy to :7893 mark 1</text>
  <path d="M348 77 H386" stroke="#60A5FA" stroke-width="2"/><polygon points="386,72 396,77 386,82" fill="#60A5FA"/>
  <rect x="396" y="48" width="155" height="58" rx="4" fill="#0F292E" stroke="#14B8A6"/><text x="473" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">ip rule fwmark 1</text><text x="473" y="92" text-anchor="middle" font-size="10" fill="#5EEAD4">lookup 100 (local 0.0.0.0/0)</text>
  <path d="M551 77 H589" stroke="#14B8A6" stroke-width="2"/><polygon points="589,72 599,77 589,82" fill="#14B8A6"/>
  <rect x="599" y="48" width="138" height="58" rx="4" fill="#1E293B" stroke="#14B8A6"/><text x="668" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#5EEAD4">mihomo / sing-box</text><text x="668" y="92" text-anchor="middle" font-size="10" fill="#E2E8F0">IP_TRANSPARENT 接管</text>
  <!-- Output reroute loop -->
  <rect x="188" y="138" width="220" height="56" rx="4" fill="#1E293B" stroke="#F59E0B"/><text x="298" y="161" text-anchor="middle" font-size="12" font-weight="700" fill="#FDE68A">本机进程 output 链打标</text><text x="298" y="180" text-anchor="middle" font-size="10" fill="#CBD5E1">排除 gid/uid 与 so-mark 255 防死循环</text>
  <path d="M408 166 H473 V106" stroke="#F59E0B" stroke-width="2" fill="none"/><polygon points="468,116 473,106 478,116" fill="#F59E0B"/>
</svg>`;

    case 'JK-SVG-06':
      return `<svg viewBox="0 0 760 215" role="img" aria-label="systemd cgroup v2 进程级分流打标图">
  <rect width="760" height="215" fill="#F8FAFC"/>
  <rect x="24" y="24" width="160" height="166" rx="6" fill="#0D1520"/><text x="104" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">/sys/fs/cgroup</text>
  <rect x="38" y="66" width="132" height="42" rx="4" fill="#172554" stroke="#3B82F6"/><text x="104" y="91" text-anchor="middle" font-size="11" fill="#93C5FD">ai-agent.slice</text>
  <rect x="38" y="124" width="132" height="42" rx="4" fill="#1E293B" stroke="#64748B"/><text x="104" y="149" text-anchor="middle" font-size="11" fill="#CBD5E1">system.slice (直连)</text>
  <path d="M170 87 H250" stroke="#1D4ED8" stroke-width="2.5"/><polygon points="250,82 260,87 250,92" fill="#1D4ED8"/>
  <path d="M170 145 H250" stroke="#64748B" stroke-width="2"/><polygon points="250,140 260,145 250,150" fill="#64748B"/>
  <rect x="262" y="54" width="215" height="58" rx="5" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.5"/>
  <text x="370" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#1E3A8A">nftables socket cgroupv2</text>
  <text x="370" y="98" text-anchor="middle" font-size="10" fill="#334155">meta cgroupv2 level 1 "ai-agent.slice"</text>
  <rect x="262" y="128" width="215" height="42" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
  <text x="370" y="153" text-anchor="middle" font-size="11" fill="#475569">不打标 → 直接走物理默认网关</text>
  <path d="M477 83 H545" stroke="#0F766E" stroke-width="2.5"/><polygon points="545,78 555,83 545,88" fill="#0F766E"/>
  <rect x="556" y="54" width="180" height="58" rx="5" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
  <text x="646" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">代理出站通道</text>
  <text x="646" y="98" text-anchor="middle" font-size="10" fill="#0F766E">零全局劫持 · 精确进程隔离</text>
</svg>`;

    case 'JK-SVG-07':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="systemd-resolved 53端口冲突与解耦前后对照">
  <rect width="760" height="210" fill="#F8FAFC"/>
  <rect x="20" y="20" width="345" height="170" rx="6" fill="#FEF2F2" stroke="#FCA5A5"/>
  <text x="34" y="44" font-size="12" font-weight="800" fill="#B91C1C">冲突态：127.0.0.53:53 与 0.0.0.0:53 互斥</text>
  <rect x="38" y="64" width="140" height="40" rx="4" fill="#FFF" stroke="#DC2626"/><text x="108" y="88" text-anchor="middle" font-size="11" fill="#991B1B">systemd-resolved</text>
  <rect x="205" y="64" width="140" height="40" rx="4" fill="#FFF" stroke="#DC2626"/><text x="275" y="88" text-anchor="middle" font-size="11" fill="#991B1B">sing-box / mihomo</text>
  <text x="192" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#B91C1C">listen udp :53 → address already in use</text>
  <rect x="395" y="20" width="345" height="170" rx="6" fill="#F0FDFA" stroke="#5EEAD4"/>
  <text x="409" y="44" font-size="12" font-weight="800" fill="#115E59">解耦态：DNSStubListener=no</text>
  <rect x="415" y="64" width="135" height="40" rx="4" fill="#0F766E"/><text x="482" y="88" text-anchor="middle" font-size="11" fill="#FFF">代理核心独占 :53</text>
  <path d="M550 84 H590" stroke="#0F766E" stroke-width="2"/><polygon points="590,79 600,84 590,89" fill="#0F766E"/>
  <rect x="600" y="64" width="122" height="40" rx="4" fill="#FFF" stroke="#0F766E"/><text x="661" y="88" text-anchor="middle" font-size="11" fill="#115E59">/etc/resolv.conf</text>
  <text x="568" y="138" text-anchor="middle" font-size="11" fill="#115E59">nameserver 127.0.0.1（本地查询直通分流）</text>
</svg>`;

    case 'JK-SVG-08':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="Linux ip netns 网络命名空间与 veth 代理沙盒">
  <rect width="760" height="210" fill="#F8FAFC"/>
  <rect x="20" y="22" width="310" height="166" rx="6" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.5"/>
  <text x="36" y="46" font-size="12" font-weight="800" fill="#1E3A8A">Namespace: proxy-box (独立沙盒)</text>
  <rect x="44" y="66" width="120" height="44" rx="4" fill="#FFFFFF" stroke="#3B82F6"/><text x="104" y="92" text-anchor="middle" font-size="11" fill="#0F172A">受控 CLI 进程</text>
  <rect x="190" y="66" width="120" height="44" rx="4" fill="#1D4ED8"/><text x="250" y="92" text-anchor="middle" font-size="11" fill="#FFFFFF">veth-box (10.200.1.2)</text>
  <text x="175" y="148" text-anchor="middle" font-size="11" fill="#1E3A8A">默认路由指向 10.200.1.1</text>
  <!-- veth link -->
  <line x1="330" y1="88" x2="430" y2="88" stroke="#0F766E" stroke-width="3" stroke-dasharray="6 3"/>
  <text x="380" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E">虚拟网线</text>
  <rect x="430" y="22" width="310" height="166" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.5"/>
  <text x="446" y="46" font-size="12" font-weight="800" fill="#0F172A">Root Namespace (宿主机原生)</text>
  <rect x="450" y="66" width="126" height="44" rx="4" fill="#F0FDFA" stroke="#0F766E"/><text x="513" y="92" text-anchor="middle" font-size="11" fill="#115E59">veth-host (.1.1)</text>
  <rect x="598" y="66" width="124" height="44" rx="4" fill="#0D1520"/><text x="660" y="92" text-anchor="middle" font-size="11" fill="#5EEAD4">TProxy / TUN</text>
  <text x="585" y="148" text-anchor="middle" font-size="11" fill="#475569">宿主机其余程序保持原生直连不变</text>
</svg>`;

    case 'JK-SVG-09':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="NetworkManager DHCP 续租与 TUN 路由优先级竞争图">
  <rect width="760" height="210" fill="#F8FAFC"/>
  <text x="24" y="28" font-size="13" font-weight="800" fill="#0F172A">路由表 Metric 优先级防抢占时序</text>
  <rect x="24" y="50" width="210" height="46" rx="4" fill="#FFFFFF" stroke="#64748B"/><text x="129" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">wlan0 DHCP 续租触发</text><text x="129" y="86" text-anchor="middle" font-size="10" fill="#64748B">写入 default metric 600</text>
  <path d="M234 73 H282" stroke="#1D4ED8" stroke-width="2"/><polygon points="282,68 292,73 282,78" fill="#1D4ED8"/>
  <rect x="292" y="50" width="210" height="46" rx="4" fill="#EFF6FF" stroke="#1D4ED8"/><text x="397" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">NM Dispatcher Hook</text><text x="397" y="86" text-anchor="middle" font-size="10" fill="#1D4ED8">校验 utun0 0.0.0.0/1 &amp; 128.0.0.0/1</text>
  <path d="M502 73 H550" stroke="#0F766E" stroke-width="2"/><polygon points="550,68 560,73 550,78" fill="#0F766E"/>
  <rect x="560" y="50" width="176" height="46" rx="4" fill="#0F766E"/><text x="648" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">最严掩码优先匹配</text><text x="648" y="86" text-anchor="middle" font-size="10" fill="#CCFBF1">/1 掩码永久压制 /0</text>
  <rect x="24" y="122" width="712" height="62" rx="4" fill="#F1F5F9" stroke="#CBD5E1"/>
  <text x="38" y="146" font-size="11" font-weight="700" fill="#0F172A">关键配置：strict-route: true + ipv4.route-metric 调整 + NM unmanaged 声明 utun</text>
  <text x="38" y="166" font-size="11" fill="#475569">防止 NetworkManager 将虚拟网卡识别为常规可覆盖连接而下发冲突 DNS 或默认网关。</text>
</svg>`;

    case 'JK-SVG-10':
      return `<svg viewBox="0 0 760 220" role="img" aria-label="OpenWrt 单臂旁路由双跳绕行与优化路径对照">
  <rect width="760" height="220" fill="#F8FAFC"/>
  <rect x="24" y="34" width="110" height="46" rx="4" fill="#0D1520"/><text x="79" y="61" text-anchor="middle" font-size="12" fill="#FFF">终端设备</text>
  <rect x="320" y="34" width="120" height="46" rx="4" fill="#1D4ED8"/><text x="380" y="61" text-anchor="middle" font-size="12" fill="#FFF">OpenWrt 旁路由</text>
  <rect x="616" y="34" width="120" height="46" rx="4" fill="#334155"/><text x="676" y="61" text-anchor="middle" font-size="12" fill="#FFF">光猫 / 主路由</text>
  <!-- Outbound -->
  <path d="M134 50 H320" stroke="#1D4ED8" stroke-width="2"/><polygon points="312,45 320,50 312,55" fill="#1D4ED8"/>
  <path d="M440 50 H616" stroke="#1D4ED8" stroke-width="2"/><polygon points="608,45 616,50 608,55" fill="#1D4ED8"/>
  <text x="225" y="42" text-anchor="middle" font-size="10" fill="#1D4ED8">1. GW=旁路由</text>
  <!-- Return unoptimized vs MASQ -->
  <path d="M616 70 Q380 140 134 70" stroke="#B91C1C" stroke-width="2" stroke-dasharray="5 3" fill="none"/>
  <text x="380" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#B91C1C">未开 SNAT/MASQ：主路由直返终端引发非对称路由丢包</text>
  <rect x="24" y="148" width="712" height="50" rx="4" fill="#F0FDFA" stroke="#0F766E"/>
  <text x="38" y="170" font-size="11" font-weight="700" fill="#115E59">推荐工程修正：旁路由 LAN 口启用伪装（MASQUERADE）或关闭主路由 ICMP 重定向</text>
  <text x="38" y="187" font-size="11" fill="#334155">确保去程与回程均经由旁路由同一点完成 conntrack 状态追踪，消除国内大站半开卡顿。</text>
</svg>`;

    case 'JK-SVG-11':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="Flow Offloading 硬件加速旁路 TProxy 内核断点图">
  <rect width="760" height="210" fill="#F8FAFC"/>
  <rect x="24" y="48" width="120" height="44" rx="4" fill="#334155"/><text x="84" y="74" text-anchor="middle" font-size="12" fill="#FFF">首包 SYN</text>
  <path d="M144 70 H195" stroke="#334155" stroke-width="2"/><polygon points="195,65 205,70 195,75" fill="#334155"/>
  <rect x="205" y="48" width="150" height="44" rx="4" fill="#EFF6FF" stroke="#1D4ED8"/><text x="280" y="74" text-anchor="middle" font-size="12" fill="#1E3A8A">nftables flowtable</text>
  <path d="M355 70 H425" stroke="#B91C1C" stroke-width="2.5"/><polygon points="425,65 435,70 425,75" fill="#B91C1C"/>
  <rect x="435" y="42" width="295" height="56" rx="4" fill="#FEF2F2" stroke="#B91C1C" stroke-width="1.5"/>
  <text x="582" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="#B91C1C">后续报文直接走硬件快转捷径</text>
  <text x="582" y="84" text-anchor="middle" font-size="10" fill="#991B1B">完全绕过 prerouting mangle → 透明代理规则彻底失效</text>
  <rect x="24" y="130" width="706" height="54" rx="4" fill="#F0FDFA" stroke="#0F766E"/>
  <text x="38" y="153" font-size="12" font-weight="700" fill="#115E59">修复策略：在 firewall4 关闭 flow_offloading 或仅对非代理直连网段触发 offload</text>
  <text x="38" y="172" font-size="11" fill="#334155">尤其在使用 HomeProxy / OpenClash TProxy 时禁止开启全量硬件加速。</text>
</svg>`;

    case 'JK-SVG-12':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="OpenWrt mwan3 多线双拨节点固定绑定拓扑">
  <rect width="760" height="210" fill="#F8FAFC"/>
  <rect x="24" y="54" width="140" height="90" rx="5" fill="#0D1520"/><text x="94" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">OpenWrt 代理核心</text><text x="94" y="114" text-anchor="middle" font-size="10" fill="#94A3B8">出站打标 fwmark</text>
  <path d="M164 78 H260" stroke="#1D4ED8" stroke-width="2.5"/><polygon points="260,73 270,78 260,83" fill="#1D4ED8"/>
  <path d="M164 122 H260" stroke="#0F766E" stroke-width="2"/><polygon points="260,117 270,122 260,127" fill="#0F766E"/>
  <rect x="270" y="50" width="210" height="48" rx="4" fill="#EFF6FF" stroke="#1D4ED8"/><text x="375" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">mwan3 规则：代理出站流量</text><text x="375" y="87" text-anchor="middle" font-size="10" fill="#334155">强制仅走主线 WAN1 (防 IP 漂移)</text>
  <rect x="270" y="110" width="210" height="48" rx="4" fill="#F0FDFA" stroke="#0F766E"/><text x="375" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">mwan3 规则：国内直连大流量</text><text x="375" y="147" text-anchor="middle" font-size="10" fill="#334155">WAN1 + WAN2 均衡聚合带宽</text>
  <path d="M480 74 H560" stroke="#1D4ED8" stroke-width="2.5"/>
  <path d="M480 134 H560" stroke="#0F766E" stroke-width="2"/>
  <rect x="560" y="52" width="174" height="42" rx="4" fill="#1D4ED8"/><text x="647" y="77" text-anchor="middle" font-size="11" fill="#FFF">电信/联通优化出口 WAN1</text>
  <rect x="560" y="112" width="174" height="42" rx="4" fill="#0F766E"/><text x="647" y="137" text-anchor="middle" font-size="11" fill="#FFF">移动宽带副线 WAN2</text>
</svg>`;

    case 'JK-SVG-13':
      return `<svg viewBox="0 0 760 215" role="img" aria-label="PVE LXC 运行 OpenWrt 透传 /dev/net/tun 结构">
  <rect width="760" height="215" fill="#F8FAFC"/>
  <rect x="20" y="20" width="720" height="175" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.5"/>
  <text x="36" y="42" font-size="12" font-weight="800" fill="#0F172A">Proxmox VE (PVE) 宿主机物理内核层</text>
  <rect x="40" y="58" width="210" height="114" rx="5" fill="#0D1520"/><text x="145" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#5EEAD4">宿主机设备节点</text><text x="145" y="106" text-anchor="middle" font-size="11" fill="#E2E8F0">/dev/net/tun (c 10:200)</text><text x="145" y="128" text-anchor="middle" font-size="10" fill="#94A3B8">vmbr0 (LAN) · vmbr1 (WAN)</text>
  <path d="M250 102 H330" stroke="#1D4ED8" stroke-width="2.5"/><polygon points="330,97 340,102 330,107" fill="#1D4ED8"/>
  <text x="295" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#1D4ED8">lxc.mount</text>
  <rect x="342" y="54" width="376" height="122" rx="5" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.5"/>
  <text x="358" y="78" font-size="12" font-weight="800" fill="#1E3A8A">OpenWrt LXC 容器实例（轻量极低开销）</text>
  <rect x="360" y="92" width="160" height="66" rx="4" fill="#FFFFFF" stroke="#3B82F6"/><text x="440" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">cgroup2.devices.allow</text><text x="440" y="138" text-anchor="middle" font-size="10" fill="#475569">c 10:200 rwm 授权</text>
  <rect x="536" y="92" width="164" height="66" rx="4" fill="#0F766E"/><text x="618" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">HomeProxy / OpenClash</text><text x="618" y="138" text-anchor="middle" font-size="10" fill="#CCFBF1">正常创建 utun0</text>
</svg>`;

    case 'JK-SVG-14':
      return `<svg viewBox="0 0 760 215" role="img" aria-label="OpenWrt 802.1Q 多 VLAN 隔离分流架构">
  <rect width="760" height="215" fill="#F8FAFC"/>
  <rect x="24" y="24" width="190" height="46" rx="4" fill="#1D4ED8"/><text x="119" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">VLAN 10 · 研发办公区</text>
  <rect x="24" y="84" width="190" height="46" rx="4" fill="#0F766E"/><text x="119" y="111" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">VLAN 20 · 访客手机区</text>
  <rect x="24" y="144" width="190" height="46" rx="4" fill="#475569"/><text x="119" y="171" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">VLAN 30 · IoT 智能家居</text>
  <path d="M214 47 H305" stroke="#1D4ED8" stroke-width="2"/>
  <path d="M214 107 H305" stroke="#0F766E" stroke-width="2"/>
  <path d="M214 167 H305" stroke="#475569" stroke-width="2"/>
  <rect x="305" y="24" width="180" height="166" rx="5" fill="#0D1520"/><text x="395" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">OpenWrt 策略引擎</text><text x="395" y="96" text-anchor="middle" font-size="11" fill="#60A5FA">br-lan.10 → 透明代理</text><text x="395" y="122" text-anchor="middle" font-size="11" fill="#5EEAD4">br-lan.20 → 仅直连</text><text x="395" y="148" text-anchor="middle" font-size="11" fill="#94A3B8">br-lan.30 → 禁止互访内网</text>
  <path d="M485 60 H560" stroke="#1D4ED8" stroke-width="2"/><rect x="560" y="38" width="176" height="44" rx="4" fill="#EFF6FF" stroke="#1D4ED8"/><text x="648" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">IEPL/IPLC 代理出口</text>
  <path d="M485 120 H560" stroke="#0F766E" stroke-width="2"/><rect x="560" y="98" width="176" height="44" rx="4" fill="#F0FDFA" stroke="#0F766E"/><text x="648" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">国内原生运营商直连</text>
</svg>`;

    case 'JK-SVG-15':
      return `<svg viewBox="0 0 760 215" role="img" aria-label="VLESS XHTTP SplitHTTP 上下行解耦模型">
  <rect width="760" height="215" fill="#F8FAFC"/>
  <rect x="24" y="42" width="136" height="130" rx="5" fill="#0D1520"/><text x="92" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#FFF">Xray / mihomo</text><text x="92" y="120" text-anchor="middle" font-size="10" fill="#93C5FD">客户端 (SplitHTTP)</text>
  <!-- Upper POST channel -->
  <path d="M160 70 H580" stroke="#1D4ED8" stroke-width="2.5"/><polygon points="580,65 590,70 580,75" fill="#1D4ED8"/>
  <rect x="260" y="48" width="220" height="40" rx="4" fill="#EFF6FF" stroke="#1D4ED8"/><text x="370" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">上行独立 HTTP POST 通道</text><text x="370" y="81" text-anchor="middle" font-size="10" fill="#475569">packet-up / stream-up 分块上送</text>
  <!-- Lower GET stream -->
  <path d="M590 144 H170" stroke="#0F766E" stroke-width="2.5"/><polygon points="170,139 160,144 170,149" fill="#0F766E"/>
  <rect x="260" y="124" width="220" height="40" rx="4" fill="#F0FDFA" stroke="#0F766E"/><text x="370" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">下行独立 HTTP GET 响应流</text><text x="370" y="157" text-anchor="middle" font-size="10" fill="#475569">支持 CDN / Nginx 反代兼容穿透</text>
  <rect x="592" y="42" width="144" height="130" rx="5" fill="#172554"/><text x="664" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#FFF">服务端节点</text><text x="664" y="120" text-anchor="middle" font-size="10" fill="#5EEAD4">Session ID 聚合重组</text>
</svg>`;

    case 'JK-SVG-16':
      return `<svg viewBox="0 0 760 220" role="img" aria-label="VLESS Reality TLS 1.3 握手与回落状态机">
  <rect width="760" height="220" fill="#0F172A"/>
  <text x="24" y="28" font-size="13" font-weight="700" fill="#5EEAD4">VLESS Reality 握手鉴权与主动探测回落分支</text>
  <rect x="24" y="54" width="148" height="48" rx="4" fill="#1E293B" stroke="#38BDF8"/><text x="98" y="82" text-anchor="middle" font-size="11" fill="#FFF">ClientHello (SNI+ShortId)</text>
  <path d="M172 78 H222" stroke="#38BDF8" stroke-width="2"/><polygon points="222,73 232,78 222,83" fill="#38BDF8"/>
  <polygon points="322,44 412,78 322,112 232,78" fill="#172554" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="322" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">TempKey</text><text x="322" y="90" text-anchor="middle" font-size="10" fill="#93C5FD">HMAC 校验?</text>
  <path d="M412 78 H482" stroke="#14B8A6" stroke-width="2"/><polygon points="482,73 492,78 482,83" fill="#14B8A6"/>
  <text x="447" y="70" text-anchor="middle" font-size="10" fill="#5EEAD4">通过</text>
  <rect x="492" y="54" width="244" height="48" rx="4" fill="#0F292E" stroke="#14B8A6"/><text x="614" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#5EEAD4">伪装目标 TLS 证书链返回</text><text x="614" y="92" text-anchor="middle" font-size="10" fill="#E2E8F0">接管建立加密代理隧道 (免自有域名)</text>
  <path d="M322 112 V156 H482" stroke="#F59E0B" stroke-width="2" fill="none"/><polygon points="482,151 492,156 482,161" fill="#F59E0B"/>
  <text x="400" y="148" text-anchor="middle" font-size="10" fill="#FDE68A">非法爬虫 / 浏览器直接探测</text>
  <rect x="492" y="132" width="244" height="48" rx="4" fill="#1E293B" stroke="#F59E0B"/><text x="614" y="153" text-anchor="middle" font-size="11" font-weight="700" fill="#FDE68A">透明转发至真实目标站 (dest)</text><text x="614" y="170" text-anchor="middle" font-size="10" fill="#CBD5E1">返回完整官方 HTTPS 页面 · 无破绽</text>
</svg>`;

    case 'JK-SVG-17':
      return `<svg viewBox="0 0 760 210" role="img" aria-label="AnyTLS 可变长 Padding 与复用帧结构">
  <rect width="760" height="210" fill="#F8FAFC"/>
  <text x="24" y="28" font-size="13" font-weight="800" fill="#0F172A">AnyTLS 协议帧分布混淆对比：传统嵌套 vs 动态 Padding Scheme</text>
  <!-- Row 1: traditional -->
  <text x="24" y="64" font-size="11" font-weight="700" fill="#B91C1C">无填充嵌套特征：</text>
  <rect x="145" y="46" width="80" height="28" fill="#FEE2E2" stroke="#B91C1C"/><text x="185" y="64" text-anchor="middle" font-size="10" fill="#991B1B">TLS头</text>
  <rect x="228" y="46" width="110" height="28" fill="#FEE2E2" stroke="#B91C1C"/><text x="283" y="64" text-anchor="middle" font-size="10" fill="#991B1B">固定内层握手包</text>
  <text x="355" y="64" font-size="11" fill="#B91C1C">← 包长分布高度聚类，易被统计模型识别</text>
  <!-- Row 2: AnyTLS -->
  <text x="24" y="118" font-size="11" font-weight="700" fill="#0F766E">AnyTLS 动态帧：</text>
  <rect x="145" y="98" width="52" height="32" fill="#0D1520"/><text x="171" y="118" text-anchor="middle" font-size="10" fill="#FFF">Cmd</text>
  <rect x="199" y="98" width="66" height="32" fill="#1D4ED8"/><text x="232" y="118" text-anchor="middle" font-size="10" fill="#FFF">StreamID</text>
  <rect x="267" y="98" width="160" height="32" fill="#0F766E"/><text x="347" y="118" text-anchor="middle" font-size="10" fill="#FFF">随机区间 Padding (可变)</text>
  <rect x="429" y="98" width="295" height="32" fill="#EFF6FF" stroke="#1D4ED8"/><text x="576" y="118" text-anchor="middle" font-size="10" fill="#1E3A8A">加密 Payload 数据段（支持闲置长连接热复用）</text>
  <text x="24" y="170" font-size="11" fill="#475569">按服务端下发 Padding Scheme 打散前 5 个报文长度，同时复用连接池省去 TLS 握手往返。</text>
</svg>`;

    default:
      return null;
  }
}
