import type { RowDataPacket } from 'mysql2';
import pool from './db';

type DefaultPriceRequest = {
  productId: number;
  variants: string[];
};

export async function getDefaultCardPrices(requests: DefaultPriceRequest[]) {
  const selections = requests.flatMap(({ productId, variants }) =>
    variants.map(name => [productId, name, variants.length] as const)
  );
  if (!selections.length) return new Map<number, number>();

  const selectionSql = selections
    .map(() => 'SELECT ? AS product_id, ? AS variant_name, ? AS required_count')
    .join(' UNION ALL ');
  const [rows] = await pool.query<(RowDataPacket & {
    product_id: number;
    regular_price: number | string | null;
  })[]>(`
    SELECT pv.product_id, pv.regular_price
    FROM product_variations pv
    JOIN (
      SELECT candidates.product_id, MIN(candidates.pv_id) AS pv_id
      FROM (
        SELECT variation.product_id, variation.pv_id
        FROM (${selectionSql}) selection
        JOIN product_variations variation ON variation.product_id = selection.product_id
        JOIN variation_attributes va ON va.pv_id = variation.pv_id
        JOIN attribute_values av ON av.id = va.variation_id
          AND av.variant_name = selection.variant_name
        GROUP BY variation.product_id, variation.pv_id
        HAVING COUNT(DISTINCT av.variant_name) = MAX(selection.required_count)
      ) candidates
      GROUP BY candidates.product_id
    ) matched ON matched.product_id = pv.product_id AND matched.pv_id = pv.pv_id
  `, selections.flat());

  const prices = new Map<number, number>();
  for (const row of rows) {
    if (row.regular_price !== null && Number.isFinite(Number(row.regular_price))) {
      prices.set(Number(row.product_id), Number(row.regular_price));
    }
  }
  return prices;
}
