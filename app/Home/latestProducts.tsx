'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export type DataRow = {
  id: number;
  img: string;
  Title: string;
  Text: string;
  Description: string;
  AI: string;
  ShortDescription?: string;
  Link: string;
  bg?: string;
  eyebrow?: string;
};

interface LatestProductsProps {
  details: DataRow[];
}

export default function LatestProducts({ details }: LatestProductsProps) {
  const [paddingLeft, setPaddingLeft] = useState<string>('1.5rem');

  // Track scroll position to hide/show buttons
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;

      if (w < 640) setPaddingLeft('1.5rem');
      else if (w < 2000) setPaddingLeft('5%');
      else setPaddingLeft('12.5%');
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Update button visibility when scrolling
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setIsAtStart(scrollLeft <= 5);
      setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 5);
    }
  };

  useEffect(() => {
    handleScroll();
  }, [details]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -420, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 420, behavior: 'smooth' });
    }
  };

  return (
    <div className="md:p-0 max-w-[8000px] mx-auto relative group/slider">
      {/* Left Scroll Button */}
      {!isAtStart && (
        <button
          onClick={scrollLeft}
          aria-label="Scroll Left"
          className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/80 hover:bg-white text-[#1d1d1f] rounded-full items-center justify-center opacity-0 group-hover/slider:opacity-100 transition-all duration-300 backdrop-blur-xl shadow-[0_4px_14px_rgba(0,0,0,0.12)] border border-black/5 cursor-pointer"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
      )}

      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="overflow-x-auto scrollbar-hide scroll-smooth"
      >
        <div className="flex gap-5 pt-3 pb-6 snap-x snap-mandatory" style={{ paddingLeft }}>
          {details.map((item) => {
            const isDark = item.Text?.toLowerCase() === 'white';
            const textColor = isDark ? '#f5f5f7' : '#1d1d1f';
            const eyebrowColor = isDark ? '#a1a1a6' : '#6e6e73';
            const fallbackBg = item.bg || (isDark ? '#000000' : '#ffffff');

            return (
              <Link
                key={item.id}
                href={item.Link || '#'}
                className="group snap-start relative flex-shrink-0 w-[310px] h-[388px] sm:w-[400px] sm:h-[500px] rounded-[18px]
                           overflow-hidden transform-gpu will-change-transform
                           shadow-[2px_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[2px_4px_16px_rgba(0,0,0,0.16)]
                           transition-all duration-500 ease-[cubic-bezier(0,0,0.5,1)]
                           hover:scale-[1.01]"
                style={{ backgroundColor: fallbackBg }}
              >
                <Image
                  src={item.img}
                  alt={item.Title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 310px, 400px"
                />

                {/* Top-aligned Apple Store card info overlay */}
                <div
                  className="absolute inset-x-0 top-0 p-7 max-w-[340px]"
                  style={{ color: textColor }}
                >
                  {item.eyebrow && (
                    <p
                      className="text-[12px] leading-[16px] font-semibold uppercase tracking-[0.06em] mb-1.5"
                      style={{ color: eyebrowColor }}
                    >
                      {item.eyebrow}
                    </p>
                  )}

                  <h3 className="text-[28px] leading-[32px] font-semibold tracking-[-0.007em]">
                    {item.Title}
                  </h3>

                  {item.AI === 'True' ? (
                    <p
                      className="text-[17px] leading-[21px] font-medium mt-1.5 bg-clip-text text-transparent inline-block"
                      style={{
                        backgroundImage:
                          'linear-gradient(108deg, #006bb9 0%, #903fcf 32%, #cf0f3c 84%, #b84100 100%)'
                      }}
                    >
                      Apple Intelligence
                    </p>
                  ) : item.ShortDescription ? (
                    <p className="text-[17px] leading-[21px] font-medium mt-1.5">
                      {item.ShortDescription}
                    </p>
                  ) : null}

                  {item.Description && (
                    <p className="text-[14px] leading-[18px] font-normal mt-2">
                      {item.Description}
                    </p>
                  )}
                </div>

                {/* Bottom-right circular action indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-5 right-5 w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
                    isDark
                      ? 'bg-[#333336]/90 text-[#f5f5f7] shadow-[0_2px_8px_rgba(0,0,0,0.28)]'
                      : 'bg-white/90 text-[#1d1d1f] shadow-[0_2px_8px_rgba(0,0,0,0.12)]'
                  }`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </span>
              </Link>
            );
          })}

          <div className="flex-shrink-0" style={{ width: paddingLeft }} />
        </div>
      </div>

      {/* Right Scroll Button */}
      {!isAtEnd && (
        <button
          onClick={scrollRight}
          aria-label="Scroll Right"
          className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/80 hover:bg-white text-[#1d1d1f] rounded-full items-center justify-center opacity-0 group-hover/slider:opacity-100 transition-all duration-300 backdrop-blur-xl shadow-[0_4px_14px_rgba(0,0,0,0.12)] border border-black/5 cursor-pointer"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      )}
    </div>
  );
}