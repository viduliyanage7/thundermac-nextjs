'use client';

import { useState, useCallback, useRef } from 'react';
import Image from 'next/image';
import VariantSelector from './VariantSelector';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import {
  Editor,
  EditorState,
} from "draft-js";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { convertFromRaw } from 'draft-js';
type Product = {
  id: number;
  name: string;
  description: string;
  short_description: string;
  inventory: number;
  main_image: string;
  sub_images?: string;
  price: number;
  pre_order: boolean;
};

type VariantGroup = {
  attribute_name: string;
  variants: string;
};

type Props = {
  product: Product;
  variantGroups: VariantGroup[];
};


export default function ProductDetails({ product, variantGroups }: Props) {
  const [mainImage, setMainImageState] = useState<string>(product.main_image);
  const [shortdescription, setShortdescription] = useState(() => {
    try {
      const raw = typeof product.short_description === 'string'
        ? JSON.parse(product.short_description)
        : product.short_description;

      const contentState = convertFromRaw(raw);
      return EditorState.createWithContent(contentState);
    } catch {
      return EditorState.createEmpty();
    }
  });

  const [subImages, setSubImages] = useState<string[]>(
    product.sub_images ? product.sub_images.split(',') : []
  );

  const setMainImage = useCallback((image: string) => {
    setMainImageState(image);
  }, []);

  const updateImages = useCallback((mainImage: string | null, subImagesCSV: string | null) => {
    if (mainImage) setMainImageState(mainImage);
    if (subImagesCSV) {
      const subList = subImagesCSV.split(',').filter((img) => img.trim() !== '');
      setSubImages(subList);
    } else {
      setSubImages([]);
    }
  }, []);

  const prevRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);



  return (
    <div className="lg:col-span-3 grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-10 w-full rounded-xl shadow-xl">
      {/* Images Section */}
      <div>
        {/* ✅ Mobile Swiper */}
        <div className="lg:hidden px-4 relative">
          <div
            ref={prevRef}
            className="absolute top-1/2 -left-6 transform -translate-y-1/2 z-10 cursor-pointer"
          >
            <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-full">
              &lt;
            </div>
          </div>
          <div
            ref={nextRef}
            className="absolute top-1/2 -right-6 transform -translate-y-1/2 z-10 cursor-pointer"
          >
            <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-full">
              &gt;
            </div>
          </div>

          <Swiper
          key={`${mainImage}-${subImages.join(',')}`}
            modules={[Navigation, Pagination]}
            observer={true}
            observeParents={true}
            onSwiper={(swiper) => {
              setTimeout(() => {
                if (
                  swiper?.params &&
                  swiper.params.navigation &&
                  typeof swiper.params.navigation !== 'boolean' &&
                  prevRef.current &&
                  nextRef.current
                ) {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;

                  if (swiper.navigation) {
                    swiper.navigation.destroy();
                    swiper.navigation.init();
                    swiper.navigation.update();
                  }
                }
              }, 0);
            }}

            pagination={{ clickable: true }}
            loop={subImages.length > 0}
            spaceBetween={10}
            slidesPerView={1}
            className="w-full"
          >
            <SwiperSlide key="main">
              <Image
                src={`https://web.thundermac.com/img/${mainImage}`}
                alt={product.name}
                width={324}
                height={187}
                className="object-contain mb-4"
              />
            </SwiperSlide>
            {subImages.map((image, index) => (
              <SwiperSlide key={index}>
                <Image
                  src={`https://web.thundermac.com/img/${image}`}
                  alt={product.name}
                  width={324}
                  height={187}
                  className="object-contain mb-4"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden lg:block">
          <Image
            src={`https://web.thundermac.com/img/${mainImage}`}
            alt={product.name}
            width={364}
            height={187}
            className="object-contain mb-4"
          />
          <div className="grid grid-cols-2 gap-2">
            {subImages.map((image, index) => (
              <Image
                key={index}
                src={`https://web.thundermac.com/img/${image}`}
                alt={product.name}
                width={207}
                height={88}
                className="object-contain cursor-pointer"
                onClick={() => setMainImage(image)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Product Info Section */}
      <div>
        <p className="text-[25px] font-normal mb-2">{product.name}</p>
        <VariantSelector
          setMainImage={setMainImage}
          setImages={updateImages}
          variantGroups={variantGroups}
          price={product.price}
          id={product.id}
          pre_order={product.pre_order}
          inventory={product.inventory} 
          productName={product.name}
        />
        <div className="rich-text text-sm text-[#6E6E73] mt-10">
          <Editor editorState={shortdescription} onChange={setShortdescription} readOnly={true} />
        </div>


      </div>

    </div>
  );
}
