export type LineCategory = 'dedicated' | 'dedicated_bgp';
export type PlanPeriod = 'month' | 'year' | 'one_time';
export type DataPeriod = 'monthly_reset' | 'annual_total' | 'lifetime_quota';
export type CouponVerificationStatus =
  | 'recorded_pending_checkout'
  | 'snapshot_recorded'
  | 'no_coupon';

export interface ProviderRecord {
  id: string;
  slug: string;
  rankReference: number;
  name: string;
  englishName?: string;
  launchedYear: number;
  minMonthlyPrice: number;
  plansSummary: string;
  lineTypeRaw: string;
  lineCategory: LineCategory;
  protocolsRaw: string;
  protocols: string[];
  deviceLimitType: string;
  clientSupport: string;
  refundPolicy: string;
  dataUpdatedAt: string;
  officialProfileSummary: string;
  affiliateUrl: string;
  affiliateCode: string;
  discountCode: string | null;
  affiliateEnabled: boolean;
  affiliateStatus: string;
  specsRecordStatus: string;
  discountBenefit: string | null;
  discountEligibility: string | null;
  discountValidUntil: string | null;
  discountSource: string | null;
  discountVerifiedAt: string | null;
  discountVerificationStatus: CouponVerificationStatus;
  discountStatusLabel: string;
}

export interface PlanRecord {
  id: string;
  brandId: string;
  name: string;
  period: PlanPeriod;
  price: number;
  currency: string;
  dataGb: number;
  dataPeriod: DataPeriod;
  isPrimaryMonthly: boolean;
  note: string;
  sourceStatus: string;
  verifiedAt: string | null;
}

export interface CouponRecord {
  brandId: string;
  brandName: string;
  rankReference: number;
  discountCode: string | null;
  discountBenefit: string | null;
  eligibility: string | null;
  validPeriod: string | null;
  source: string | null;
  checkedAt: string | null;
  verificationStatus: CouponVerificationStatus;
  statusLabel: string;
}

export interface AffLinkEntry {
  brandId: string;
  brandName: string;
  affiliateUrl: string;
  affiliateCode: string;
  discountCode: string | null;
  sourceVersion: string;
  status: string;
  discountBenefit: string | null;
  discountEligibility: string | null;
  discountValidUntil: string | null;
  discountSource: string | null;
  discountVerifiedAt: string | null;
  discountVerificationStatus: CouponVerificationStatus;
  discountStatusLabel: string;
}

export type ArticleType =
  | '规格解析'
  | '成本精算'
  | '工程配置'
  | '协议实证'
  | '排障指南'
  | '对比决策'
  | '安全审计';

export type DomainCode = 'D1' | 'D2' | 'D3' | 'D4' | 'D5' | 'D6' | 'D7' | 'D8';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  codeBlock?: {
    lang: string;
    caption?: string;
    code: string;
  };
  bullets?: string[];
}

export interface ArticleEntry {
  id: string;
  slug: string;
  title: string;
  domainCode: DomainCode;
  domainSlug: string;
  domainName: string;
  hubPath: string;
  priority: 'P0' | 'P1' | 'P2';
  articleType: ArticleType;
  primaryKeyword: string;
  searchIntent: string;
  summary: string;
  diagramId: string;
  relatedBrands: string[];
  updatedAt: string;
  readingMinutes: number;
  sections: ArticleSection[];
  keyTakeaways: string[];
}

export interface FaqEntry {
  id: string;
  category: string;
  domainCode: DomainCode;
  question: string;
  answer: string;
  relatedHref: string;
  relatedLabel: string;
}

export interface DiagramMeta {
  id: string;
  domainCode: DomainCode;
  title: string;
  subtitle: string;
  mechanismNote: string;
  relatedHub: string;
  relatedArticleSlug: string;
}
