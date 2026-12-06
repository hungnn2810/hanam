// Dữ liệu sản phẩm / nhóm / giải pháp / dự án / chứng nhận ĐÃ CHỌN NGÔN NGỮ.
// Component gọi getCatalog(lang) rồi dùng thẳng `x.name`, `x.url`… – không tự ghép URL hay chọn trường `en`.
// Bản tiếng Anh lấy từ khối `en:` trong file content; mục nào thiếu `en` thì không có ở bản tiếng Anh.
import { getCollection, type CollectionEntry } from 'astro:content';
import { paths, type Lang } from '@/i18n';
import { ui } from '@/i18n/ui';

type Spec = { label: string; value: string };

export interface Cat {
  id: string;
  slug: string;
  url: string;
  name: string;
  tagline: string;
  intro: string;
  /** Meta description: desc nếu có, không thì intro. */
  desc: string;
  icon: string;
  banner: ImageMetadata;
}
export interface Prod {
  id: string;
  slug: string;
  url: string;
  name: string;
  summary: string;
  specs: Spec[];
  brand?: string;
  docs: { label: string; file: string }[];
  image: ImageMetadata;
  cover: boolean;
  tempImage: boolean;
  cat: Cat;
  /** Entry gốc – bản tiếng Việt render phần Tổng quan bằng `render(entry)`. */
  entry: CollectionEntry<'products'>;
  /** Tổng quan tiếng Anh đã chuyển sang HTML (markdown đơn giản). */
  bodyHtml?: string;
  hasBody: boolean;
}
export interface Sol {
  id: string;
  slug: string;
  url: string;
  name: string;
  short: string;
  tagline: string;
  intro: string;
  /** Meta description: desc nếu có, không thì intro. */
  desc: string;
  scope: string[];
  image: ImageMetadata;
  /** id nhóm sản phẩm liên quan. */
  cats: string[];
  /** Tên nhóm ảnh (khóa tiếng Việt trong projects.yaml). */
  groups: string[];
}
export interface Proj {
  id: string;
  /** Khóa nhóm (tiếng Việt, dùng để lọc/ghép). */
  group: string;
  /** Tên nhóm hiển thị theo ngôn ngữ. */
  groupLabel: string;
  caption: string;
  image: ImageMetadata;
}
export interface Cert {
  id: string;
  name: string;
  image: ImageMetadata;
}
export interface Catalog {
  cats: Cat[];
  products: Prod[];
  sols: Sol[];
  projects: Proj[];
  certs: Cert[];
}

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

/** Markdown tối giản cho phần Tổng quan tiếng Anh: đoạn văn + **đậm**. */
const md = (s: string) =>
  s
    .trim()
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</p>`)
    .join('');

const cache = new Map<Lang, Promise<Catalog>>();
export const getCatalog = (lang: Lang) => {
  if (!cache.has(lang)) cache.set(lang, load(lang));
  return cache.get(lang)!;
};

async function load(lang: Lang): Promise<Catalog> {
  const en = lang === 'en';
  const P = paths.products[lang];
  const S = paths.solutions[lang];

  const cats: Cat[] = (await getCollection('categories'))
    .sort(byOrder)
    .filter((c) => !en || c.data.en)
    .map((c) => {
      const d = c.data;
      const slug = en ? d.en!.slug : c.id;
      return {
        id: c.id,
        slug,
        url: `${P}/${slug}`,
        name: en ? d.en!.name : d.name,
        tagline: en ? d.en!.tagline : d.tagline,
        intro: en ? d.en!.intro : d.intro,
        desc: en ? (d.en!.desc ?? d.en!.intro) : (d.desc ?? d.intro),
        icon: d.icon,
        banner: d.banner,
      };
    });
  const catById = new Map(cats.map((c) => [c.id, c]));

  const products: Prod[] = (await getCollection('products'))
    .sort(byOrder)
    .filter((p) => catById.has(p.data.category.id) && (!en || p.data.en))
    .map((p) => {
      const d = p.data;
      const cat = catById.get(d.category.id)!;
      const slug = en ? d.en!.slug : p.id;
      const specs = en ? d.en!.specs : d.specs;
      const body = en ? d.en!.body : p.body;
      return {
        id: p.id,
        slug,
        url: `${cat.url}/${slug}`,
        name: en ? d.en!.name : d.name,
        summary: en ? d.en!.summary : d.summary,
        specs,
        brand: specs.find((s) => s.label === 'Thương hiệu' || s.label === 'Brand')?.value,
        docs: d.docs,
        image: d.image,
        cover: d.cover,
        tempImage: d.tempImage,
        cat,
        entry: p,
        bodyHtml: en && body ? md(body) : undefined,
        hasBody: !!body?.trim(),
      };
    });

  const sols: Sol[] = (await getCollection('solutions'))
    .sort(byOrder)
    .filter((s) => !en || s.data.en)
    .map((s) => {
      const d = s.data;
      const e = d.en;
      const slug = en ? e!.slug : s.id;
      return {
        id: s.id,
        slug,
        url: `${S}/${slug}`,
        name: en ? e!.name : d.name,
        short: en ? e!.short : d.short,
        tagline: en ? e!.tagline : d.tagline,
        intro: en ? e!.intro : d.intro,
        desc: en ? (e!.desc ?? e!.intro) : (d.desc ?? d.intro),
        scope: en ? e!.scope : d.scope,
        image: d.image,
        cats: d.products.map((r) => r.id).filter((id) => catById.has(id)),
        groups: d.projects,
      };
    });

  const groupLabel = ui[lang].gallery.groups;
  const projects: Proj[] = (await getCollection('projects'))
    .sort(byOrder)
    .filter((p) => !en || p.data.en)
    .map((p) => ({
      id: p.id,
      group: p.data.group,
      groupLabel: groupLabel[p.data.group] ?? p.data.group,
      caption: en ? p.data.en!.caption : p.data.caption,
      image: p.data.image,
    }));

  const certs: Cert[] = (await getCollection('certificates')).sort(byOrder).map((c) => ({
    id: c.id,
    name: (en && c.data.en?.name) || c.data.name,
    image: c.data.image,
  }));

  return { cats, products, sols, projects, certs };
}

/** Sản phẩm/nhóm/giải pháp tương ứng ở ngôn ngữ kia (cho nút chuyển ngôn ngữ và hreflang). */
export async function counterpart(kind: 'cat' | 'product' | 'sol', id: string, to: Lang) {
  const c = await getCatalog(to);
  const list: { id: string; url: string }[] = kind === 'cat' ? c.cats : kind === 'product' ? c.products : c.sols;
  return list.find((x) => x.id === id)?.url;
}

/** BreadcrumbList JSON-LD từ danh sách [tên, đường dẫn]. */
export function breadcrumbLd(site: URL, items: [name: string, path: string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: new URL(path, site).href,
    })),
  };
}
