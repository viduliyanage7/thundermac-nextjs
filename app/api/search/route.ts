import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

interface ProductResult {
  id: number;
  name: string;
  regular_price: number;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get('name');

  if (!name) {
    return NextResponse.json({ error: 'Missing search term' }, { status: 400 });
  }

  const query = `
SELECT 
            p.id,
            p.name,
            COALESCE(p.price, (
                SELECT pv_sub.regular_price
                FROM product_variations AS pv_sub
                WHERE pv_sub.product_id = p.id
                ORDER BY pv_sub.pv_id ASC
                LIMIT 1
            )) AS price,
            COALESCE((
                SELECT pi.img_name
                FROM productImages AS pi
                WHERE pi.product_id = p.id AND pi.\`primary\` = 1
                ORDER BY pi.av_id ASC
                LIMIT 1
            ), 'default.jpg') AS main_image,
            c.name AS category_name,
GROUP_CONCAT(
  DISTINCT CASE
    WHEN av.variant_name LIKE '%GB%' OR av.variant_name LIKE '%TB%' THEN av.variant_name
    ELSE NULL
  END
  ORDER BY
    CASE
      WHEN av.variant_name LIKE '%TB%' THEN CAST(SUBSTRING_INDEX(av.variant_name, 'T', 1) AS UNSIGNED) * 1024
      WHEN av.variant_name LIKE '%GB%' THEN CAST(SUBSTRING_INDEX(av.variant_name, 'G', 1) AS UNSIGNED)
      ELSE 999999
    END
  SEPARATOR ','
) AS storage_variants,
GROUP_CONCAT(
  DISTINCT CASE
    WHEN a.name = 'Memory' THEN av.variant_name
    ELSE NULL
  END
  ORDER BY av.variant_name
  SEPARATOR ','
) AS Memory_variants,


            GROUP_CONCAT(DISTINCT av.color_code) AS colours,
            GROUP_CONCAT(DISTINCT CONCAT(av.color_code, ':', pi.img_name) SEPARATOR '|') AS color_images
        FROM products AS p
            LEFT JOIN ProductSubCategories AS psc ON psc.product_id = p.id
            LEFT JOIN sub_category AS sc ON sc.id = psc.subcategory_id
            LEFT JOIN ProductCategories AS pc ON pc.product_id = p.id
            LEFT JOIN category AS c ON pc.category_id = c.id
            LEFT JOIN product_variant pv ON pv.product_id = p.id
            LEFT JOIN attribute_values av ON av.id = pv.variant_id
            LEFT JOIN attributes a ON a.id = av.attribute_id
            LEFT JOIN productImages pi ON pi.av_id = av.id AND pi.product_id = p.id AND pi.\`primary\` = 1
        WHERE p.published = 1 AND LOWER(p.name) LIKE LOWER(?)
        GROUP BY p.id, p.name, price, main_image, c.name;

  `;

  try {
    const [rows] = await pool.query<RowDataPacket[]>(query, [`%${name}%`]);
    const result = rows as ProductResult[];

    if (!result.length) {
      return NextResponse.json({ error: 'No products found' }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error('Error in product search:', err);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
