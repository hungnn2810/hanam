import { getCollection, type CollectionEntry } from 'astro:content';

export type Product = CollectionEntry<'products'>;
export type Category = CollectionEntry<'categories'>;
export type Solution = CollectionEntry<'solutions'>;
export type Project = CollectionEntry<'projects'>;

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export const getCategories = async (): Promise<Category[]> => (await getCollection('categories')).sort(byOrder);
export const getProducts = async (): Promise<Product[]> => (await getCollection('products')).sort(byOrder);
export const getSolutions = async (): Promise<Solution[]> => (await getCollection('solutions')).sort(byOrder);
export const getProjects = async (): Promise<Project[]> => (await getCollection('projects')).sort(byOrder);

// URL: /san-pham/<nhóm>/<sản-phẩm> – nhóm nằm trong URL để breadcrumb và SEO theo nhóm.
export const categoryUrl = (id: string) => `/san-pham/${id}`;
export const productUrl = (p: Product) => `/san-pham/${p.data.category.id}/${p.id}`;
export const solutionUrl = (id: string) => `/giai-phap/${id}`;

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
