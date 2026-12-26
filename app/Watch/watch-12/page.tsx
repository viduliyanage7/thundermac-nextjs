import { storefrontMetadata } from '@/lib/seo';

export const revalidate = 60;

import ProductCards from '@/app/productCard';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import Essentials from '../essentials';
import Breadcrumbs, { crumbsForPath } from '@/components/seo/Breadcrumbs';

export const metadata = storefrontMetadata("/watch/watch-12");

type DataRow = {
  id: number;
  name: string;
  price: number | null;
  main_image: string;
  colours: string | null;
  color_images: string | null;
  storage_variants: string | null;
  Memory_variants: string | null;
  case_size_variants: string | null;
} & RowDataPacket;

export default async function WatchSeries12Page() {
  const [rows] = await pool.query<DataRow[]>(`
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
    sc.name AS category_name,
    GROUP_CONCAT(
      DISTINCT CASE
        WHEN a.name = 'Storage' THEN av.variant_name
        ELSE NULL
      END
      ORDER BY av.variant_name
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
    GROUP_CONCAT(
      DISTINCT CASE
        WHEN a.name = 'Case Size' THEN av.variant_name
        ELSE NULL
      END
      ORDER BY av.variant_name
      SEPARATOR ','
    ) AS case_size_variants,
    GROUP_CONCAT(DISTINCT av.color_code) AS colours,
    GROUP_CONCAT(DISTINCT CONCAT(av.color_code, ':', pi.img_name) SEPARATOR '|') AS color_images
    FROM products AS p
    LEFT JOIN ProductSubCategories AS psc ON psc.product_id = p.id
    LEFT JOIN sub_category AS sc ON psc.subcategory_id = sc.id
    LEFT JOIN product_variant pv ON pv.product_id = p.id
    LEFT JOIN attribute_values av ON av.id = pv.variant_id
    LEFT JOIN attributes a ON a.id = av.attribute_id
    LEFT JOIN productImages pi ON pi.av_id = av.id AND pi.product_id = p.id AND pi.\`primary\` = 1
    WHERE p.published = 1 AND (sc.name = "Apple Watch Series 12" OR (sc.name = "Watch" AND p.name LIKE "%Series 12%"))
    GROUP BY p.id, p.name, price, main_image, sc.name
    ORDER BY p.sort_order;
  `);

  return (
    <div>
      <div className="md:p-0 max-w-[2000px] mx-auto mt-[200px] md:mt-[0px]">
        <div className="max-w-[1400px] w-full mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-4 mb-0 pb-7 lg:pt-20 items-center">
          <h1 className="md:text-[57px] font-bold text-left text-[37px]">Apple Watch Series 12</h1>
          <Breadcrumbs crumbs={crumbsForPath("/watch/watch-12")} />
        </div>

        <div className="pl-6 pr-6 md:pl-20 md:pr-20 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4">
          <ProductCards products={rows} />
        </div>
      </div>
      <Essentials />
    </div>
  );
}
