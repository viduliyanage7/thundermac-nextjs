'use client';

import { useEffect, useState, useRef } from 'react';
import Image from "next/image";

export type DataRow = {
  id: number;
  img: string;
  Title: string;
  Text: string;           
  Description: string;
  AI: string;             
  ShortDescription?: string;
  Link: string;
};

interface LatestProductsProps {
  details: DataRow[];
}

export default function LatestProducts({ details }: LatestProductsProps) {
  const [paddingLeft, setPaddingLeft] = useState<string>('1.25rem');
  const [cardWidth, setCardWidth] = useState<string>('280px');
  
  // Track scroll position to hide/show buttons
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;

      if (w < 640) setPaddingLeft('1.55rem');
      else if (w < 2000) setPaddingLeft('5%');
      else setPaddingLeft('12.5%');

      if (w < 640) setCardWidth('330px');        
      else if (w < 1024) setCardWidth('400px');  
      else if (w < 2000) setCardWidth('400px');  
      else setCardWidth('550px');                
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Update button visibility when scrolling
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      // Hide left button if we are at the beginning
      setIsAtStart(scrollLeft <= 5);
      // Hide right button if we reached the end
      setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 5);
    }
  };

  // Run handleScroll once on mount to check if right button should be hidden initially
  useEffect(() => {
    handleScroll();
  }, [details]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -450, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 450, behavior: 'smooth' });
    }
  };

  return (
    <div className="md:p-0 max-w-[8000px] mx-auto relative group/slider">
      
      {/* Left Scroll Button - Only render if NOT at start */}
      {!isAtStart && (
        <button 
          onClick={scrollLeft}
          aria-label="Scroll Left"
          className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-white/70 hover:bg-white text-[#1d1d1f] rounded-full items-center justify-center opacity-0 group-hover/slider:opacity-100 transition-all duration-300 backdrop-blur-xl shadow-[0_4px_14px_rgba(0,0,0,0.1)] border border-black/5"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
      )}

      <div 
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="overflow-x-auto scrollbar-hide scroll-smooth"
      >
        <div className="flex space-x-4 snap-x snap-mandatory" style={{ paddingLeft }}>
          {details.map((item) => (
              <div
                key={item.id}
                className="group snap-start relative flex-shrink-0 h-[550px] rounded-2xl shadow transition
                           overflow-hidden bg-cover bg-center
                           transform-gpu will-change-transform
                           duration-700 ease-[cubic-bezier(.19,1,.22,1)]
                           hover:scale-[1.015] hover:shadow-md"
                style={{ width: cardWidth }}
              >
                <Image
                  src={item.img}
                  alt={item.Title}
                  fill
                  className='object-cover object-center'
                  sizes='(max-width: 640px) 330px, (max-width: 1024px) 400px, 550px'
                />
                
                <span
                  className="pointer-events-none absolute inset-0
                             before:absolute before:inset-0 before:content-['']
                             before:bg-gradient-to-tr before:from-white/0 before:via-white/40 before:to-white/0
                             before:translate-x-[-120%] before:rotate-12 before:opacity-0
                             group-hover:before:translate-x-[120%] group-hover:before:opacity-100
                             before:transition-transform before:duration-1000 before:ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-black/0 to-black/0 pointer-events-none" />

                <div
                  className="absolute inset-0 pl-7 pt-13 pr-7
                             transition-transform duration-500
                             group-hover:-translate-y-0.5"
                  style={{ color: item.Text }}
                >
                  <p className="text-[28px] font-semibold">{item.Title}</p>

                  {item.AI === 'True' ? (
                    <p
                      className="text-lg font-medium bg-clip-text text-transparent inline-block"
                      style={{
                        backgroundImage:
                          'linear-gradient(108deg, #006bb9 0%, #903fcf 32%, #cf0f3c 84%, #b84100 100%)'
                      }}
                    >
                      Apple Intelligence
                    </p>
                  ) : (
                    <p className="text-lg font-medium">{item.ShortDescription}</p>
                  )}

                  <p className="text-sm font-extralight mt-1">{item.Description}</p>
                </div>
              </div>
          ))}

          <div className="flex-shrink-0" style={{ width: paddingLeft }} />
        </div>
      </div>

      {/* Right Scroll Button - Only render if NOT at end */}
      {!isAtEnd && (
        <button 
          onClick={scrollRight}
          aria-label="Scroll Right"
          className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-white/70 hover:bg-white text-[#1d1d1f] rounded-full items-center justify-center opacity-0 group-hover/slider:opacity-100 transition-all duration-300 backdrop-blur-xl shadow-[0_4px_14px_rgba(0,0,0,0.1)] border border-black/5"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      )}

    </div>
  );
}