'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

interface SubmenuItem {
  src: string;
  label: string;
  width: number;
  height: number;
  path: string;
}



const Items: SubmenuItem[] = [
  { src: "/iPhone/iphone_13.svg", label: "iPhone 13", width: 45, height: 14, path: "iphone-13" },
  { src: "/iPhone/iphone_14.svg", label: "iPhone 14", width: 45, height: 7, path: "iphone-14" },
  { src: "/iPhone/iphone_15.svg", label: "iPhone 15", width: 32, height: 7, path: "iphone-old" },
  { src: "/iPhone/iphone_16e.svg", label: "iPhone 16e", width: 45, height: 10, path: "iphone-e" },
  { src: "/iPhone/iphone_16.svg", label: "iPhone 16", width: 32, height: 10, path: "iphone" },
  { src: "/iPhone/iphone_16_pro.svg", label: "iPhone 16 Pro", width: 32, height: 10, path: "iphone-pro" },
  { src: "/iPhone/airtag.svg", label: "AirTag", width: 32, height: 49, path: "airtag" },
  { src: "/iPhone/iphone_accessories.svg", label: "Accessories", width: 33, height: 34, path: "iphone-accessories" },
];


export default function TvSubmenu() {
  const pathname = usePathname(); // e.g. "/TV-Home/homepod"
  const current = pathname?.replace(/\/+$/, '').toLowerCase() ?? '';
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 200); // delay for effect
  }, []);


  return (
    <div
      className={`transition-all duration-700 ease-in-out transform ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
        } absolute top-full left-0 right-0 md:z-50 bg-black py-4 text-white shadow-md`}
    >
      <div className="overflow-x-auto px-10">
        <div className="flex gap-10 items-center justify-center w-max mx-auto">
          {Items.map((item, index) => {
            const href = `/iPhone/${item.path}`;
            const hrefLower = href.toLowerCase();
            const isSelected =
              current === hrefLower || current.startsWith(`${hrefLower}/`); // also highlight nested routes

            return (
              <Link
                className='transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-100 '
                key={index} href={href} aria-current={isSelected ? 'page' : undefined} >
                <div className="flex-shrink-0 text-center flex flex-col items-center" style={{ height: 100, justifyContent: 'flex-start' }}>
                  <div
                    style={{
                      height: 60,
                      display: 'flex',
                      alignItems: 'flex-end',
                      filter: isSelected
                        ? 'brightness(0) saturate(100%) invert(35%) sepia(78%) saturate(3034%) hue-rotate(191deg) brightness(95%) contrast(101%)'
                        : 'brightness(0) invert(1)'
                    }}
                  >
                    <Image src={item.src} alt={item.label} width={item.width} height={item.height} />
                  </div>
                  <p className={`w-[80px] text-xs mt-2  ${isSelected ? 'text-blue-500' : 'text-white'}`}>{item.label}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div >
  );
}
