// Server component (no "use client")
import ScrollButtons from './ScrollButtons.client';
import ProductCard from '../productCardHome';

import { getDefaultSelections } from '@/lib/catalog-card-prices';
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
  const selections = await getDefaultSelections(products.map(({ id }) => id));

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
                className="mb-3 snap-start flex-shrink-0 flex"
                style={{ width: '310px' }} // keep whatever width logic you prefer
              >
                <ProductCard
                  product={product}
                  options={options}
                  defaultPrice={selections.get(product.id)?.price ?? product.price ?? 0}
                  selection={selections.get(product.id)}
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
