import type { APIRoute } from 'astro';
import { SITE_ORIGIN } from '@/lib/nav';

export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /
Disallow: /go/
Disallow: /search/

Sitemap: ${SITE_ORIGIN}/sitemap-index.xml
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
