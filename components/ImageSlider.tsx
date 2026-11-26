'use client';

import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';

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
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const imageSet = [...images, ...images]; // Duplicate for infinite loop

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    observer.observe(slider);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || !isVisible || isHovered) return;

    const timer = window.setInterval(() => {
      slider.scrollLeft += 1;

      if (slider.scrollLeft >= slider.scrollWidth / 2) {
        slider.scrollLeft = 0;
      }
    }, 20);
    return () => window.clearInterval(timer);
  }, [isVisible, isHovered]);

  return (
    <div
      ref={sliderRef}
      className="scrollbar-hide flex overflow-x-scroll scroll-smooth p-4 space-x-4 mt-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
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
