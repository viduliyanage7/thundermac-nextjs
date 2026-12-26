export const dynamic = 'force-dynamic';

import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import ProductDetails from './ProductDetails';
import Image from 'next/image';
import AddToCartButton from './AddToCartButton';
import MainDescription from './MainDescription';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { cache } from 'react';
import { siteOrigin } from '@/lib/seo';
import { draftToPlainText, truncateAtWord } from '@/lib/draft';
import { getDefaultSelections } from '@/lib/catalog-card-prices';
import JsonLd from '@/components/seo/JsonLd';
import Breadcrumbs, { crumbsForPath } from '@/components/seo/Breadcrumbs';
import { resolveProductBySlug } from '@/lib/productLookup';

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
  sub_images?: string;
  variants: string | null;
  colours: string | null;
  upsellProIds: string | null;
  pre_order: boolean;
  published: number;
} & RowDataPacket;
type VariantGroup = {
  attribute_name: string;
  variants: string;
};
type ProductFactsRow = {
  brand: string | null;
  category: string | null;
  pre_owned: number;
} & RowDataPacket;
type ProductPageProps = { params: Promise<{ slug: string }> };

const retiredProducts: Record<string, string> = {
  'iphone-15': '/iphone/iphone-15',
  'iphone-15-price-in-sri-lanka': '/iphone/iphone-15',
};

const getProductRows = cache(async (slug: string) => {
  const resolved = await resolveProductBySlug(slug);
  if (!resolved) {
    // Retired product URLs that still appear in search results.
    const moved = retiredProducts[slug];
    if (moved) permanentRedirect(moved);
    notFound();
  }

  if (slug !== resolved.canonicalSlug) {
    permanentRedirect(`/products/${resolved.canonicalSlug}`);
  }

  const [rows] = await pool.query<ProductRow[]>(
    `
SELECT 
  p.id,
  p.name,
  p.inventory,
  p.short_description,
  p.description,
  p.pre_order,
  p.published,
  COALESCE(p.price, (
      SELECT pv_sub.regular_price
      FROM product_variations AS pv_sub
      WHERE pv_sub.product_id = p.id
      ORDER BY pv_sub.pv_id ASC
      LIMIT 1
  )) AS price,
   (
  SELECT pi.img_name
  FROM productImages AS pi
  WHERE pi.product_id = p.id
    AND pi.primary = 1
  ORDER BY pi.av_id ASC
  LIMIT 1
) AS main_image,


  (
      SELECT GROUP_CONCAT(pi.img_name)
      FROM productImages pi
      WHERE pi.product_id = p.id
        AND pi.primary = 0
        AND pi.av_id = (
            SELECT MIN(pi2.av_id)
            FROM productImages pi2
            WHERE pi2.product_id = p.id
        )
  ) AS sub_images,
  a.name AS attribute_name,
  a.type AS attribute_type,
GROUP_CONCAT(DISTINCT pu.upsellProId) AS upsellProIds,
GROUP_CONCAT(
  DISTINCT CONCAT(av.variant_name, ':', IFNULL(av.color_code, ''))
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
LEFT JOIN product_upSells AS pu ON pu.mainProductId = p.id
LEFT JOIN productImages pi ON pi.av_id = av.id AND pi.product_id = p.id
WHERE p.id = ?
GROUP BY p.id, a.name, a.type
ORDER BY
  CASE
    WHEN a.type = 1 THEN 0
    ELSE 1
  END
    `,
    [resolved.id]
  );

  if (!rows.length) notFound();

  // Price, stock and preselected options all come from the same variation.
  const selection = (await getDefaultSelections([resolved.id])).get(resolved.id);
  const row = rows[0];
  const price = Number(selection?.price ?? row.price ?? 0);
  const inStock = Number(row.inventory) > 0 && (selection?.inStock ?? true);
  // Pre-order pages do not show a price.
  const showsPrice = !row.pre_order && price > 0;

  return { rows, canonicalSlug: resolved.canonicalSlug, selection, price, inStock, showsPrice };
});

const imageUrl = (file: string) => `https://web.thundermac.com/img/${encodeURIComponent(file)}`;

/** "{name} Price in Sri Lanka | Thundermac", dropping parts that would make it too long. */
function productTitle(name: string, showsPrice: boolean): string {
  const priced = `${name.trim()} ${showsPrice ? 'Price ' : ''}in Sri Lanka`;
  const branded = `${priced} | Thundermac`;
  if (branded.length <= 60) return branded;
  return priced.length <= 60 ? priced : name.trim();
}

function productDescription(product: ProductRow, showsPrice: boolean): string {
  const text =
    draftToPlainText(product.short_description) || draftToPlainText(product.description);
  const name = product.name.trim();
  return text
    ? truncateAtWord(text.startsWith(name) ? text : `${name}: ${text}`)
    : `View ${showsPrice ? 'the price, ' : ''}options and availability for ${name} at Thundermac in Sri Lanka.`;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { rows, canonicalSlug, showsPrice } = await getProductRows(slug);
  const product = rows[0];
  const title = productTitle(product.name, showsPrice);
  const description = productDescription(product, showsPrice);
  const canonicalUrl = new URL(`/products/${canonicalSlug}`, siteOrigin);
  const images = product.main_image
    ? [{ url: imageUrl(product.main_image), alt: product.name }]
    : undefined;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl.href,
      siteName: 'Thundermac',
      type: 'website',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
    robots: Number(product.published) === 1 ? undefined : { index: false },
  };
}

