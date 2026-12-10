import type { DomainCode } from '../types/core';

export interface DomainMeta {
  code: DomainCode;
  slug: string;
  name: string;
  shortName: string;
  hubPath: string;
  plannedCount: number;
  diagramCount: number;
  description: string;
  accentToken: string;
  focusKeywords: string[];
}

export const KNOWLEDGE_DOMAINS: DomainMeta[] = [
  {
    code: 'D1',
    slug: 'pricing-vault',
    name: '核心机场档案与成本精算',
    shortName: '成本精算',
    hubPath: '/kb/pricing-vault/',
    plannedCount: 32,
    diagramCount: 4,
    description: '围绕20家核心品牌、61款套餐周期结构（月重置/整年总量/不限时）、倍率折算与优惠码核验状态建立保守财务模型。',
    accentToken: 'var(--jk-verdigris)',
    focusKeywords: ['单GB成本', 'annual_total', '闪跃四档', 'AMM优惠码'],
  },
  {
    code: 'D2',
    slug: 'linux',
    name: 'Linux 代理与内核级透明网关',
    shortName: 'Linux 内核',
    hubPath: '/kb/linux/',
    plannedCount: 34,
    diagramCount: 5,
    description: '深入 systemd、cgroup v2、nftables TProxy、NetworkManager、Netplan 与无头服务器安全守护进程实践。',
    accentToken: 'var(--jk-cobalt)',
    focusKeywords: ['nftables TProxy', 'cgroup v2', 'systemd-resolved', 'rp_filter'],
  },
  {
    code: 'D3',
    slug: 'openwrt',
    name: 'OpenWrt 与家庭网关工程',
    shortName: 'OpenWrt',
    hubPath: '/kb/openwrt/',
    plannedCount: 32,
    diagramCount: 5,
    description: '覆盖 firewall4、HomeProxy、OpenClash、PassWall2、mwan3 多线、PVE LXC 透传与旁路由高可用防环。',
    accentToken: 'var(--jk-cobalt)',
    focusKeywords: ['HomeProxy', 'firewall4', '单臂旁路由', 'mwan3'],
  },
  {
    code: 'D4',
    slug: 'protocols',
    name: '现代代理协议与传输层工程',
    shortName: '现代协议',
    hubPath: '/kb/protocols/',
    plannedCount: 36,
    diagramCount: 6,
    description: '拆解 VLESS Reality/XHTTP、AnyTLS、Hysteria 2 Brutal/端口跳跃、TUIC v5、SS-2022 与 sing-box/mihomo 二进制规则。',
    accentToken: 'var(--jk-indigo)',
    focusKeywords: ['XHTTP', 'VLESS Reality', 'AnyTLS', 'Hysteria 2'],
  },
  {
    code: 'D5',
    slug: 'routing',
    name: '网络路由、BGP 与专线架构',
    shortName: '路由专线',
    hubPath: '/kb/routing/',
    plannedCount: 28,
    diagramCount: 4,
    description: '解析 IEPL/IPLC 二层专线差异、BGP Anycast、CN2 GIA/9929/CMIN2、MTR 科学判读与按 ASN/地区策略收敛。',
    accentToken: 'var(--jk-verdigris)',
    focusKeywords: ['IEPL vs IPLC', 'BGP Anycast', 'MTR 判读', 'no-resolve'],
  },
  {
    code: 'D6',
    slug: 'ai-dev',
    name: 'AI 开发代理与研发工具链',
    shortName: 'AI 开发链',
    hubPath: '/kb/ai-dev/',
    plannedCount: 34,
    diagramCount: 4,
    description: '面向 Claude Code、Codex CLI、Cursor、MCP Server、Docker BuildKit、uv/pip 与 Git SSH 443 的完整研发代理方案。',
    accentToken: 'var(--jk-cobalt)',
    focusKeywords: ['Claude Code', 'Cursor Agent', 'MCP Server', 'Docker BuildKit'],
  },
  {
    code: 'D7',
    slug: 'dns-ipv6',
    name: 'DNS、IPv6 双栈与隐私边界',
    shortName: 'DNS / IPv6',
    hubPath: '/kb/dns-ipv6/',
    plannedCount: 28,
    diagramCount: 3,
    description: '治理 Fake-IP 冲突、proxy-server-nameserver 防死锁、DoH/DoQ、IPv6 AAAA 防泄漏与 WebRTC 隐私隔离。',
    accentToken: 'var(--jk-copper)',
    focusKeywords: ['Fake-IP', 'hijack-dns', 'IPv6 泄漏', 'fake-ip-filter'],
  },
  {
    code: 'D8',
    slug: 'troubleshoot',
    name: '抓包排障与跨端故障矩阵',
    shortName: '抓包排障',
    hubPath: '/kb/troubleshoot/',
    plannedCount: 26,
    diagramCount: 3,
    description: '提供 curl --trace-time、tcpdump/Wireshark、Wintun 修复、Hyper-V 端口避让及订阅泄露应急止损实操方案。',
    accentToken: 'var(--jk-crimson)',
    focusKeywords: ['curl trace-time', 'tcpdump TUN', 'Wintun', 'ExcludedPortRange'],
  },
];

export function getDomainBySlug(slug: string): DomainMeta | undefined {
  return KNOWLEDGE_DOMAINS.find((d) => d.slug === slug);
}

export function getDomainByCode(code: DomainCode): DomainMeta {
  const found = KNOWLEDGE_DOMAINS.find((d) => d.code === code);
  if (!found) throw new Error(`Unknown domain code: ${code}`);
  return found;
}
