import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Nhóm sản phẩm (tab lọc). Thứ tự hiển thị theo `order`.
const categories = defineCollection({
  loader: file('src/content/categories.yaml'),
  schema: z.object({
    name: z.string(),
    order: z.number(),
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
    }),
});

export const collections = { categories, products, projects, certificates };
