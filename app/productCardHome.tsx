'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProductPath } from '@/lib/slug';

import type { getHomeCardOptions, HomeCardProduct } from './Home/card-options';

function ProductCard({ product, options, defaultPrice }: {
  product: HomeCardProduct;
  options: ReturnType<typeof getHomeCardOptions>;
  defaultPrice: number;
}) {
  const colors = product.colours?.split(',').map(color => color.trim()).filter(Boolean) ?? [];
  const {
    sortedStorageVariants,
    sortedMemoryVariants,
    sortedConnectivityVariants,
    sortedCaseSizeVariants,
  } = options;

  const [selectedColor, setSelectedColor] = useState<string | null>(colors[0] ?? null);
  const [selectedStorage, setSelectedStorage] = useState(sortedStorageVariants[0]);
  const [selectedMemory, setSelectedMemory] = useState(sortedMemoryVariants[0]);
  const [selectedConnectivity, setSelectedConnectivity] = useState(sortedConnectivityVariants[0]);
  const [selectedCaseSize, setSelectedCaseSize] = useState(sortedCaseSizeVariants[0]);

  // Map color → image
  const colorImageMap = useMemo(() => {
    return (product.color_images || '')
      .split('|')
      .reduce((acc, pair) => {
        const [color, img] = pair.split(':');
        if (color && img) acc[color.trim()] = img.trim();
        return acc;
      }, {} as Record<string, string>);
  }, [product.color_images]);

  const imageToShow =
    (selectedColor && colorImageMap[selectedColor]) ||
    (colors[0] && colorImageMap[colors[0]]) ||
    product.main_image;

  const [quotedPrice, setQuotedPrice] = useState<{ request: string; price: number } | null>(null);
  const selections = [
    [sortedStorageVariants, selectedStorage],
    [sortedMemoryVariants, selectedMemory],
    [sortedConnectivityVariants, selectedConnectivity],
    [sortedCaseSizeVariants, selectedCaseSize],
  ] as const;
  const selectedVariants = selections.flatMap(([list, selected]) =>
    list.length ? [list.includes(selected) ? selected : list[0]] : []
  );
  const request = selections.some(([list, selected]) => list.includes(selected) && selected !== list[0])
    ? JSON.stringify({ productId: product.id, selectedVariants })
    : null;
  const price = request && request === quotedPrice?.request ? quotedPrice.price : defaultPrice;

  useEffect(() => {
    if (!request) return;
    const controller = new AbortController();

    fetch('/api/variant-price', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: request,
      signal: controller.signal,
    }).then(async response => {
      const data = response.ok ? await response.json() : null;
      const fallback = product.price ?? 0;
      const variantPrice = data?.regular_price != null ? Number(data.regular_price) : fallback;
      if (!controller.signal.aborted) {
        setQuotedPrice({ request, price: Number.isFinite(variantPrice) ? variantPrice : fallback });
      }
    }).catch(error => {
      if (!controller.signal.aborted) console.error('Error fetching variant price:', error);
    });

    return () => controller.abort();
  }, [request, product.price]);

  return (
    <Link href={getProductPath(product.name, product.id)} key={product.id} className="group flex w-full flex-col">
      <div className="relative bg-white rounded-3xl p-4 pb-6 w-full flex-1 cursor-pointer shadow transition transform-gpu will-change-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)] hover:scale-[1.015] overflow-hidden flex flex-col justify-between">
        {/* product image */}
        <div className="flex flex-col items-center justify-between flex-1">
          <Image
            src={`https://web.thundermac.com/img/${imageToShow}`}
            alt="product_img"
            width={300}
            height={300}
            className="object-contain"
          />

          <div className="pl-0 pr-4 flex flex-col h-full items-start w-full">
            <p className="mt-5 text-[20px] font-medium text-[#1D1D1F] h-[50px] overflow-hidden text-ellipsis leading-[1.2] line-clamp-2">
              {product.name}
            </p>

            {/* Price sections */}
            <div className="flex flex-col bg-[#EAF5FF] p-2 pl-3 text-[#0071E3] font-bold rounded-lg mt-4">
              <p className="text-[15px]">Special Cash Offer</p>
              <p className="text-[15px] lg:text-[22px]">
                {price !== null
                  ? price > 0
                    ? `Rs ${Number(price).toLocaleString('en-US')}.00`
                    : 'Not Available'
                  : 'Select a variant to see price'}
              </p>
            </div>

            <div className="flex flex-col pl-3 mt-4 font-semi-bold text-[#6E6E73] leading-[15px] mb-4">
              <p className="text-[15px]">Original Price</p>
              <p className="mt-2 text-[15px] lg:text-[22px]">
                {price !== null
                  ? price > 0
                    ? `Rs ${(Math.ceil((Number(price) * 1.03) / 1000) * 1000).toLocaleString('en-US')}.00`
                    : 'Not Available'
                  : 'Select a variant to see price'}
              </p>
            </div>

            {/* Variant selectors */}
            <div className="w-full mt-auto space-y-4">
              {/* Colors */}
              {colors.length > 1 && (
                <div>
                  <p className="text-sm font-medium mb-2">Color</p>
                  <div className="flex flex-wrap gap-2">
                    {colors.slice(0, 4).map((color, idx) => {
                      const isSelected = selectedColor === color;
                      return (
                        <div
                          key={idx}
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedColor(color);
                          }}
                          title={color}
                        >
                          <div className={`rounded-full ${isSelected ? 'ring-2 ring-[#0071E3] p-0.5' : ''}`}>
                            <div
                              className={`w-5 h-5 md:w-7 md:h-7 rounded-full ${isSelected ? 'bg-white p-0.5' : 'border border-gray-300'}`}
                            >
                              <div
                                className="w-full h-full rounded-full"
                                style={{ backgroundColor: color }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Connectivity */}
              {sortedConnectivityVariants.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2">Connectivity</p>
                  <div className="flex flex-wrap gap-2">
                    {sortedConnectivityVariants.map((variant, idx) => {
                      const isSelected = selectedConnectivity === variant;
                      return (
                        <div
                          key={idx}
                          className={`px-2 py-1 border rounded text-sm bg-white ${isSelected
                            ? 'border-2 border-[#0071E3] text-[#0071E3] font-medium'
                            : 'text-gray-700 border-gray-300'
                            }`}
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedConnectivity(variant);
                          }}
                        >
                          {variant}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              {/* Memory */}
              {sortedMemoryVariants.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2">Memory</p>
                  <div className="flex flex-wrap gap-2">
                    {sortedMemoryVariants.map((variant, idx) => {
                      const isSelected = selectedMemory === variant;
                      return (
                        <div
                          key={idx}
                          className={`px-2 py-1 border rounded text-sm bg-white ${isSelected
                            ? 'border-2 border-[#0071E3] text-[#0071E3] font-medium'
                            : 'text-gray-700 border-gray-300'
                            }`}
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedMemory(variant);
                          }}
                        >
                          {variant}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Storage */}
              {sortedStorageVariants.length > 0 && (
                <div>
                  <p className="text-sm font-medium">Storage</p>
                  <div className="flex flex-wrap gap-2">
                    {sortedStorageVariants.map((variant, idx) => {
                      const isSelected = selectedStorage === variant;
                      return (
                        <div
                          key={idx}
                          className={`px-2 py-1 border rounded text-sm bg-white ${isSelected
                            ? 'border-2 border-[#0071E3] text-[#0071E3] font-medium'
                            : 'text-gray-700 border-gray-300'
                            }`}
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedStorage(variant);
                          }}
                        >
                          {variant}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              {/* Case Size */}
              {sortedCaseSizeVariants.length > 0 && (
                <div>
                  <p className="text-sm font-medium">Case Size</p>
                  <div className="flex flex-wrap gap-2">
                    {sortedCaseSizeVariants.map((variant, idx) => {
                      const isSelected = selectedCaseSize === variant;
                      return (
                        <div
                          key={idx}
                          className={`px-2 py-1 border rounded text-sm bg-white ${isSelected
                            ? 'border-2 border-[#0071E3] text-[#0071E3] font-medium'
                            : 'text-gray-700 border-gray-300'
                            }`}
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedCaseSize(variant);
                          }}
                        >
                          {variant}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
