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
  { src: "https://Thundermac-Images.b-cdn.net/watch/watch-10.svg",     label: "Apple Watch Series 12", width: 27, height: 56, path: "watch-12" },
  // { src: "https://Thundermac-Images.b-cdn.net/watch/watch-10.svg",     label: "Apple Watch Series 11", width: 27, height: 56, path: "watch-11" },
  { src: "https://Thundermac-Images.b-cdn.net/watch/watch-10.svg",     label: "Apple Watch Series 10", width: 27, height: 56, path: "watch" },
  { src: "https://Thundermac-Images.b-cdn.net/watch/watch-ultra-2.svg",label: "Apple Watch Ultra 2",   width: 28, height: 56, path: "watch-ultra" },
  { src: "https://Thundermac-Images.b-cdn.net/watch/watch-se.svg",     label: "Apple Watch SE",        width: 25, height: 56, path: "watch-se" },
  { src: "https://Thundermac-Images.b-cdn.net/watch/bands.svg",        label: "Bands",                 width: 17, height: 56, path: "bands" },
  { src: "https://Thundermac-Images.b-cdn.net/watch/airpods.svg",      label: "AirPods",               width: 38, height: 56, path: "airpods" },
  { src: "https://Thundermac-Images.b-cdn.net/watch/accessories.svg",  label: "Accessories",           width: 22, height: 56, path: "accessories" },
];

export default function TvSubmenu() {
  const pathname = usePathname(); // e.g. "/TV-Home/homepod"
  const current = pathname?.replace(/\/+$/, '').toLowerCase() ?? '';
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true)); // delay for effect
  }, []);


  return (
    <div
      className={`h-[140px] transition-all duration-300 ease-in-out transform ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
        } absolute top-full left-0 right-0 md:z-50 bg-black py-4 text-white shadow-md`}
    >
      <div className="overflow-x-auto px-10">
        <div className="flex gap-15 items-center justify-center w-max mx-auto">
          {Items.map((item, index) => {
            const href = `/watch/${item.path}`;
            const hrefLower = href.toLowerCase();
            const isSelected =
              current === hrefLower || current.startsWith(`${hrefLower}/`); // also highlight nested routes

            return (
              <Link
                className='transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-100 '
                key={index} href={href} aria-current={isSelected ? 'page' : undefined} >
                <div className="flex-shrink-0 text-center flex flex-col items-center" style={{ height: 120, justifyContent: 'flex-start' }}>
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
                  <p className={`w-[90px] text-[14px] mt-2  ${isSelected ? 'text-blue-500' : 'text-white'}`}>{item.label}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div >
  );
}
