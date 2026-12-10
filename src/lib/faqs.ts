import faqsRaw from '@/data/faqs/faqs.json';
import type { DomainCode, FaqEntry } from '@/types/core';

const FAQS = faqsRaw as FaqEntry[];

export function getAllFaqs(): FaqEntry[] {
  return FAQS;
}

export function getFaqsByDomain(code: DomainCode): FaqEntry[] {
  return FAQS.filter((f) => f.domainCode === code);
}

export function getFaqsForArticle(href: string, domainCode: DomainCode, limit = 5): FaqEntry[] {
  const exact = FAQS.filter((f) => f.relatedHref === href);
  if (exact.length >= limit) return exact.slice(0, limit);
  const rest = FAQS.filter((f) => f.domainCode === domainCode && f.relatedHref !== href);
  return [...exact, ...rest].slice(0, limit);
}
