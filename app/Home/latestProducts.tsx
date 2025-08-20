'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export type DataRow = {
  id: number;
  img: string;
  Title: string;
  Text: string;           // text color (e.g. '#000' or 'white')
  Description: string;
  AI: string;             // 'True' | 'False'
  ShortDescription?: string;
};

interface LatestProductsProps {
  details: DataRow[];
}

export default function LatestProducts({ details }: LatestProductsProps) {
  const [paddingLeft, setPaddingLeft] = useState<string>('1.25rem');
  const [cardWidth, setCardWidth] = useState<string>('280px');

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;

      // Dynamic padding
      if (w < 640) setPaddingLeft('1.55rem');
      else if (w < 2000) setPaddingLeft('5%');
      else setPaddingLeft('12.5%');

      // Dynamic card width
      if (w < 640) setCardWidth('330px');        // Mobile
      else if (w < 1024) setCardWidth('300px');  // Tablet
      else if (w < 2000) setCardWidth('350px');  // Desktop
      else setCardWidth('450px');                // Ultra-wide
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <div className="md:p-0 max-w-[8000px] mx-auto">
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex space-x-4 snap-x snap-mandatory" style={{ paddingLeft }}>
          {details.map((item) => (
            <Link href={`/product/${item.id}`} key={item.id}>
              <div
                className="group snap-start relative flex-shrink-0 h-[550px] rounded-2xl shadow transition
                           overflow-hidden bg-cover bg-center
                           transform-gpu will-change-transform
                           duration-700 ease-[cubic-bezier(.19,1,.22,1)]
                           hover:scale-[1.015] hover:shadow-md"
                style={{ backgroundImage: `url(${item.img})`, width: cardWidth }}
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

                {/* optional top-to-bottom gradient for text readability on busy images */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-black/0 to-black/0 pointer-events-none" />

                {/* content */}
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
            </Link>
          ))}

          {/* Right-side padding spacer */}
          <div className="flex-shrink-0" style={{ width: paddingLeft }} />
        </div>
      </div>
    </div>
  );
}
