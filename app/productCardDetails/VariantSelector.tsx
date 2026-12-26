'use client';

import { useEffect, useState } from 'react';
import type { getCardOptions } from './card-options';
import { pickDefault, type DefaultSelection } from '@/lib/default-variant';

type Props = {
  options: ReturnType<typeof getCardOptions>;
  price: number;
  selection?: DefaultSelection;
  id: number;
  setImage: (image: string | null) => void;
};

export default function VariantSelector({ options, price: initialPrice, selection, id, setImage }: Props) {
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [quotedPrice, setQuotedPrice] = useState<{ request: string; price: number } | null>(null);

  const priceGroups = options.filter(group => !group.isColor);
  const defaultName = (group: (typeof options)[number]) =>
    group.isColor ? group.items[0].name : pickDefault(group.items.map(item => item.name), selection);
  const selectedPrices = priceGroups.map(group => selectedVariants[group.attribute] ?? defaultName(group));
  const request = priceGroups.some((group, index) => selectedPrices[index] !== defaultName(group))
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
    const previous = selectedVariants[group.attribute] ?? defaultName(group);
    if (previous === item.name) return;

    setSelectedVariants(selection => ({ ...selection, [group.attribute]: item.name }));
    if (group.isColor && (item.image || item === group.items[0])) {
      setImage(item === group.items[0] ? null : item.image);
    }
  };

  // Helper: price pretty string
  const fmt = (n: number) => `Rs ${Number(n).toLocaleString('en-US')}`;

  return (
    <div
      onClick={(e) => {
        // If this sits inside a <Link>, prevent accidental navigations on click
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      {/* Price */}
      <div className="mt-3 min-h-[64px]">
        {price != null && price > 0 ? (
          <>
            <p className="text-[12px] font-medium text-[#0071E3]">Cash price</p>
            <p className="mt-0.5 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#1D1D1F] tabular-nums">
              {fmt(price)}
            </p>
            <p className="mt-0.5 text-[13px] text-[#86868B] tabular-nums">
              <span className="line-through decoration-[#86868B]/60">{fmt(Math.round((price * 1.03) / 1000) * 1000)}</span>
              <span className="ml-2 text-[#1D1D1F]">Save {fmt(Math.round((price * 1.03) / 1000) * 1000 - price)}</span>
            </p>
          </>
        ) : (
          <>
            <p className="text-[12px] font-medium text-[#86868B]">Cash price</p>
            <p className="mt-0.5 text-[17px] font-medium text-[#86868B]">
              {price == null ? 'Select a variant to see price' : 'Contact us for price'}
            </p>
          </>
        )}
      </div>

      <div className="my-4 h-px w-full bg-[#E8E8ED]" />

      {/* Variant Groups */}
      {options.map((group) => {
        const items = group.items;
        const selected = selectedVariants[group.attribute] ?? defaultName(group);
        const isColor = group.isColor;

        // Optional: show a “+N” chip after first 6 colors
        const COLOR_SHOW_MAX = 5;
        const visibleColors = isColor ? items.slice(0, COLOR_SHOW_MAX) : items;
        const extraCount = isColor ? Math.max(0, items.length - COLOR_SHOW_MAX) : 0;

        return (
          <div key={group.attribute} className="mt-3.5">
            <p className="mb-1.5 text-[12px] font-medium text-[#86868B]">
              {isColor ? 'Colour' : group.attribute}
            </p>

            <div className={isColor ? 'flex flex-wrap items-center gap-2' : 'flex flex-wrap gap-1.5'}>
              {visibleColors.map((variant) => {
                const isSelected = selected === variant.name;

                return (
                  <button
                    key={variant.name}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${group.attribute}: ${variant.name}`}
                    className="cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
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
                      <span className={`grid h-7 w-7 place-items-center rounded-full transition-shadow duration-200 ${isSelected ? 'ring-[1.5px] ring-[#1D1D1F]' : ''}`}>
                        <span
                          className="h-5 w-5 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12),inset_0_-3px_6px_rgba(0,0,0,0.12)]"
                          style={{ backgroundColor: variant.color || '#ccc' }}
                          title={variant.name}
                        />
                      </span>
                    ) : (
                      // Storage / Memory / Connectivity chip
                      <span
                        className={`inline-flex h-8 min-w-[52px] items-center justify-center rounded-full px-3 text-[12px] font-medium tracking-tight transition-colors duration-200 ${isSelected
                          ? 'bg-[#1D1D1F] text-white'
                          : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]'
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
                  className="w-7 h-7 rounded-full bg-[#F5F5F7] text-[11px] flex items-center justify-center text-gray-700 font-medium"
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