async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const { rows, canonicalSlug, selection, price, inStock, showsPrice } = await getProductRows(slug);
  const rawProduct = rows[0];
  const product = {
    ...rawProduct,
    price,
    inventory: inStock ? rawProduct.inventory : 0,
  };
  const variantGroups: VariantGroup[] = rows.map(row => ({
    attribute_name: row.attribute_name,
    variants: row.variants ?? ''
  }));
  const upsellProductIds = rawProduct.upsellProIds
    ? rawProduct.upsellProIds.split(',').map(id => parseInt(id)).filter(Boolean)
    : [];

  let upsellProducts: ProductRow[] = [];

  if (upsellProductIds.length > 0) {
    const [upsellRows] = await pool.query<ProductRow[]>(
      `
        SELECT 
            id,
            name,
            COALESCE(price, (
                SELECT pv_sub.regular_price
                FROM product_variations AS pv_sub
                WHERE pv_sub.product_id = products.id
                ORDER BY pv_sub.pv_id ASC
                LIMIT 1
            )) AS price,
(
  SELECT pi.img_name
  FROM productImages AS pi
  WHERE pi.product_id = products.id
    AND pi.primary = 1
  ORDER BY pi.av_id ASC
  LIMIT 1
) AS main_image
        FROM products
        WHERE id IN (${upsellProductIds.map(() => '?').join(',')})
        `,
      upsellProductIds
    );
    const upsellSelections = await getDefaultSelections(upsellProductIds);
    for (const item of upsellRows) {
      item.price = upsellSelections.get(item.id)?.price ?? Number(item.price ?? 0);
    }
    upsellProducts = upsellRows;
  }

  const [factRows] = await pool.query<ProductFactsRow[]>(
    `
      SELECT
        (SELECT b.name FROM brand b WHERE b.id = p.brand_id) AS brand,
        (
          SELECT c.name FROM ProductCategories pc
          JOIN category c ON c.id = pc.category_id
          WHERE pc.product_id = p.id AND c.name <> 'pre-owned'
          LIMIT 1
        ) AS category,
        EXISTS (
          SELECT 1 FROM ProductCategories pc
          JOIN category c ON c.id = pc.category_id
          WHERE pc.product_id = p.id AND c.name = 'pre-owned'
        ) AS pre_owned
      FROM products p WHERE p.id = ?
    `,
    [rawProduct.id]
  );
  const facts = factRows[0];

  const url = new URL(`/products/${canonicalSlug}`, siteOrigin).href;
  const images = [rawProduct.main_image, ...(rawProduct.sub_images?.split(',') ?? [])]
    .filter(Boolean)
    .map(imageUrl);
  // Google rejects a Product without an offer, so unpriced pages get none.
  const productSchema = showsPrice ? {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name.trim(),
    description: productDescription(rawProduct, showsPrice),
    ...(images.length ? { image: images } : {}),
    ...(facts?.brand ? { brand: { '@type': 'Brand', name: facts.brand.trim() } } : {}),
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'LKR',
      price,
      availability: `https://schema.org/${inStock ? 'InStock' : 'OutOfStock'}`,
      ...(facts?.pre_owned ? { itemCondition: 'https://schema.org/UsedCondition' } : {}),
    },
  } : null;
  const section = facts?.category?.toLowerCase();

  return (
    <div className="p-3 md:p-20 2xl:pl-[10%] 2xl:pr-[10%] grid grid-cols-1 md:grid-cols-4 gap-10">
      {productSchema && <JsonLd data={productSchema} />}
      <Breadcrumbs
        crumbs={[
          ...crumbsForPath(section ? `/${section}` : '/'),
          { name: product.name.trim(), path: `/products/${canonicalSlug}` },
        ]}
      />

      {/* ProductDetails – 75% */}
      <div className="md:col-span-3">
        <ProductDetails product={product} variantGroups={variantGroups} selection={selection} />
      </div>

      {/* UpsellProducts – 25% */}
      <div className="md:col-span-1">
        <p className="text-[18px] font-bold">You May Also Like This...</p>
        {upsellProducts.length > 0 && (
          <div className="grid grid-cols-1 gap-4 py-5">
            {upsellProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white p-3 rounded-lg shadow flex gap-4 items-center"
              >
                <div className="w-[100px] h-[100px] flex-shrink-0 flex items-center justify-center">
                  <Image
                    src={`https://web.thundermac.com/img/${item.main_image}`}
                    alt={item.name}
                    width={100}
                    height={100}
                    className="object-contain max-h-full"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-[#0071E3] font-semibold text-[15px]">
                    {Number(item.price) > 0
                      ? `Rs ${Number(item.price).toLocaleString('en-US')}`
                      : 'Contact us for price'}
                  </p>
                  <AddToCartButton
                    productId={item.id}
                    name={item.name}
                    price={item.price ?? 0}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MainDescription – below, still 75% */}
      <div className="md:col-span-3">
        <MainDescription product={product} />
      </div>
    </div>
  );
}

export default ProductPage;
