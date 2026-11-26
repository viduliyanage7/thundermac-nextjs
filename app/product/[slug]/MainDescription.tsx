'use client';

import { useMemo } from 'react';
import { draftRawToHtml } from '@/lib/draft';

type Product = {
  id: number;
  name: string;
  description: string;
  short_description: string;
  inventory: number;
  main_image: string;
  sub_images?: string;
  price: number;
};
type Props = {
  product: Product;
};

export default function MainDescription({ product }: Props) {
  const descriptionHtml = useMemo(
    () => draftRawToHtml(product.description),
    [product.description]
  );

  if (!descriptionHtml) {
    return null; // Hide the component if no content
  }

  return (
    <div
      className="lg:col-span-2 rich-text text-sm text-[#6E6E73] bg-white p-10 rounded-xl shadow-xl"
      dangerouslySetInnerHTML={{ __html: descriptionHtml }}
    />
  );
}
