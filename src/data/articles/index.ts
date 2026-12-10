import type { ArticleEntry } from '@/types/core';
import { BATCH_D1_ARTICLES } from './batch-d1';
import { BATCH_D2_ARTICLES } from './batch-d2';
import { BATCH_D3_ARTICLES } from './batch-d3';
import { BATCH_D4_ARTICLES } from './batch-d4';
import { BATCH_D5_ARTICLES } from './batch-d5';
import { BATCH_D6_ARTICLES } from './batch-d6';
import { BATCH_D7_ARTICLES } from './batch-d7';
import { BATCH_D8_ARTICLES } from './batch-d8';

export const ALL_ARTICLES: ArticleEntry[] = [
  ...BATCH_D1_ARTICLES,
  ...BATCH_D2_ARTICLES,
  ...BATCH_D3_ARTICLES,
  ...BATCH_D4_ARTICLES,
  ...BATCH_D5_ARTICLES,
  ...BATCH_D6_ARTICLES,
  ...BATCH_D7_ARTICLES,
  ...BATCH_D8_ARTICLES,
];
