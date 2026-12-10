import type { APIRoute } from 'astro';
import { getCoreProviders, getPlansForBrand } from '@/lib/core-guard';
import { getAllArticles } from '@/lib/articles';
import { getAllFaqs } from '@/lib/faqs';
import { DIAGRAMS } from '@/lib/diagrams';

export const GET: APIRoute = () => {
  const providers = getCoreProviders();
  const articles = getAllArticles();
  const faqs = getAllFaqs();

  const items = [
    ...providers.map((p) => {
      const plans = getPlansForBrand(p.id);
      return {
        kind: 'brand',
        title: `#${p.rankReference} ${p.name}${p.englishName ? ` (${p.englishName} / ${p.id})` : ` (${p.id})`} · ¥${p.minMonthlyPrice}起`,
        href: `/vault/${p.id}/`,
        keywords: `${p.name} ${p.englishName || ''} ${p.id} ${p.protocolsRaw} ${p.lineTypeRaw} ${p.discountCode || ''} ${plans.map((x) => x.name).join(' ')}`,
        snippet: p.plansSummary,
      };
    }),
    ...articles.map((a) => ({
      kind: 'article',
      title: `${a.id} · ${a.title}`,
      href: `/articles/${a.slug}/`,
      keywords: `${a.primaryKeyword} ${a.domainName} ${a.articleType} ${a.relatedBrands.join(' ')}`,
      snippet: a.summary,
    })),
    ...DIAGRAMS.map((d) => ({
      kind: 'diagram',
      title: `${d.id} · ${d.title}`,
      href: `/diagrams/#${d.id}`,
      keywords: `${d.domainCode} ${d.subtitle} ${d.mechanismNote}`,
      snippet: `${d.subtitle} — ${d.mechanismNote}`,
    })),
    ...faqs.map((f) => ({
      kind: 'faq',
      title: `${f.id} · ${f.question}`,
      href: f.relatedHref,
      keywords: `${f.category} ${f.domainCode}`,
      snippet: f.answer,
    })),
  ];

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
