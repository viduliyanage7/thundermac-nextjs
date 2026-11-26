import type { MetadataRoute } from 'next';
import type { RowDataPacket } from 'mysql2';
import pool from '@/lib/db';
import { siteOrigin, storefrontPages } from '@/lib/seo';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products] = await pool.query<(RowDataPacket & { id: number })[]>(
    'SELECT id FROM products WHERE published = 1 ORDER BY id',
  );

  return [
    ...Object.keys(storefrontPages).map((path) => ({ url: new URL(path, siteOrigin).href })),
    ...products.map(({ id }) => ({ url: `${siteOrigin}/product/${id}` })),
  ];
}
