import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Nhóm sản phẩm (tab lọc). Thứ tự hiển thị theo `order`.
const categories = defineCollection({
  loader: file('src/content/categories.yaml'),
  schema: ({ image }) =>
    z.object({
    name: z.string(),
    /** Ảnh cảnh cho đầu trang nhóm và mega menu. */
    banner: image(),
    order: z.number(),
    /** Đoạn giới thiệu đầu trang nhóm (cũng dùng làm meta description nếu không có desc). */
    intro: z.string(),
    /** Meta description (50–160 ký tự) khi intro quá dài. */
    desc: z.string().optional(),
    /** Mô tả một dòng trong mega menu. */
    tagline: z.string(),
    /** Id biểu tượng nét mảnh trong components/layout/Icons.astro (cột "Sản phẩm" trang chủ). */
    icon: z.string().default("drop"),
    /** Bản tiếng Anh (Mỹ). slug = URL /en/products/<slug>. Thiếu = nhóm không có trang tiếng Anh. */
    en: z.object({ slug: z.string(), name: z.string(), tagline: z.string(), intro: z.string(), desc: z.string().optional() }).optional(),
  }),
});

// Giải pháp (/giai-phap/<id>): mảng HANAM tự thiết kế, sản xuất, thi công.
const solutions = defineCollection({
  loader: file('src/content/solutions.yaml'),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      name: z.string(),
      /** Mô tả ngắn trên thẻ (trang chủ, trang danh sách). */
      short: z.string(),
      /** Mô tả một dòng trong mega menu. */
      tagline: z.string(),
      intro: z.string(),
      /** Meta description (50–160 ký tự). Bỏ trống = dùng intro. */
      desc: z.string().optional(),
      image: image(),
      scope: z.array(z.string()),
      products: z.array(reference('categories')).default([]),
      /** Tên nhóm ảnh trong projects.yaml (trường `group`). */
      projects: z.array(z.string()).default([]),
      /** Bản tiếng Anh (Mỹ). slug = URL /en/solutions/<slug>. */
      en: z
        .object({ slug: z.string(), name: z.string(), short: z.string(), tagline: z.string(), intro: z.string(), desc: z.string().optional(), scope: z.array(z.string()) })
        .optional(),
    }),
});

// Mỗi sản phẩm là một file .md; tên file = slug URL (/san-pham/<slug>).
const products = defineCollection({
  loader: glob({ base: './src/content/products', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      category: reference('categories'),
      image: image(),
      /** Ảnh dạng chụp cảnh (cover) thay vì ảnh sản phẩm nền trắng (contain). */
      cover: z.boolean().default(false),
      summary: z.string(),
      specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      order: z.number().default(100),
      /** Ảnh tạm, chờ khách gửi ảnh thật. */
      tempImage: z.boolean().default(false),
      /** Tài liệu tải về (catalogue, hướng dẫn, chứng nhận) – file đặt trong public/tai-lieu/. Rỗng = ẩn tab Tài liệu. */
      docs: z.array(z.object({ label: z.string(), file: z.string() })).default([]),
      /** Bản tiếng Anh (Mỹ). slug = URL /en/products/<nhóm>/<slug>; body = phần Tổng quan (markdown đơn giản: **đậm**, đoạn văn). */
      en: z
        .object({
          slug: z.string(),
          name: z.string(),
          summary: z.string(),
          specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
          body: z.string().optional(),
        })
        .optional(),
    }),
});

// Ảnh công trình (gallery có lọc theo nhóm).
const projects = defineCollection({
  loader: file('src/content/projects.yaml'),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      group: z.string(),
      image: image(),
      caption: z.string(),
      en: z.object({ caption: z.string() }).optional(),
    }),
});

// Chứng nhận / hồ sơ pháp lý.
const certificates = defineCollection({
  loader: file('src/content/certificates.yaml'),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      name: z.string(),
      image: image(),
      /** Tên tiếng Anh; bỏ trống khi tên giống nhau (vd. ISO 9001:2015). */
      en: z.object({ name: z.string() }).optional(),
    }),
});

export const collections = { categories, products, projects, certificates, solutions };
