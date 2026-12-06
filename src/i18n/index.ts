// Đa ngôn ngữ: tiếng Việt (mặc định, URL gốc) + tiếng Anh Mỹ (URL /en/...).
// - Ngôn ngữ của trang suy ra từ URL (langOf) → component tự lấy, không phải truyền prop.
// - Chữ giao diện nằm trong ./ui.ts (vi + en cùng cấu trúc, TypeScript bắt thiếu khóa).
// - Nội dung (sản phẩm, nhóm, giải pháp, dự án) có khối `en:` ngay trong file content; xem lib/catalog.ts.
import { ui } from './ui';

export type Lang = 'vi' | 'en';
export const langs: Lang[] = ['vi', 'en'];

/** Mã ngôn ngữ cho <html lang>, hreflang, og:locale. */
export const locale = {
  vi: { html: 'vi', hreflang: 'vi-VN', og: 'vi_VN' },
  en: { html: 'en-US', hreflang: 'en-US', og: 'en_US' },
} as const;

export const langOf = (url: URL | string): Lang => {
  const p = typeof url === 'string' ? url : url.pathname;
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'vi';
};

/** Đường dẫn các trang tĩnh theo ngôn ngữ (slug tiếng Anh cho bản /en). */
export const paths = {
  home: { vi: '/', en: '/en' },
  about: { vi: '/gioi-thieu', en: '/en/about' },
  products: { vi: '/san-pham', en: '/en/products' },
  solutions: { vi: '/giai-phap', en: '/en/solutions' },
  projects: { vi: '/du-an', en: '/en/projects' },
  contact: { vi: '/lien-he', en: '/en/contact' },
  privacy: { vi: '/chinh-sach-bao-mat', en: '/en/privacy' },
} as const;
export type PageKey = keyof typeof paths;

export const href = (lang: Lang, key: PageKey, hash?: string) => paths[key][lang] + (hash ? `#${hash}` : '');

/** Trang tương ứng ở ngôn ngữ kia cho các trang tĩnh; trang động (sản phẩm, giải pháp) tự truyền `alt` cho Base. */
export function altPath(pathname: string): string {
  const p = pathname.replace(/\/$/, '') || '/';
  const from = langOf(p);
  const to: Lang = from === 'vi' ? 'en' : 'vi';
  for (const key of Object.keys(paths) as PageKey[]) if (paths[key][from] === p) return paths[key][to];
  return paths.home[to];
}

export const t = (lang: Lang) => ui[lang];
export type UI = (typeof ui)['vi'];

/** Hai văn phòng hiển thị ở trang Liên hệ / footer (kèm truy vấn Google Maps theo địa chỉ gốc). */
export const offices = (lang: Lang) => {
  const s = ui[lang].site;
  return [
    { key: 'trading', label: s.tradingLabel, address: s.tradingOffice, map: 'Feliz Homes, 297 Hoàng Mai, Hoàng Mai, Hà Nội' },
    { key: 'head', label: s.headLabel, address: s.headOffice, map: 'Số 7 Ngách 36 Ngõ 296 Minh Khai, Mai Động, Hoàng Mai, Hà Nội' },
  ];
};
