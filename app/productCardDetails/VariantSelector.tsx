'use client';

import { useEffect, useState } from 'react';
import type { getCardOptions } from './card-options';

type Props = {
  options: ReturnType<typeof getCardOptions>;
  price: number;
  id: number;
  setImage: (image: string | null) => void;
};

export default function VariantSelector({ options, price: initialPrice, id, setImage }: Props) {
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [quotedPrice, setQuotedPrice] = useState<{ request: string; price: number } | null>(null);

  const priceGroups = options.filter(group => !group.isColor);
  const selectedPrices = priceGroups.map(group => selectedVariants[group.attribute] ?? group.items[0].name);
  const request = priceGroups.some((group, index) => selectedPrices[index] !== group.items[0].name)
    ? JSON.stringify({ productId: id, selectedVariants: selectedPrices })
    : null;
  const price = request && request === quotedPrice?.request ? quotedPrice.price : initialPrice;

  useEffect(() => {
    if (!request) return;
    const controller = new AbortController();

    fetch('/api/variant-price', {
      method: 'POST',
      body: request,
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
    }).then(async response => {
      if (!response.ok) return;
      const data = await response.json();
      if (!controller.signal.aborted && data.regular_price != null && Number.isFinite(Number(data.regular_price))) {
        setQuotedPrice({ request, price: Number(data.regular_price) });
      }
    }).catch(error => {
      if (!controller.signal.aborted) console.error('Error fetching variant price:', error);
    });

    return () => controller.abort();
  }, [request]);

  const handleVariantSelect = (group: Props['options'][number], item: Props['options'][number]['items'][number]) => {
    const previous = selectedVariants[group.attribute] ?? group.items[0].name;
    if (previous === item.name) return;

    setSelectedVariants(selection => ({ ...selection, [group.attribute]: item.name }));
    if (group.isColor && (item.image || item === group.items[0])) {
      setImage(item === group.items[0] ? null : item.image);
    }
  };

  // Helper: price pretty string
  const fmt = (n: number) => `Rs ${Number(n).toLocaleString('en-US')}.00`;

  return (
    <div
      onClick={(e) => {
        // If this sits inside a <Link>, prevent accidental navigations on click
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      {/* Special Cash Offer */}
      <div className="flex flex-col bg-[#EAF5FF] p-2 pl-3 text-[#0071E3] font-bold rounded-lg mt-4">
        <p className="text-[15px]">Special Cash Offer</p>
        <p className="text-[15px] lg:text-[22px]">
          {price != null
            ? price > 0
              ? fmt(price)
              : 'Not Available'
            : 'Select a variant to see price'}
        </p>
      </div>

      {/* Original Price */}
      <div className="flex flex-col pl-3 mt-4 font-semi-bold text-[#6E6E73] leading-[15px] mb-4">
        <p className="text-[15px]">Original Price</p>
        <p className="mt-2 text-[15px] lg:text-[22px]">
          {price != null
            ? price > 0
              ? fmt(Math.round((price * 1.03) / 1000) * 1000)
              : 'Not Available'
            : 'Select a variant to see price'}
        </p>
      </div>

      <hr className="text-[#d6d6d6]" />

      {/* Variant Groups */}
      {options.map((group) => {
        const items = group.items;
        const selected = selectedVariants[group.attribute] ?? items[0].name;
        const isColor = group.isColor;

        // Optional: show a “+N” chip after first 6 colors
        const COLOR_SHOW_MAX = 5;
        const visibleColors = isColor ? items.slice(0, COLOR_SHOW_MAX) : items;
        const extraCount = isColor ? Math.max(0, items.length - COLOR_SHOW_MAX) : 0;

        return (
          <div key={group.attribute} className="mt-6">
            <p className="mb-2 font-medium text-[#303030]">
              {isColor ? 'Colour' : group.attribute}
            </p>

            <div className={isColor ? 'flex flex-wrap items-center gap-3' : 'flex flex-wrap gap-2'}>
              {visibleColors.map((variant) => {
                const isSelected = selected === variant.name;

                return (
                  <button
                    key={variant.name}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${group.attribute}: ${variant.name}`}
                    className="cursor-pointer outline-none"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleVariantSelect(group, variant);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleVariantSelect(group, variant);
                      }
                    }}
                  >
                    {isColor ? (
                      // Color swatch
                      <span className={`inline-flex rounded-full ${isSelected ? 'ring-2 ring-[#0071E3] p-0.5' : ''}`}>
                        <span
                          className={`w-5 h-5 md:w-7 md:h-7 rounded-full ${isSelected ? 'bg-white p-0.5' : 'border border-gray-300'}`}
                        >
                          <span
                            className="block w-full h-full rounded-full"
                            style={{ backgroundColor: variant.color || '#ccc' }}
                            title={variant.name}
                          />
                        </span>
                      </span>
                    ) : (
                      // Storage / Memory / Connectivity chip
                      <span
                        className={`px-2 py-1 border rounded text-sm bg-white ${isSelected
                            ? 'border-2 border-[#0071E3] text-[#0071E3] font-medium'
                            : 'text-gray-700 border-gray-300'
                          }`}
                      >
                        {variant.name}
                      </span>
                    )}
                  </button>
                );
              })}

              {/* "+N" counter for extra colors (no undefined `colors` anymore) */}
              {isColor && extraCount > 0 && (
                <span
                  className="w-7 h-7 rounded-full bg-gray-200 text-xs flex items-center justify-center text-gray-700 font-medium"
                  title={`+${extraCount} more`}
                >
                  +{extraCount}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
