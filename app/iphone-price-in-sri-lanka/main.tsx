// app/mac/page.tsx
export const dynamic = 'force-dynamic';

import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import ProductCards from '../productCard';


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

export default async function IPhonePage() {
    const [rows] = await pool.query<DataRow[]>(
        `
        SELECT 
            p.id
        FROM products AS p
        LEFT JOIN ProductCategories AS pc ON pc.product_id = p.id
        LEFT JOIN category AS c ON pc.category_id = c.id
        WHERE p.published = 1 AND c.name = "iphone"
        GROUP BY p.id, c.name
        ORDER BY p.sort_order;
        `
    );
    return (
        <div className="mt-10 pl-4 pr-4 md:pl-20 md:pr-20  grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4">
            <ProductCards products={rows} />
        </div>
    );
}
