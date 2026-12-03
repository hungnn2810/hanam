import type { APIRoute } from 'astro';

// Sinh robots.txt theo `site` (SITE_URL) để sitemap luôn đúng domain đang chạy.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
