export interface DirectNavLink {
  label: string;
  href: string;
  badge?: string;
  kind: 'link';
}

export interface DrawerNavGroup {
  label: string;
  href: string;
  badge?: string;
  kind: 'drawer';
}

export type PrimaryNavEntry = DirectNavLink | DrawerNavGroup;

export const SITE_NAME = '2027机场库';
export const SITE_DOMAIN = '2027jichangku.homes';
export const SITE_TAGLINE = '核心 20 家机场规格档案库 · 全栈代理工程与算价资料终端';
export const SITE_ORIGIN = (
  (typeof process !== 'undefined' && process.env?.SITE_ORIGIN) ||
  import.meta.env.SITE ||
  'https://2027jichangku.homes'
).replace(/\/+$/, '');

/**
 * 5 个一级入口：4 个直链 + 1 个全宽结构化知识抽屉（4:1 比例）
 * 彻底区别于前三个站点固定的 7 个下拉悬停导航。
 */
export const PRIMARY_NAV: PrimaryNavEntry[] = [
  { label: '机场库', href: '/vault/', badge: '20家', kind: 'link' },
  { label: '算价比对', href: '/ledger/', badge: '61档', kind: 'link' },
  { label: '技术文库', href: '/kb/', badge: '250篇', kind: 'drawer' },
  { label: '图示库', href: '/diagrams/', badge: '34图', kind: 'link' },
  { label: '问答库', href: '/faq/', badge: '560+', kind: 'link' },
];

export const ARCHIVE_QUICK_ANCHORS = [
  { label: '01 · 档案检索台', href: '/#sec-masthead' },
  { label: '02 · 主从品牌库', href: '/#sec-vault' },
  { label: '03 · 算价与优惠账本', href: '/#sec-ledger' },
  { label: '04 · 八域工程目录', href: '/#sec-kb' },
  { label: '05 · 技术图示与 FAQ', href: '/#sec-diagrams' },
];

export const FOOTER_GROUPS = [
  {
    title: '核心档案与账本',
    links: [
      { label: '20家核心机场库', href: '/vault/' },
      { label: '61款套餐与算价账本', href: '/ledger/' },
      { label: '环球梯 (#1) 档案', href: '/vault/huanqiuti/' },
      { label: '闪跃 (#7) 官方四档', href: '/vault/shanyue/' },
      { label: '光速云 (AMM) 核验台账', href: '/vault/guangsuyun/' },
    ],
  },
  {
    title: '八大工程技术域',
    links: [
      { label: 'D1 · 成本精算与档案', href: '/kb/pricing-vault/' },
      { label: 'D2 · Linux 内核代理', href: '/kb/linux/' },
      { label: 'D3 · OpenWrt 软路由', href: '/kb/openwrt/' },
      { label: 'D4 · 现代协议与内核', href: '/kb/protocols/' },
      { label: 'D5 · 路由与 BGP 专线', href: '/kb/routing/' },
      { label: 'D6 · AI 开发代理链', href: '/kb/ai-dev/' },
      { label: 'D7 · DNS 与 IPv6 双栈', href: '/kb/dns-ipv6/' },
      { label: 'D8 · 抓包排障实验室', href: '/kb/troubleshoot/' },
    ],
  },
  {
    title: '图鉴、检索与合规',
    links: [
      { label: '34张原创技术图示库', href: '/diagrams/' },
      { label: '560+ 结构化 FAQ 库', href: '/faq/' },
      { label: '全站离线即时检索', href: '/search/' },
      { label: '收录方法论与 SHA-256 锁', href: '/methodology/' },
      { label: '数据变更日志', href: '/changelog/' },
      { label: '关于与免责声明', href: '/disclaimer/' },
    ],
  },
];
