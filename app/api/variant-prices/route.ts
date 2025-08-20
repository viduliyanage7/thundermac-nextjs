import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

interface PriceMap {
  [variantName: string]: number;
}

export async function POST(req: NextRequest) {
  const { productId } = await req.json();
  if (!productId) {
    return NextResponse.json({ error: 'Missing productId' }, { status: 400 });
  }

  const query = `
  SELECT a.name AS attribute_name, av.variant_name, pv.regular_price
  FROM product_variations pv
  JOIN variation_attributes va ON pv.pv_id = va.pv_id
  JOIN attribute_values av ON av.id = va.variation_id
  JOIN attributes a ON a.id = av.attribute_id
  WHERE pv.product_id = ?
`;




  try {
    const [rows] = await pool.query<RowDataPacket[]>(query, [productId]);

    const priceMap: PriceMap = {};
    rows.forEach((row) => {
      const key = `${row.attribute_name}-${row.variant_name}`;
      priceMap[key] = Number(row.regular_price);
    });

    return NextResponse.json(priceMap);
  } catch (err) {
    console.error('Error fetching all variant prices:', err);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
