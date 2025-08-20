'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';

type DataRow = {
  id: number;
  name: string;
  price: number | null;
  main_image: string;
  colours: string | null;
  color_images: string | null;
  storage_variants: string | null;
  Memory_variants: string | null;
};

function SubProductCard({ product }: { product: DataRow }) {
  const colors =
    product.colours?.split(',').map(c => c.trim()).filter(Boolean) || [];
  const storageVariants =
    product.storage_variants?.split(',').map(v => v.trim()).filter(Boolean) ||
    [];
  const memoryVariants =
    product.Memory_variants?.split(',').map(v => v.trim()).filter(Boolean) ||
    [];

  // Parse storage like "512 GB", "512GB", "1 TB", "1TB" and normalize to GB
  const parseStorage = useCallback((val: string): number => {
    if (!val) return Number.POSITIVE_INFINITY;
    const cleaned = String(val).trim();
    const m = cleaned.match(/^(\d+(?:\.\d+)?)\s*(tb|gb)?$/i);
    if (!m) return Number.POSITIVE_INFINITY;
    const num = parseFloat(m[1]);
    const unit = (m[2] || 'gb').toLowerCase();
    if (Number.isNaN(num)) return Number.POSITIVE_INFINITY;
    return unit === 'tb' ? num * 1024 : num;
  }, []);

  // Sorted variant lists (used for defaults and rendering)
  const sortedStorageVariants = useMemo(
    () =>
      (storageVariants || [])
        .filter(Boolean)
        .slice()
        .sort((a, b) => parseStorage(a) - parseStorage(b)),
    [storageVariants, parseStorage]
  );

  const sortedMemoryVariants = useMemo(
    () =>
      (memoryVariants || [])
        .filter(Boolean)
        .slice()
        .sort((a, b) => {
          const nA = parseInt(String(a).split(' ')[0], 10);
          const nB = parseInt(String(b).split(' ')[0], 10);
          return (isNaN(nA) ? Infinity : nA) - (isNaN(nB) ? Infinity : nB);
        }),
    [memoryVariants]
  );

  // State
  const [selectedColor, setSelectedColor] = useState<string | null>(
    colors[0] || null
  );
  const [selectedStorage, setSelectedStorage] = useState<string | null>(null);
  const [selectedMemory, setSelectedMemory] = useState<string | null>(null);
  const [price, setPrice] = useState<number | null>(product.price);

  // Ensure default selections pick the smallest options, and remain valid if lists change
  useEffect(() => {
    if (sortedStorageVariants.length) {
      setSelectedStorage(prev =>
        prev && sortedStorageVariants.includes(prev)
          ? prev
          : sortedStorageVariants[0]
      );
    } else {
      setSelectedStorage(null);
    }
  }, [sortedStorageVariants]);

  useEffect(() => {
    if (sortedMemoryVariants.length) {
      setSelectedMemory(prev =>
        prev && sortedMemoryVariants.includes(prev)
          ? prev
          : sortedMemoryVariants[0]
      );
    } else {
      setSelectedMemory(null);
    }
  }, [sortedMemoryVariants]);

  // Color image mapping
  const colorImageMap = (product.color_images || '')
    .split('|')
    .reduce((acc, pair) => {
      const [color, img] = pair.split(':');
      if (color && img) acc[color.trim()] = img.trim();
      return acc;
    }, {} as Record<string, string>);

  const imageToShow =
    (selectedColor && colorImageMap[selectedColor]) ||
    (colors[0] && colorImageMap[colors[0]]) ||
    product.main_image;

  // Price fetch
  useEffect(() => {
    const selectedVariantsArray = [
      selectedStorage ? `${selectedStorage.trim()} ` : null,
      selectedMemory?.trim() || null,
    ].filter(Boolean);

    fetch('/api/variant-price', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId: product.id,
        selectedVariants: selectedVariantsArray,
      }),
    })
      .then(res => res.json())
      .then(data => {
        if (data?.regular_price) {
          setPrice(Number(data.regular_price));
        } else {
          setPrice(0);
        }
      })
      .catch(err => console.error('Error fetching variant price:', err));
  }, [selectedStorage, selectedMemory, product.id]);

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div
        className="relative bg-white rounded-3xl p-4 pb-6 w-full cursor-pointer
        shadow transition transform-gpu will-change-transform
        duration-700 ease-[cubic-bezier(.19,1,.22,1)] hover:scale-[1.015] overflow-hidden"
      >
        {/* sheen sweep */}
        <span
          className="pointer-events-none absolute inset-0
          before:absolute before:inset-0 before:content-['']
          before:bg-gradient-to-tr before:from-white/0 before:via-white/40 before:to-white/0
          before:translate-x-[-120%] before:rotate-12 before:opacity-0
          group-hover:before:translate-x-[120%] group-hover:before:opacity-100
          before:transition-transform before:duration-1000 before:ease-out"
        />

        <div className="flex flex-col items-center justify-between h-full">
          <Image
            src={`https://web.thundermac.com/img/${imageToShow}`}
            alt="Product image"
            width={300}
            height={300}
            priority
            className="object-contain transform-gpu transition-transform
            duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.05]"
          />

          <div
            className="pl-0 pr-4 flex flex-col h-full items-start w-full
            transform-gpu transition-transform duration-500 group-hover:-translate-y-0.5"
          >
            <p className="mt-5 text-[20px] font-medium text-[#1D1D1F] overflow-hidden text-ellipsis leading-[1.2] line-clamp-2">
              {product.name}
            </p>

            <div className="flex flex-col bg-[#EAF5FF] p-2 pl-3 text-[#0071E3] font-bold rounded-lg mt-4
              transform-gpu transition-transform duration-500 group-hover:-translate-y-0.5">
              <p className="text-[15px]">Special Cash Offer</p>
              <p className="text-[15px] lg:text-[22px]">
                {price !== null
                  ? price > 0
                    ? `Rs ${Number(price).toLocaleString('en-US')}.00`
                    : 'Not Available'
                  : 'Select a variant to see price'}
              </p>
            </div>

            <div className="flex flex-col pl-3 mt-4 font-semi-bold text-[#6E6E73] leading-[15px] mb-4
              transform-gpu transition-transform duration-500 group-hover:-translate-y-0.5">
              <p className="text-[15px]">Original Price </p>
              <p className="mt-2 text-[15px] lg:text-[22px]">
                {price !== null
                  ? price > 0
                    ? `Rs ${(Number(price) * 1.03).toLocaleString('en-US')}.00`
                    : 'Not Available'
                  : 'Select a variant to see price'}
              </p>
            </div>

            <div className="w-full">
              <div className="h-[1px] w-full bg-[#D6D6D7]" />
              <div className="h-auto mt-4 space-y-4 w-full transform-gpu transition-transform duration-500 group-hover:-translate-y-0.5">
                {/* Color Section */}
                {colors.length > 1 && (
                  <div className="w-full flex flex-col gap-2">
                    <p className="text-sm font-medium">Color</p>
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
                      {colors.length > 4 && (
                        <div className="w-7 h-7 rounded-full bg-gray-200 text-xs flex items-center justify-center text-gray-700 font-medium">
                          +{colors.length - 4}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Memory Section */}
                {sortedMemoryVariants.length > 0 && (
                  <div className="w-full flex flex-col gap-2">
                    <p className="text-sm font-medium">Memory</p>
                    <div className="flex flex-wrap gap-2">
                      {sortedMemoryVariants.map((variant, idx) => {
                        const firstPart = String(variant).split(' ')[0];
                        const isSelected = selectedMemory === variant;
                        return (
                          <div
                            key={idx}
                            className={`px-2 py-1 border rounded text-sm bg-white ${
                              isSelected
                                ? 'border-2 border-[#0071E3] text-[#0071E3] font-medium'
                                : 'text-gray-700 border-gray-300'
                            }`}
                            onClick={(e) => {
                              e.preventDefault();
                              setSelectedMemory(variant);
                            }}
                          >
                            {firstPart}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Storage Section */}
                {sortedStorageVariants.length > 0 && (
                  <div className="w-full flex flex-col gap-2">
                    <p className="text-sm font-medium">Storage</p>
                    <div className="flex flex-wrap gap-2">
                      {sortedStorageVariants.map((variant, idx) => {
                        const isSelected = selectedStorage === variant;
                        return (
                          <div
                            key={idx}
                            className={`px-2 py-1 border rounded text-sm bg-white ${
                              isSelected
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
              </div>
            </div>

          </div>
        </div>
      </div>
    </Link>
  );
}

export default SubProductCard;
