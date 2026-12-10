import { z } from 'zod';
import providersRaw from '../data/core/providers.json';
import plansRaw from '../data/core/plans.json';
import couponsRaw from '../data/core/coupons.json';
import affLinksRaw from '../data/core/aff-links.json';
import issuesLedgerRaw from '../data/core/data-issues-ledger.json';
import type { CouponRecord, PlanRecord, ProviderRecord } from '../types/core';

export const LOCKED_CORE_IDS = [
  'huanqiuti', 'dalaoyun', 'yunjixiexian', 'shenxingjiasu', 'liulianyuan',
  'shandianshu', 'shanyue', 'jilian', 'guangsuyun', 'yinxingren',
  'feiv', 'lingdongyun', 'tiziyun', 'muguangjiasu', 'langwang',
  'guangnianti', 'kexin', 'sujie', 'bianyuan', 'kuaili',
] as const;

export const LOCKED_SHANYUE_AFF = 'https://pps123.flashleapaff.com/#/?code=bXTk7wDp';
export const LOCKED_SHANYUE_RANK = 7;
export const LOCKED_SHANYUE_COUPON = 'shanyue';

const ProviderSchema = z.object({
  id: z.string().min(2),
  slug: z.string().min(2),
  rankReference: z.number().int().min(1).max(20),
  name: z.string().min(1),
  englishName: z.string().min(1).optional(),
  launchedYear: z.number().int().min(2020).max(2028),
  minMonthlyPrice: z.number().positive(),
  plansSummary: z.string().min(1),
  lineTypeRaw: z.string().min(1),
  lineCategory: z.enum(['dedicated', 'dedicated_bgp']),
  protocolsRaw: z.string().min(1),
  protocols: z.array(z.string().min(1)).min(1),
  deviceLimitType: z.string().min(1),
  clientSupport: z.string().min(1),
  refundPolicy: z.string().min(1),
  dataUpdatedAt: z.string().min(4),
  officialProfileSummary: z.string().min(10),
  affiliateUrl: z.url(),
  affiliateCode: z.string().min(2),
  discountCode: z.string().nullable(),
  affiliateEnabled: z.boolean(),
  affiliateStatus: z.string().min(1),
  specsRecordStatus: z.string().min(1),
  discountBenefit: z.string().nullable(),
  discountEligibility: z.string().nullable(),
  discountValidUntil: z.string().nullable(),
  discountSource: z.string().nullable(),
  discountVerifiedAt: z.string().nullable(),
  discountVerificationStatus: z.enum([
    'recorded_pending_checkout',
    'snapshot_recorded',
    'no_coupon',
  ]),
  discountStatusLabel: z.string().min(1),
});

const PlanSchema = z.object({
  id: z.string().min(3),
  brandId: z.string().min(2),
  name: z.string().min(1),
  period: z.enum(['month', 'year', 'one_time']),
  price: z.number().positive(),
  currency: z.literal('CNY'),
  dataGb: z.number().positive(),
  dataPeriod: z.enum(['monthly_reset', 'annual_total', 'lifetime_quota']),
  isPrimaryMonthly: z.boolean(),
  note: z.string(),
  sourceStatus: z.string().min(1),
  verifiedAt: z.string().nullable(),
});

const CouponSchema = z.object({
  brandId: z.string().min(2),
  brandName: z.string().min(1),
  rankReference: z.number().int().min(1).max(20),
  discountCode: z.string().nullable(),
  discountBenefit: z.string().nullable(),
  eligibility: z.string().nullable(),
  validPeriod: z.string().nullable(),
  source: z.string().nullable(),
  checkedAt: z.string().nullable(),
  verificationStatus: z.enum([
    'recorded_pending_checkout',
    'snapshot_recorded',
    'no_coupon',
  ]),
  statusLabel: z.string().min(1),
});

