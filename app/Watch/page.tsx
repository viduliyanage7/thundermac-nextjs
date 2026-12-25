import { storefrontMetadata } from '@/lib/seo';

// app/mac/page.tsx
export const revalidate = 60;

import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import ProductCards from '../productCard';
import Essentials from './essentials';
import InteractiveVideo from './videoComponent';
import Breadcrumbs, { crumbsForPath } from '@/components/seo/Breadcrumbs';

export const metadata = storefrontMetadata("/watch");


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

export default async function MacPage() {
    const [rows] = await pool.query<DataRow[]>(
        `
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
            LEFT JOIN ProductCategories AS pc ON pc.product_id = p.id
            LEFT JOIN category AS c ON pc.category_id = c.id
            LEFT JOIN product_variant pv ON pv.product_id = p.id
            LEFT JOIN attribute_values av ON av.id = pv.variant_id
            LEFT JOIN attributes a ON a.id = av.attribute_id
            LEFT JOIN productImages pi ON pi.av_id = av.id AND pi.product_id = p.id AND pi.\`primary\` = 1
        WHERE p.published = 1 AND c.name = "watch"
        GROUP BY p.id, p.name, price, main_image, c.name
        ORDER BY p.sort_order;
        `
    );

    return (
        <div className="md:p-0 max-w-[2000px] mx-auto mt-[200px] md:mt-[0px]">
            <div className="w-full mx-auto px-6 md:px-10 flex flex-col  md:flex-row justify-between items-left gap-1 mb-0 pb-7 lg:pt-20">
                <h1 className="text-[30px] lg:text-[57px]  font-bold text-left">Apple Watch</h1>
                <Breadcrumbs crumbs={crumbsForPath("/watch")} />
                <p className="text-[15px] leading-[19px] lg:text-[22px]  font-bold leading-7 text-left md:text-right md:mt-5">
                    The ultimate device<br />
                    for a healthy life.
                </p>
            </div>



            <div className='h-[100vh]'>
                <InteractiveVideo />
            </div>

            <div className="mt-10 pl-4 pr-4 md:pl-20 md:pr-20  grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4">
                <ProductCards products={rows} />
            </div>
            <Essentials />
        </div>
    );
}
