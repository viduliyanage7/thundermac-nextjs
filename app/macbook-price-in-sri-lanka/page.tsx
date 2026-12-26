// app/mac/page.tsx
export const revalidate = 60;

import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import ProductCards from '../productCard';
import InteractiveVideo from './videoComponent';
import MacEssentials from '../Mac/essentials';
import Breadcrumbs, { crumbsForPath } from '@/components/seo/Breadcrumbs';
import { storefrontMetadata } from '@/lib/seo';


export const metadata = storefrontMetadata("/macbook-price-in-sri-lanka");

type DataRow = {
  id: number;
  name: string;
  price: number | null;
  main_image: string;
  colours: string | null;
  color_images: string | null;
  storage_variants: string | null;
  Memory_variants: string | null;
  variants: string | null;
  case_size_variants: string | null;
} & RowDataPacket;


export default async function MacPage() {
  const [rows] = await pool.query<DataRow[]>(
    `
        SELECT 
            p.id
        FROM products AS p
            LEFT JOIN ProductCategories AS pc ON pc.product_id = p.id
            LEFT JOIN category AS c ON pc.category_id = c.id
        WHERE p.published = 1 AND c.name = "mac"
        GROUP BY p.id, c.name
        ORDER BY p.sort_order;
        `
  );


  return (
    <div className="md:p-0 max-w-[2000px] mx-auto mt-[200px] md:mt-[0px]">
      <div className="w-full mx-auto px-6 md:px-10 flex flex-col  md:flex-row justify-between items-left gap-1 mb-0 pb-7 lg:pt-20">
        <h1 className="text-[30px] lg:text-[57px]  font-bold text-left">MacBook Price in Sri Lanka</h1>
        <Breadcrumbs crumbs={crumbsForPath("/macbook-price-in-sri-lanka")} />
        <p className="text-[15px] leading-[19px] lg:text-[22px]  font-bold leading-7 text-left md:text-right md:mt-5">
          If you can dream it,<br />Mac can do it.
        </p>
      </div>




      {/* <div className='h-[100vh]'>
        <InteractiveVideo />
      </div> */}

      <div className="mt-10 pl-4 pr-4 md:pl-20 md:pr-20  grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4">
        <ProductCards products={rows} />
      </div>
      <MacEssentials />
      <section className="px-6 md:px-20 py-10 text-gray-700 text-[15px] leading-relaxed max-w-[1000px] mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Buy Your MacBook in Sri Lanka from ThunderMac</h2>
        <p>
          ThunderMac offers a complete range of Apple MacBooks in Sri Lanka — from the sleek and lightweight&nbsp;
          <strong>MacBook Air</strong> to the high-performance <strong>MacBook Pro</strong> powered by Apple silicon.
          We provide competitive <strong>MacBook prices in Sri Lanka</strong> along with official Apple warranty,
          installment plans, and after-sales support.
        </p>
        <p className="mt-3">
          Whether you’re looking for a <strong>MacBook Pro</strong>, a budget-friendly&nbsp;
          <strong>MacBook Air</strong>, or the latest <strong>MacBook Pro 16-inch</strong> model, ThunderMac is your trusted
          Apple reseller in Colombo. Explore genuine <strong>Apple MacBooks for sale in Sri Lanka</strong> and enjoy
          same-day delivery, affordable deals, and the best customer experience in the country.
        </p>
      </section>

    </div>
  );
}
