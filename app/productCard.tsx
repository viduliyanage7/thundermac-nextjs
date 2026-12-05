import Link from 'next/link';
import { getDefaultCardPrices } from '@/lib/catalog-card-prices';
import { getProductPath } from '@/lib/slug';
import { getCardData, getProductCardRows } from './productCardDetails/ProductCardVariants';
import ProductDetails from './productCardDetails/ProductDetails';

export default async function ProductCards({ products }: { products: { id: number }[] }) {
  const rowsByProduct = await getProductCardRows(products.map(({ id }) => id));

  const cards = products.map(({ id }) => ({ id, data: getCardData(rowsByProduct.get(id) ?? []) }));
  const prices = await getDefaultCardPrices(cards.flatMap(({ id, data }) =>
    data ? [{ productId: id, variants: data.defaultVariants }] : []
  ));

  return cards.map(({ id, data }) => (
    <Link href={getProductPath(data?.product.name, id)} key={id} className="group block rounded-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-4">
      <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-white p-3 ring-1 ring-black/[0.04] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.12)] transition-shadow duration-500 group-hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-20px_rgba(0,0,0,0.22)]">
        <div className="flex h-full flex-col">
          {data ? (
            <ProductDetails
              product={data.product}
              options={data.options}
              defaultPrice={prices.get(id) ?? data.product.price}
            />
          ) : (
            <div className="p-10">Product not found.</div>
          )}
        </div>
      </div>
    </Link>
  ));
}
