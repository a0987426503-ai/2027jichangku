import type { ArticleEntry, DomainCode } from '@/types/core';
import { ALL_ARTICLES } from '@/data/articles/index';

export function getAllArticles(): ArticleEntry[] {
  return ALL_ARTICLES;
}

export function getArticleBySlug(slug: string): ArticleEntry | undefined {
  return ALL_ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByDomain(domainCode: DomainCode): ArticleEntry[] {
  return ALL_ARTICLES.filter((a) => a.domainCode === domainCode);
}

export function getArticlesForBrand(brandId: string): ArticleEntry[] {
  return ALL_ARTICLES.filter((a) => a.relatedBrands.includes(brandId));
}

export function getRelatedArticles(article: ArticleEntry, limit = 6): ArticleEntry[] {
  const sameDomain = ALL_ARTICLES.filter(
    (a) => a.domainCode === article.domainCode && a.id !== article.id
  );
  return sameDomain.slice(0, limit);
}
