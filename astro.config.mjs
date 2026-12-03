// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URL gốc của site (canonical, OG, sitemap, robots, JSON-LD).
// Đặt SITE_URL trong biến build của Cloudflare khi chạy ở domain khác,
// ví dụ https://hanam.hungnn2810.workers.dev. Mặc định: domain chính thức.
const SITE_URL = (process.env.SITE_URL || 'https://hanam.pro.vn').replace(/\/+$/, '');

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
