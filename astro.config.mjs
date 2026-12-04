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
  // Song ngữ: tiếng Việt ở URL gốc, tiếng Anh dưới /en (định tuyến tự quản trong src/i18n vì slug tiếng Anh khác).
  // Cặp trang vi ↔ en khai báo bằng <link rel="alternate" hreflang> trong Base.astro (sitemap chỉ liệt kê URL).
  integrations: [sitemap()],
});
