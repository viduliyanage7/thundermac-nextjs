import type { RowDataPacket } from 'mysql2';
import pool from './db';
import type { DefaultSelection } from './default-variant';

/**
 * The variation to preselect for each product: the cheapest one in stock that has a price,
 * otherwise the cheapest one with a price. Products with no priced variation are left out.
 */
export async function getDefaultSelections(productIds: number[]) {
  const selections = new Map<number, DefaultSelection>();
  if (!productIds.length) return selections;

  const [rows] = await pool.query<(RowDataPacket & {
    product_id: number;
    pv_id: number;
    regular_price: number | string;
    inventory: number | null;
    variant_name: string | null;
  })[]>(`
    SELECT pv.product_id, pv.pv_id, pv.regular_price, pv.inventory, av.variant_name
    FROM product_variations pv
    LEFT JOIN variation_attributes va ON va.pv_id = pv.pv_id
    LEFT JOIN attribute_values av ON av.id = va.variation_id
    WHERE pv.product_id IN (${productIds.map(() => '?').join(',')}) AND pv.regular_price > 0
    ORDER BY pv.product_id, COALESCE(pv.inventory, 0) > 0 DESC, pv.regular_price, pv.pv_id
  `, productIds);

  const chosen = new Map<number, number>();
  for (const row of rows) {
    const id = Number(row.product_id);
    if (!chosen.has(id)) {
      chosen.set(id, row.pv_id);
      selections.set(id, {
        price: Number(row.regular_price),
        variants: [],
        inStock: Number(row.inventory) > 0,
      });
    }
    if (chosen.get(id) === row.pv_id && row.variant_name) {
      selections.get(id)!.variants.push(row.variant_name.trim());
    }
  }
  return selections;
}
