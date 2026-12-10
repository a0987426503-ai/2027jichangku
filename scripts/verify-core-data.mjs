#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const LOCKED_IDS = [
  'huanqiuti', 'dalaoyun', 'yunjixiexian', 'shenxingjiasu', 'liulianyuan',
  'shandianshu', 'shanyue', 'jilian', 'guangsuyun', 'yinxingren',
  'feiv', 'lingdongyun', 'tiziyun', 'muguangjiasu', 'langwang',
  'guangnianti', 'kexin', 'sujie', 'bianyuan', 'kuaili',
];

const FORBIDDEN_NAMES = ['机场妈妈', '云图机场', '鲲鹏加速', '瞬云'];

const EXPECTED_SHANYUE_PLANS = [
  { id: 'shanyue-mini-5g', period: 'month', price: 8, dataGb: 5, dataPeriod: 'monthly_reset' },
  { id: 'shanyue-monthly-150g', period: 'month', price: 24, dataGb: 150, dataPeriod: 'monthly_reset' },
  { id: 'shanyue-monthly-300g', period: 'month', price: 44, dataGb: 300, dataPeriod: 'monthly_reset' },
  { id: 'shanyue-teleport-600g', period: 'month', price: 84, dataGb: 600, dataPeriod: 'monthly_reset' },
  { id: 'shanyue-warp-1tb-year', period: 'year', price: 134, dataGb: 1024, dataPeriod: 'annual_total' },
  { id: 'shanyue-annual-60g', period: 'year', price: 96, dataGb: 60, dataPeriod: 'monthly_reset' },
];

function assert(cond, msg) {
  if (!cond) throw new Error(`DATA GUARD FAILED: ${msg}`);
}

function sha256File(relPath) {
  return crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, relPath))).digest('hex');
}

function main() {
  const providers = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/providers.json'), 'utf8'));
  const plans = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/plans.json'), 'utf8'));
  const aff = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/aff-links.json'), 'utf8'));
  const coupons = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/coupons.json'), 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/sync-manifest.json'), 'utf8'));

  assert(providers.length === 20, `Expected 20 providers, got ${providers.length}`);
  assert(providers[0].id === 'huanqiuti' && providers[0].rankReference === 1, 'Rank #1 must be huanqiuti');
  providers.forEach((p, idx) => {
    assert(p.id === LOCKED_IDS[idx], `Provider mismatch at ${idx}: ${p.id}`);
    assert(p.rankReference === idx + 1, `Rank mismatch for ${p.id}`);
    for (const bad of FORBIDDEN_NAMES) {
      assert(!p.name.includes(bad), `Forbidden provider name detected: ${p.name}`);
    }
  });

  assert(plans.length === 63, `Expected 63 plans, got ${plans.length}`);
  const idSet = new Set(LOCKED_IDS);
  plans.forEach((pl) => assert(idSet.has(pl.brandId), `Forbidden brandId in plans: ${pl.brandId}`));

  const shanyuePlans = plans.filter((p) => p.brandId === 'shanyue');
  assert(shanyuePlans.length === 6, `Expected 6 shanyue plans, got ${shanyuePlans.length}`);
  for (const exp of EXPECTED_SHANYUE_PLANS) {
    const f = shanyuePlans.find((x) => x.id === exp.id);
    assert(
      f && f.price === exp.price && f.dataGb === exp.dataGb && f.period === exp.period && f.dataPeriod === exp.dataPeriod,
      `Shanyue plan mismatch ${exp.id}`
    );
  }

  assert(aff.officialBrandsAff.length === 20, 'Expected 20 officialBrandsAff');
  const shanyue = providers.find((x) => x.id === 'shanyue');
  assert(
    shanyue && shanyue.englishName === 'Shanyue' && shanyue.rankReference === 7 && shanyue.discountCode === 'shanyue',
    'Shanyue rank #7 / English name / coupon lock failed'
  );
  const shanyueAff = aff.officialBrandsAff.find((x) => x.brandId === 'shanyue');
  assert(
    shanyueAff &&
      shanyueAff.affiliateUrl === 'https://pps123.flashleapaff.com/#/?code=bXTk7wDp' &&
      shanyueAff.discountCode === 'shanyue',
    'Shanyue AFF URL / coupon lock failed'
  );

  for (const [key, meta] of Object.entries(manifest.checksums)) {
    const actual = sha256File(meta.file);
    assert(actual === meta.sha256, `SHA-256 mismatch on ${key} (${meta.file})`);
  }

  const gsy = providers.find((x) => x.id === 'guangsuyun');
  assert(
    gsy &&
      gsy.discountCode === 'AMM' &&
      gsy.discountBenefit === '新人注册8折' &&
      gsy.discountVerificationStatus === 'recorded_pending_checkout',
    'guangsuyun AMM boundary check failed'
  );
  assert(coupons.length === 20, 'Expected 20 coupon records');

  const strictFull = process.argv.includes('--strict-full') || fs.existsSync(path.join(ROOT, 'src/data/articles/registry.json'));
  if (strictFull) {
    const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/articles/registry.json'), 'utf8'));
    const faqs = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/faqs/faqs.json'), 'utf8'));
    assert(registry.length === 250, `Expected 250 registry entries, got ${registry.length}`);
    assert(new Set(registry.map((x) => x.slug)).size === 250, 'Duplicate article slugs in registry');
    assert(new Set(registry.map((x) => x.title)).size === 250, 'Duplicate article titles in registry');
    assert(new Set(registry.map((x) => x.primaryKeyword)).size === 250, 'Duplicate primaryKeyword in registry');
    assert(faqs.length >= 550, `Expected >= 550 FAQs, got ${faqs.length}`);
    assert(new Set(faqs.map((f) => f.question)).size === faqs.length, 'Duplicate FAQ questions found');
    console.log(`verify:data PASSED (FULL) — 20 providers (#1 huanqiuti, #7 shanyue), 63 plans (Shanyue 6 tiers), 6 SHA-256 locks, 250 articles, ${faqs.length} unique FAQs.`);
  } else {
    console.log('verify:data PASSED (CORE) — 20 providers (#1 huanqiuti, #7 shanyue), 63 plans (Shanyue 6 tiers), 6 SHA-256 locks.');
  }
}

main();
