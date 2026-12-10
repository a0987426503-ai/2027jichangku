#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

async function main() {
  const tsMod = await import(pathToFileURL(path.join(ROOT, 'node_modules/typescript/lib/typescript.js')).href);
  const ts = tsMod.default || tsMod;

  const providers = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/providers.json'), 'utf8'));
  const plans = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/plans.json'), 'utf8'));

  const files = [
    'batch-d1.ts', 'batch-d2.ts', 'batch-d3.ts', 'batch-d4.ts',
    'batch-d5.ts', 'batch-d6.ts', 'batch-d7.ts', 'batch-d8.ts',
  ];

  const articles = [];
  for (const f of files) {
    const src = fs.readFileSync(path.join(ROOT, 'src/data/articles', f), 'utf8');
    const out = ts.transpileModule(src, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    const mod = await import('data:text/javascript;base64,' + Buffer.from(out).toString('base64'));
    const arr = Object.values(mod).find((v) => Array.isArray(v));
    articles.push(...arr);
  }

  const faqs = [];
  let seq = 1;
  const pushFaq = (category, domainCode, question, answer, relatedHref, relatedLabel) => {
    faqs.push({
      id: `FAQ-${String(seq++).padStart(3, '0')}`,
      category,
      domainCode,
      question: question.trim(),
      answer: answer.trim(),
      relatedHref,
      relatedLabel,
    });
  };

  // 1. Core global & special-lock FAQs (10)
  pushFaq(
    '核心机场档案与成本精算',
    'D1',
    '为什么 2027机场库固定只收录 20 家核心品牌并锁定环球梯排名第一？',
    '核心 20 家档案通过 SHA-256 与 Zod 校验锁保护，拒绝混入三方候选或同行品牌，并按原始 1–20 顺序将环球梯作为首席基准参照，保障价格与 AFF 渠道可溯源。',
    '/articles/core-20-archive-methodology-2027/',
    '核心20家收录口径说明书'
  );
  pushFaq(
    '核心机场档案与成本精算',
    'D1',
    '闪跃（Shanyue / #7）官方 6 款套餐的月付与年付核算边界是什么？',
    '闪跃包含 4 档按月重置月付（微光 Mini ¥8/5GB、闪动 ¥24/150GB、飞跃 ¥44/300GB、瞬移 ¥84/600GB）与 2 档年付：闪跃年付版 ¥96/年按 60GB/月重置（720GB/年），跃迁 Warp ¥134/年按 1TB/年整年总量（1024GB/年，折合约 85.3GB/月）核算。',
    '/articles/shanyue-four-official-plans-1x-iplc/',
    '闪跃六档官方口径解析'
  );
  pushFaq(
    '核心机场档案与成本精算',
    'D1',
    '光速云优惠码 AMM（新人注册8折）为什么标记为 recorded_pending_checkout？',
    '该标签代表优惠码信息已按历史补充记录录入，但尚未在官方结账页面实测结算抵扣；用户在支付前应于结账台确认是否触发 8 折再完成下单。',
    '/articles/guangsuyun-amm-coupon-pending-checkout-audit/',
    '光速云优惠码 AMM 核验清单'
  );
  pushFaq(
    '核心机场档案与成本精算',
    'D1',
    '什么是 annual_total 整年总量型套餐？核心库中有哪几款需要特别留意？',
    'annual_total 指全年一次性总流量而不按月补满。核心 63 档中包括灵动云（¥99/70GB年）、暮光加速（¥109/70GB年）与闪跃跃迁 Warp（¥134/1TB年），核算时须用年费除以全年总流量，切勿当成每月重置流量。',
    '/articles/annual-total-quota-trap-70gb-audit/',
    '整年总量口径反查手册'
  );
  pushFaq(
    '核心机场档案与成本精算',
    'D1',
    '为什么 2027机场库不提供主观节点测速 Mbps 榜单？',
    '测速结果受本地运营商、时段、物理入口与并发影响极大，虚构测速数字极易误导消费。本站坚持只记录可验证的价格、周期、专线架构与协议栈，并提供客观排查命令行工具。',
    '/methodology/',
    '收录方法论与零虚构声明'
  );
  pushFaq(
    '核心机场档案与成本精算',
    'D1',
    '一次性不限时流量包（lifetime_quota）适合当作主力套餐下载大文件吗？',
    '不适合。核心 6 款不限时包的单 GB 均价在 ¥1.33–¥1.46 之间，约为月重置套餐的 8–10 倍；其最佳定位是充当主力月付线路的应急热备或低频出差保活通道。',
    '/articles/six-lifetime-quota-packages-ranking/',
    '六款不限时流量包资产评估'
  );
  pushFaq(
    '核心机场档案与成本精算',
    'D1',
    '如何保守核算快狸（#20）标注的 30~50GB 区间套餐单 GB 成本？',
    '对于官方标注为区间的配额，算价器统一按照保守下限 30GB 计算（¥15/30GB = ¥0.50/GB，¥120年/30GB月 = ¥0.333/GB），避免高估实际可用额度。',
    '/articles/kuaili-30-to-50gb-conservative-floor/',
    '快狸 30~50GB 保守下限核算'
  );
  pushFaq(
    '核心机场档案与成本精算',
    'D1',
    '在算价页切换 2× 或 3× 倍率时为什么部分套餐立刻显示“余量不足”？',
    '如果目标节点采用 2× 倍率计费，实际消耗 100GB 配额仅能传输 50GB 净流量。算价器会将套餐有效额度除以所选倍率，帮助用户提前发现实际可用容量缺口。',
    '/ledger/',
    '63 款套餐单 GB 算价账本'
  );
  pushFaq(
    '核心机场档案与成本精算',
    'D1',
    '12 家标注为 snapshot_recorded 的历史优惠码是否保证长期 100% 有效？',
    'snapshot_recorded 表示该代码源自历史公开快照收录，部分品牌未单列固定折扣率或存在周期限制，务必在跳转 /go/ 后于官网结账页核对实付金额再付款。',
    '/articles/twelve-snapshot-coupons-precheck-guide/',
    '历史快照优惠码自查指南'
  );
  pushFaq(
    '核心机场档案与成本精算',
    'D1',
    '同时持有主力月付机场与不限时备线，如何在客户端配置自动切换？',
    '可在 Clash / Mihomo 中建立 fallback 策略组将主力月付放在首位、不限时备线放在末位，并配合规则屏蔽大流量视频域名走备线，以免主力波动瞬间耗尽备线流量。',
    '/articles/dual-provider-cashflow-backup-model/',
    '主备双线年预算与容灾模型'
  );

  // 2. Per-brand FAQs (20 * 3 = 60)
  for (const p of providers) {
    const bPlans = plans.filter((pl) => pl.brandId === p.id);
    const primary = bPlans.find((pl) => pl.isPrimaryMonthly) || bPlans[0];
    const unit = (primary.price / primary.dataGb).toFixed(3);

    pushFaq(
      '核心机场档案与成本精算',
      'D1',
      `${p.name}（#${p.rankReference}）成立于哪一年？采用什么线路与协议？`,
      `${p.name}（ID: ${p.id}）成立于 ${p.launchedYear} 年，采用 ${p.lineTypeRaw} 专线架构，收录主流协议为 ${p.protocolsRaw}，最低月付门槛为 ¥${p.minMonthlyPrice}。`,
      `/vault/${p.id}/`,
      `${p.name} 完整规格档案`
    );

    pushFaq(
      '核心机场档案与成本精算',
      'D1',
      `${p.name} 目前共收录几款官方套餐？主推月付单 GB 折算多少？`,
      `档案库共收录 ${p.name} ${bPlans.length} 款套餐（${p.plansSummary}）。其主推月付「${primary.name}」为 ¥${primary.price}/${primary.dataGb}GB，1× 倍率下折合约 ¥${unit}/GB。`,
      `/vault/${p.id}/`,
      `${p.name} 套餐明细表`
    );

    const couponAnswer =
      p.discountVerificationStatus === 'recorded_pending_checkout'
        ? `${p.name} 当前记录优惠码为 ${p.discountCode}（${p.discountBenefit}），状态为待结账页实测核销（recorded_pending_checkout），请于官网下单页核实生效后付款。`
        : p.discountVerificationStatus === 'snapshot_recorded'
          ? `${p.name} 历史快照收录优惠码为 ${p.discountCode}，具体折扣率或周期适用性请以官网结账页面实时抵扣为准。`
          : `${p.name} 当前在核定数据库中为无公开固定优惠码（no_coupon）状态，直接经由 /go/${p.id}/ 核对官网实时定价即可。`;

    pushFaq(
      '核心机场档案与成本精算',
      'D1',
      `${p.name} 是否有可用优惠码？核验状态如何？`,
      couponAnswer,
      `/go/${p.id}/`,
      `前往 ${p.name} 跳转网关`
    );
  }

  // 3. Per-article 2 FAQs (250 * 2 = 500)
  for (const art of articles) {
    const firstTakeaway = art.keyTakeaways[0] || art.summary;
    const secondTakeaway = art.keyTakeaways[1] || '务必在本地隔离环境中先执行配置文件语法预校验。';

    pushFaq(
      art.domainName,
      art.domainCode,
      `在「${art.primaryKeyword}」场景下，最核心的配置或选型前提是什么？`,
      `${art.summary} 工程要点：${firstTakeaway}。`,
      `/articles/${art.slug}/`,
      `${art.id} · ${art.primaryKeyword}`
    );

    pushFaq(
      art.domainName,
      art.domainCode,
      `排查或落地「${art.primaryKeyword}」时有哪些常见误区需要规避？`,
      `针对${art.searchIntent}，需重点注意：${secondTakeaway}；建议对照本文图示（${art.diagramId}）与检查命令逐项验证。`,
      `/articles/${art.slug}/`,
      `查看 ${art.id} 排障清单`
    );
  }

  // Deduplicate check
  const qSet = new Set();
  for (const f of faqs) {
    if (qSet.has(f.question)) {
      throw new Error(`Duplicate FAQ question detected: ${f.question}`);
    }
    qSet.add(f.question);
  }

  fs.writeFileSync(
    path.join(ROOT, 'src/data/faqs/faqs.json'),
    JSON.stringify(faqs, null, 2) + '\n',
    'utf8'
  );
  console.log(`Generated ${faqs.length} unique FAQs across all 8 domains and 20 core providers.`);
}

main();
