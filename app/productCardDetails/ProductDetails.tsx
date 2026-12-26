
'use client';

import { useState } from 'react';
import Image from 'next/image';
import VariantSelector from './VariantSelector';
import type { getCardOptions } from './card-options';
import type { DefaultSelection } from '@/lib/default-variant';

type Props = {
  product: { id: number; name: string; main_image: string };
  options: ReturnType<typeof getCardOptions>;
  defaultPrice: number;
  selection?: DefaultSelection;
};

export default function ProductDetails({ product, options, defaultPrice, selection }: Props) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const mainImage = selectedImage ?? product.main_image;

  return (
    <div className="flex h-full w-full flex-col">
      <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[20px] bg-white">
        {mainImage ? (
          <Image
            src={`https://web.thundermac.com/img/${mainImage}`}
            alt={product.name}
            width={364}
            height={364}
            className="h-[78%] w-auto object-contain mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)] motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:scale-[1.03]"
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <h3 className="line-clamp-2 min-h-[2.4em] text-[19px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#1D1D1F]">
          {product.name}
        </h3>
        <VariantSelector
          setImage={setSelectedImage}
          options={options}
          price={defaultPrice}
          selection={selection}
          id={product.id}
        />
      </div>
    </div>
  );
}
