import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import { getProductSlug, slugifyProductName, stripProductSlugSuffix } from './slug';

type ProductIdentityRow = {
  id: number;
  name: string;
} & RowDataPacket;

export type ResolvedProduct = {
  id: number;
  name: string;
  canonicalSlug: string;
};

export async function resolveProductBySlug(
  rawSlug: string
): Promise<ResolvedProduct | null> {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    decoded = rawSlug;
  }

  const trimmed = decoded.trim();
  if (!trimmed) return null;

  if (/^\d+$/.test(trimmed)) {
    const id = Number(trimmed);
    if (!Number.isSafeInteger(id) || id <= 0) return null;

    const [rows] = await pool.query<ProductIdentityRow[]>(
      'SELECT id, name FROM products WHERE id = ? LIMIT 1',
      [id]
    );
    if (!rows.length) return null;
    const row = rows[0];
    return {
      id: row.id,
      name: row.name,
      canonicalSlug: getProductSlug(row.name) || String(row.id),
    };
  }

  const targetSlug = stripProductSlugSuffix(slugifyProductName(trimmed));
  if (!targetSlug) return null;

  const [rows] = await pool.query<ProductIdentityRow[]>(
    'SELECT id, name FROM products ORDER BY published DESC, id ASC'
  );

  const exactMatch = rows.find(
    (row) => slugifyProductName(row.name) === targetSlug
  );
  const match =
    exactMatch ??
    rows.find(
      (row) => `${slugifyProductName(row.name)}-${row.id}` === targetSlug
    );

  if (!match) return null;

  return {
    id: match.id,
    name: match.name,
    canonicalSlug: getProductSlug(match.name) || String(match.id),
  };
}
