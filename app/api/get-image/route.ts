import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

interface VariantImageResult {
  mainImage: string;
  sub_images: string;
}

export async function POST(req: NextRequest) {
  const { productId, selectedColor } = await req.json();

  if (!productId || !selectedColor) {
    return NextResponse.json({ error: 'Missing productId or selectedColor' }, { status: 400 });
  }

  const query = `
SELECT
  (
    SELECT pi1.img_name
    FROM productImages pi1
    JOIN attribute_values av1 ON av1.id = pi1.av_id
    WHERE pi1.product_id = ?
      AND av1.variant_name = ?
      AND pi1.primary = 1
    LIMIT 1
  ) AS mainImage,

  (
    SELECT GROUP_CONCAT(pi2.img_name)
    FROM productImages pi2
    JOIN attribute_values av2 ON av2.id = pi2.av_id
    WHERE pi2.product_id = ?
      AND av2.variant_name = ?
      AND pi2.primary = 0
  ) AS sub_images

  `;

  try {
    const [rows] = await pool.query<RowDataPacket[]>(query, [
      productId,
      selectedColor,
      productId,
      selectedColor,
    ]);

    const result = rows as VariantImageResult[];
    if (!result.length || !result[0].mainImage) {
      return NextResponse.json({ error: 'Images not found for selected color' }, { status: 404 });
    }

    return NextResponse.json(result[0]);
  } catch (error) {
    console.error('DB error:', error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
