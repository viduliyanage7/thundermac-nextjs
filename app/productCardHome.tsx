'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProductPath } from '@/lib/slug';
import { pickDefault, type DefaultSelection } from '@/lib/default-variant';

import type { getHomeCardOptions, HomeCardProduct } from './Home/card-options';

function ProductCard({ product, options, defaultPrice, selection }: {
  product: HomeCardProduct;
  options: ReturnType<typeof getHomeCardOptions>;
  defaultPrice: number;
  selection?: DefaultSelection;
}) {
  const colors = product.colours?.split(',').map(color => color.trim()).filter(Boolean) ?? [];
  const {
    sortedStorageVariants,
    sortedMemoryVariants,
    sortedConnectivityVariants,
    sortedCaseSizeVariants,
  } = options;

  const [selectedColor, setSelectedColor] = useState<string | null>(colors[0] ?? null);
  const [selectedStorage, setSelectedStorage] = useState(pickDefault(sortedStorageVariants, selection));
  const [selectedMemory, setSelectedMemory] = useState(pickDefault(sortedMemoryVariants, selection));
  const [selectedConnectivity, setSelectedConnectivity] = useState(pickDefault(sortedConnectivityVariants, selection));
  const [selectedCaseSize, setSelectedCaseSize] = useState(pickDefault(sortedCaseSizeVariants, selection));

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
    list.length ? [list.includes(selected) ? selected : pickDefault(list, selection)] : []
  );
  const request = selections.some(([list, selected]) => list.includes(selected) && selected !== pickDefault(list, selection))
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

  const formatRs = (n: number) => `Rs ${Number(n).toLocaleString('en-US')}`;
  const hasPrice = price !== null && price > 0;
  const originalPrice = hasPrice ? Math.ceil((Number(price) * 1.03) / 1000) * 1000 : 0;

  const chipGroup = (
    label: string,
    variants: string[],
    selected: string,
    onSelect: (v: string) => void,
  ) =>
    variants.length > 0 && (
      <div>
        <p className="mb-1.5 text-[12px] font-medium text-[#86868B]">{label}</p>
        <div className="flex flex-wrap gap-1.5">
          {variants.map(variant => {
            const isSelected = selected === variant;
            return (
              <button
                type="button"
                key={variant}
                aria-pressed={isSelected}
                onClick={e => {
                  e.preventDefault();
                  e.stopPropagation();
                  onSelect(variant);
                }}
                className={`h-8 min-w-[52px] rounded-full px-3 text-[12px] font-medium tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 ${isSelected
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]'
                  }`}
              >
                {variant}
              </button>
            );
          })}
        </div>
      </div>
    );

  return (
    <Link
      href={getProductPath(product.name, product.id)}
      key={product.id}
      className="group flex w-full flex-col rounded-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-4"
    >
      <div className="relative flex w-full flex-1 flex-col overflow-hidden rounded-[28px] bg-white p-3 ring-1 ring-black/[0.04] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.12)] transition-shadow duration-500 group-hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-20px_rgba(0,0,0,0.22)]">
        {/* Image stage */}
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[20px] bg-white">
          <Image
            src={`https://web.thundermac.com/img/${imageToShow}`}
            alt={product.name}
            width={300}
            height={300}
            className="h-[78%] w-auto object-contain mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)] motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
          <h3 className="line-clamp-2 min-h-[2.4em] text-[19px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#1D1D1F]">
            {product.name}
          </h3>

          {/* Price */}
          <div className="mt-3 min-h-[64px]">
            {hasPrice ? (
              <>
                <p className="text-[12px] font-medium text-[#0071E3]">Cash price</p>
                <p className="mt-0.5 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#1D1D1F] tabular-nums">
                  {formatRs(price!)}
                </p>
                <p className="mt-0.5 text-[13px] text-[#86868B] tabular-nums">
                  <span className="line-through decoration-[#86868B]/60">{formatRs(originalPrice)}</span>
                  <span className="ml-2 text-[#1D1D1F]">Save {formatRs(originalPrice - price!)}</span>
                </p>
              </>
            ) : (
              <>
                <p className="text-[12px] font-medium text-[#86868B]">Cash price</p>
                <p className="mt-0.5 text-[17px] font-medium text-[#86868B]">Contact us for price</p>
              </>
            )}
          </div>

          <div className="my-4 h-px w-full bg-[#E8E8ED]" />

          {/* Variant selectors */}
          <div className="mt-auto w-full space-y-3.5">
            {colors.length > 1 && (
              <div>
                <p className="mb-1.5 text-[12px] font-medium text-[#86868B]">Color</p>
                <div className="flex flex-wrap gap-2">
                  {colors.slice(0, 4).map(color => {
                    const isSelected = selectedColor === color;
                    return (
                      <button
                        type="button"
                        key={color}
                        title={color}
                        aria-label={color}
                        aria-pressed={isSelected}
                        onClick={e => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedColor(color);
                        }}
                        className={`grid h-7 w-7 place-items-center rounded-full transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${isSelected ? 'ring-[1.5px] ring-[#1D1D1F]' : ''}`}
                      >
                        <span
                          className="h-5 w-5 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12),inset_0_-3px_6px_rgba(0,0,0,0.12)]"
                          style={{ backgroundColor: color }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {chipGroup('Connectivity', sortedConnectivityVariants, selectedConnectivity, setSelectedConnectivity)}
            {chipGroup('Memory', sortedMemoryVariants, selectedMemory, setSelectedMemory)}
            {chipGroup('Storage', sortedStorageVariants, selectedStorage, setSelectedStorage)}
            {chipGroup('Case size', sortedCaseSizeVariants, selectedCaseSize, setSelectedCaseSize)}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
