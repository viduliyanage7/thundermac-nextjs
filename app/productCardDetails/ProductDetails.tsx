
'use client';

import { useState } from 'react';
import Image from 'next/image';
import VariantSelector from './VariantSelector';
import type { getCardOptions } from './card-options';

type Props = {
  product: { id: number; name: string; main_image: string };
  options: ReturnType<typeof getCardOptions>;
  defaultPrice: number;
};

export default function ProductDetails({ product, options, defaultPrice }: Props) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const mainImage = selectedImage ?? product.main_image;

  return (
    <div>
      {mainImage ? (
        <Image
          src={`https://web.thundermac.com/img/${mainImage}`}
          alt={product.name}
          width={364}
          height={187}
          className="object-contain mb-4"
        />
      ) : (
        <div className="w-[364px] h-[187px] bg-gray-200 rounded-lg" />
      )}


      <div>
        {/* h-[75px] */}
        <p className="text-[25px] font-normal mb-2">{product.name}</p>
        <VariantSelector
          setImage={setSelectedImage}
          options={options}
          price={defaultPrice}
          id={product.id}
        />
      </div>

    </div>
  );
}
