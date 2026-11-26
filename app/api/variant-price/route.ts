import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

interface PriceResult {
  regular_price: number;
}

export async function POST(req: NextRequest) {
  const { productId, selectedVariants } = await req.json(); // selectedVariants = ['128GB', '512GB']
  if (!productId || !Array.isArray(selectedVariants) || selectedVariants.length === 0) {
    return NextResponse.json({ error: 'Missing data' }, { status: 400 });
  }

  const placeholders = selectedVariants.map(() => '?').join(',');
  const query = `
    SELECT pv.regular_price
    FROM product_variations pv
    JOIN (
      SELECT pv_id
      FROM variation_attributes va
      JOIN attribute_values av ON av.id = va.variation_id
      WHERE av.variant_name IN (${placeholders})
      GROUP BY va.pv_id
      HAVING COUNT(DISTINCT av.variant_name) = ?
    ) matched ON matched.pv_id = pv.pv_id
    WHERE pv.product_id = ?
    ORDER BY pv.pv_id
    LIMIT 1
  `;
  try {
    const [rows] = await pool.query<RowDataPacket[]>(query, [
      ...selectedVariants,
      selectedVariants.length,
      productId,
    ]);
    const result = rows as PriceResult[];
    if (!result.length) {
      return NextResponse.json({ error: 'No matching price found' }, { status: 404 });
    }

    return NextResponse.json(result[0]);
  } catch (err) {
    console.error('Error in price lookup:', err);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
