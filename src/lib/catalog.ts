import { getCollection, type CollectionEntry } from 'astro:content';

export type Product = CollectionEntry<'products'>;
export type Category = CollectionEntry<'categories'>;

export async function getCategories(): Promise<Category[]> {
  return (await getCollection('categories')).sort((a, b) => a.data.order - b.data.order);
}

export async function getProducts(): Promise<Product[]> {
  return (await getCollection('products')).sort((a, b) => a.data.order - b.data.order);
}

export const productUrl = (p: Product) => `/san-pham/${p.id}`;
