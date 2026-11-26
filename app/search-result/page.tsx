// app/search-result/page.tsx
export const dynamic = 'force-dynamic';

import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import ProductCards from '../productCard';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Search | Thundermac',
  robots: { index: false },
};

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



// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function SearchResultPage({ searchParams }: any) {
  const term = (searchParams.q ?? '').trim();

  // Run a text search; do NOT compare to p.id
  const [rows] = await pool.query<DataRow[]>(
    `
    SELECT 
      p.id,
      p.name,
      COALESCE(
        p.price,
        (
          SELECT pv_sub.regular_price
          FROM product_variations AS pv_sub
          WHERE pv_sub.product_id = p.id
          ORDER BY pv_sub.pv_id ASC
          LIMIT 1
        )
      ) AS price,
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
WHERE p.published = 1
  AND LOWER(p.name) LIKE CONCAT('%', LOWER(?), '%')
    GROUP BY p.id, p.name, price, main_image, c.name
    ORDER BY p.id ASC;
    `,
    // first placeholder lets empty q return all items
    [term]
  );

  return (
    <div className="p-6 md:pl-20 md:pr-20 pt-10">
      <h1 className="text-3xl font-semibold mb-4">Search Results</h1>

      <form action="/search-result" method="GET" className="relative w-full max-w-xl mb-6">
        <input
          type="text"
          name="q" // ✅ match ?q=
          defaultValue={term}
          placeholder="Search products..."
          className="w-full text-2xl font-medium border-b border-gray-400 py-2 px-4 pr-20 bg-transparent text-left"
        />
        {term ? (
          <Link
            href="/search-result"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
          >
            Clear
          </Link>
        ) : (
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
          >
            Search
          </button>
        )}
      </form>

      {rows.length === 0 ? (
        <p>No products found{term ? ` for “${term}”` : ''}.</p>
      ) : (
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4">
          <ProductCards products={rows} />
        </div>
      )}
    </div>
  );
}
