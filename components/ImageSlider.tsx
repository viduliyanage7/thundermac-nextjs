'use client';

import Image from 'next/image';
import React, { useEffect, useRef } from 'react';

type ImageItem = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

interface ImageSliderProps {
  images: ImageItem[];
}

const ImageSlider: React.FC<ImageSliderProps> = ({ images }) => {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const scrollInterval = useRef<NodeJS.Timeout | null>(null);

  const imageSet = [...images, ...images]; // Duplicate for infinite loop

  const startScrolling = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    stopScrolling(); // Ensure no duplicate intervals

    scrollInterval.current = setInterval(() => {
      slider.scrollLeft += 1;

      // Reset when reaching halfway
      if (slider.scrollLeft >= slider.scrollWidth / 2) {
        slider.scrollLeft = 0;
      }
    }, 20); // adjust speed if needed
  };

  const stopScrolling = () => {
    if (scrollInterval.current) {
      clearInterval(scrollInterval.current);
      scrollInterval.current = null;
    }
  };

  // Start scrolling on mount
  useEffect(() => {
    startScrolling();

    return () => {
      stopScrolling();
    };
  }, [images]); // Re-run if images change

  return (
    <div
      ref={sliderRef}
      className="scrollbar-hide flex overflow-x-scroll p-4 space-x-4 mt-10"
      onMouseEnter={stopScrolling}
      onMouseLeave={startScrolling}
      onTouchStart={stopScrolling}
      onTouchEnd={startScrolling}
    >
      {imageSet.map((image, idx) => (
        <div
          key={idx}
          className="flex-shrink-0 w-[220px] rounded-lg overflow-hidden shadow-md"
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            className="rounded-lg object-cover w-full h-auto"
          />
        </div>
      ))}
    </div>
  );
};

export default ImageSlider;
