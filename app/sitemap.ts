import type { MetadataRoute } from 'next';
import type { RowDataPacket } from 'mysql2';
import pool from '@/lib/db';
import { siteOrigin, storefrontPages } from '@/lib/seo';
import { getProductPath } from '@/lib/slug';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products] = await pool.query<(RowDataPacket & { id: number; name: string })[]>(
    'SELECT id, name FROM products WHERE published = 1 ORDER BY id',
  );

  const productUrls = Array.from(
    new Set(products.map(({ id, name }) => `${siteOrigin}${getProductPath(name, id)}`))
  );

  return [
    ...Object.keys(storefrontPages).map((path) => ({ url: new URL(path, siteOrigin).href })),
    ...productUrls.map((url) => ({ url })),
  ];
}
