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
    <Link href={getProductPath(data?.product.name, id)} key={id} className="group block">
      <div className="relative h-full w-full overflow-hidden rounded-2xl bg-white p-4 pb-6 shadow motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-[1.015]">
        <div className="flex h-full flex-col items-start pl-0 pr-4">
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
