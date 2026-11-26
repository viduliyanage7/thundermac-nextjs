// app/mac/page.tsx
export const dynamic = 'force-dynamic';

import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import { ArrowLongRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import '../globals.css'; // Ensure global styles are imported
import ProductNavigator from './ProductNavigator';
type DataRow = {
    id: number;
    name: string;
    price: number | null;
    main_image: string;
    colours: string | null;
    color_images: string | null;
    storage_variants: string | null;
    Memory_variants: string | null;
    Connectivity_variants : string | null;
    case_size_variants: string | null;
} & RowDataPacket;

export default async function HomeMacMini() {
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
            c.name AS category_name,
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
        WHERE p.published = 1 AND sc.name = "mac-mini & mac-studio"
        GROUP BY p.id, p.name, price, main_image, c.name
        ORDER BY p.sort_order;
        `
    );

    return (
        <div>
            <ProductNavigator products={rows} category={"Mac Mini & Mac Studio"} />
            <div className="p-6 md:p-0 max-w-[2000px] mx-auto">
                <div className='pl-6 md:pl-20 flex flex-col items-center'>
                    <Link href="/Mac/mac-mini">
                        <div className='flex items-center text-[#171717] mt-10'>
                            <p>View More Mac Minis & Mac Studios</p>
                            <ArrowLongRightIcon className="w-5 h-5 ml-3" />
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
