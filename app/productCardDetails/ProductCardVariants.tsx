import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import { getCardOptions } from './card-options';

type ProductRow = {
    id: number;
    name: string;
    description: string;
    short_description: string;
    inventory: number;
    price: number | null;
    main_image: string;
    attribute_name: string;
    attribute_type: number;
    variants: string | null;
    colours: string | null;
    upsellProIds: string | null;
} & RowDataPacket;

export async function getProductCardRows(productIds: number[]) {
    const ids = [...new Set(productIds)];
    const rowsByProduct = new Map<number, ProductRow[]>();
    if (!ids.length) return rowsByProduct;

    const placeholders = ids.map(() => '?').join(', ');
    const [rows] = await pool.query<ProductRow[]>(
        `
SELECT 
  p.id,
  p.name,
  p.inventory,
  COALESCE(p.price, (
      SELECT pv_sub.regular_price
      FROM product_variations AS pv_sub
      WHERE pv_sub.product_id = p.id
      ORDER BY pv_sub.pv_id ASC
      LIMIT 1
  )) AS price,
          COALESCE(
        (
            SELECT pi.img_name
            FROM productImages AS pi
            WHERE pi.product_id = p.id
              AND pi.\`default_img\` = 1
            ORDER BY pi.av_id ASC
            LIMIT 1
        ),
        (
            SELECT pi.img_name
            FROM productImages AS pi
            WHERE pi.product_id = p.id
              AND pi.\`primary\` = 1
            ORDER BY pi.av_id ASC
            LIMIT 1
        ),
        'default.jpg'
    ) AS main_image,
  a.name AS attribute_name,
  a.type AS attribute_type,

GROUP_CONCAT(
  DISTINCT CONCAT(av.variant_name, ':', IFNULL(av.color_code, ''), ':', COALESCE((
    SELECT image.img_name
    FROM productImages image
    WHERE image.product_id = p.id AND image.av_id = av.id AND image.\`primary\` = 1
    ORDER BY image.\`default_img\` DESC, image.img_name
    LIMIT 1
  ), ''))
  ORDER BY
    -- 0 = has color_code (sort first), 1 = no color_code (sort later)
    CASE WHEN av.color_code IS NULL OR av.color_code = '' THEN 1 ELSE 0 END,

    -- When color_code is present, sort by product image defaults & av_id
    CASE WHEN av.color_code IS NOT NULL AND av.color_code <> '' THEN pi.\`default_img\` END DESC,
    CASE WHEN av.color_code IS NOT NULL AND av.color_code <> '' THEN pi.av_id END ASC,

    -- Then (still only when present) sort by the color code itself
    CASE WHEN av.color_code IS NOT NULL AND av.color_code <> '' THEN av.color_code END,

    -- Finally, your existing size ordering
    CASE
      WHEN av.variant_name LIKE '%TB%' THEN CAST(SUBSTRING_INDEX(av.variant_name, 'T', 1) AS UNSIGNED) * 1024
      WHEN av.variant_name LIKE '%GB%' THEN CAST(SUBSTRING_INDEX(av.variant_name, 'G', 1) AS UNSIGNED)
      ELSE 999999
    END,
CASE
  WHEN av.variant_name REGEXP '^[0-9]+mm$'
    THEN CAST(REPLACE(av.variant_name, 'mm', '') AS UNSIGNED)
  ELSE NULL
END ASC,
    -- Wi-Fi before Cellular
    CASE
      WHEN av.variant_name LIKE '%Wi%-Fi%' AND av.variant_name NOT LIKE '%Cellular%' THEN 0
      ELSE 1
    END
) AS variants,


  GROUP_CONCAT(DISTINCT av.color_code) AS colours
FROM products AS p
LEFT JOIN product_variant AS pv ON pv.product_id = p.id
LEFT JOIN attribute_values AS av ON av.id = pv.variant_id
LEFT JOIN attributes AS a ON a.id = av.attribute_id
LEFT JOIN productImages pi ON pi.av_id = av.id AND pi.product_id = p.id AND pi.\`primary\` = 1
WHERE p.id IN (${placeholders})
GROUP BY p.id, a.name, a.type
ORDER BY p.id,
  CASE
    WHEN a.type = 1 THEN 0
    ELSE 1
  END
    `,
        ids
    );

    for (const row of rows) {
        const productRows = rowsByProduct.get(row.id);
        if (productRows) {
            productRows.push(row);
        } else {
            rowsByProduct.set(row.id, [row]);
        }
    }

    return rowsByProduct;
}

export function getCardData(rows: ProductRow[]) {
    const rawProduct = rows[0];
    if (!rawProduct) return null;

    const options = getCardOptions(rows.map(row => ({
        attribute_name: row.attribute_name,
        variants: row.variants ?? '',
    })));
    const defaultImage = options.find(group => group.isColor)?.items[0].image;
    return {
        product: {
            id: rawProduct.id,
            name: rawProduct.name,
            main_image: defaultImage || rawProduct.main_image,
            price: rawProduct.price ?? 0,
        },
        options,
        defaultVariants: options.filter(group => !group.isColor).map(group => group.items[0].name),
    };
}
