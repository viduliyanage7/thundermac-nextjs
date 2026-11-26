// Server component (no "use client")
import ScrollButtons from './ScrollButtons.client';
import ProductCard from '../productCardHome';

import { getDefaultCardPrices } from '@/lib/catalog-card-prices';
import { getHomeCardOptions, type HomeCardProduct } from './card-options';

export type DataRow = HomeCardProduct;

export default async function ProductNavigator({
  products,
  category,
}: {
  products: DataRow[];
  category: string;
}) {
  const scrollId = `product-scroll-${encodeURIComponent(category)}`;

  const cards = products.map(product => ({ product, options: getHomeCardOptions(product) }));
  const prices = await getDefaultCardPrices(cards.map(({ product, options }) => ({
    productId: product.id,
    variants: Object.values(options).flatMap(list => list.slice(0, 1)),
  })));

  return (
    <div className="pt-10 relative">
      <div className="p-6 md:p-0 max-w-[2000px] mx-auto pl-6 pr-6 md:pl-20 md:pr-20 mb-4 flex justify-between items-center">
        <p className="text-[40px] font-bold">{category}</p>

        {/* ⬇️ just the extracted client piece */}
        <ScrollButtons targetId={scrollId} />
      </div>

      <div className="md:p-0 max-w-[10000px] mx-auto">
        <div id={scrollId} className="overflow-x-auto scrollbar-hide">
          <div className="flex space-x-4 snap-x snap-mandatory pl-6 md:pl-[5%]">
            {cards.map(({ product, options }) => (
              <div
                key={product.id}
                className="mb-3 h-full snap-start flex-shrink-0 bg-white rounded-3xl shadow-md flex flex-col justify-between"
                style={{ width: '310px' }} // keep whatever width logic you prefer
              >
                <ProductCard
                  product={product}
                  options={options}
                  defaultPrice={prices.get(product.id) ?? product.price ?? 0}
                />
              </div>
            ))}
            <div className="flex-shrink-0" style={{ width: '5%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