const parsedProviders = z.array(ProviderSchema).length(20).parse(providersRaw) as ProviderRecord[];
const parsedPlans = z.array(PlanSchema).length(63).parse(plansRaw) as PlanRecord[];
const parsedCoupons = z.array(CouponSchema).length(20).parse(couponsRaw) as CouponRecord[];

// Enforce fixed 1-20 identity lock
parsedProviders.forEach((p, idx) => {
  if (p.id !== LOCKED_CORE_IDS[idx] || p.rankReference !== idx + 1) {
    throw new Error(`Core-20 lock violation at index ${idx}: ${p.id}`);
  }
});

const brandSet = new Set<string>(LOCKED_CORE_IDS);
for (const pl of parsedPlans) {
  if (!brandSet.has(pl.brandId)) {
    throw new Error(`Unauthorized brandId in plans: ${pl.brandId}`);
  }
}

const shanyue = parsedProviders.find((p) => p.id === 'shanyue');
if (
  !shanyue ||
  shanyue.englishName !== 'Shanyue' ||
  shanyue.rankReference !== LOCKED_SHANYUE_RANK ||
  shanyue.discountCode !== LOCKED_SHANYUE_COUPON ||
  shanyue.affiliateUrl !== LOCKED_SHANYUE_AFF
) {
  throw new Error('Shanyue rank #7 / English name / coupon / AFF lock check failed');
}

const shanyuePlans = parsedPlans.filter((p) => p.brandId === 'shanyue');
if (shanyuePlans.length !== 6) {
  throw new Error(`Expected 6 Shanyue official plans, got ${shanyuePlans.length}`);
}

const guangsuyun = parsedProviders.find((p) => p.id === 'guangsuyun');
if (
  !guangsuyun ||
  guangsuyun.discountCode !== 'AMM' ||
  guangsuyun.discountVerificationStatus !== 'recorded_pending_checkout'
) {
  throw new Error('Guangsuyun AMM verification status lock failed');
}

export function getCoreProviders(): ProviderRecord[] {
  return parsedProviders;
}

export function getProviderById(brandId: string): ProviderRecord | undefined {
  return parsedProviders.find((p) => p.id === brandId);
}

export function getAllPlans(): PlanRecord[] {
  return parsedPlans;
}

export function getPlansForBrand(brandId: string): PlanRecord[] {
  return parsedPlans.filter((p) => p.brandId === brandId);
}

export function getPrimaryMonthlyPlan(brandId: string): PlanRecord | undefined {
  return parsedPlans.find((p) => p.brandId === brandId && p.isPrimaryMonthly);
}

export function getAllCoupons(): CouponRecord[] {
  return parsedCoupons;
}

export function getAffLinksSnapshot() {
  return affLinksRaw;
}

export function getDataIssuesLedger() {
  return issuesLedgerRaw;
}

/**
 * Compute monthly equivalent GB and conservative unit price (CNY per GB).
 * For annual_total packages, 12 months share the total GB.
 * For lifetime_quota packages, returns one-time total GB price (price / dataGb).
 */
export function computePlanMetrics(plan: PlanRecord, multiplier = 1) {
  const effectiveGb = plan.dataGb / Math.max(1, multiplier);
  let totalPeriodGb = effectiveGb;
  let monthlyEquivalentPrice = plan.price;

  if (plan.period === 'year') {
    monthlyEquivalentPrice = plan.price / 12;
    totalPeriodGb = plan.dataPeriod === 'annual_total' ? effectiveGb : effectiveGb * 12;
  }

  const unitPricePerGb = plan.price / totalPeriodGb;
  const monthlyEffectiveGb =
    plan.period === 'year' && plan.dataPeriod === 'annual_total'
      ? effectiveGb / 12
      : effectiveGb;

  return {
    unitPricePerGb: Number(unitPricePerGb.toFixed(3)),
    monthlyEquivalentPrice: Number(monthlyEquivalentPrice.toFixed(2)),
    monthlyEffectiveGb: Number(monthlyEffectiveGb.toFixed(1)),
    totalPeriodGb: Number(totalPeriodGb.toFixed(1)),
  };
}
