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
  { src: "https://Thundermac-Images.b-cdn.net/mac/macbook_air.svg", label: "MacBook Air",  width: 72, height: 30, path: "macbook-air" },
  { src: "https://Thundermac-Images.b-cdn.net/mac/macbook_pro.svg", label: "MacBook Pro",  width: 72, height: 32, path: "macbook-pro" },
  { src: "https://Thundermac-Images.b-cdn.net/mac/imac.svg",        label: "iMac",         width: 42, height: 50, path: "imac" },
  { src: "https://Thundermac-Images.b-cdn.net/mac/mac_mini.svg",    label: "Mac mini",     width: 18, height:  7, path: "mac-mini" },
  { src: "https://Thundermac-Images.b-cdn.net/mac/mac_studio.svg",  label: "Mac Studio",   width: 28, height: 14, path: "mac-studio" },
  { src: "https://Thundermac-Images.b-cdn.net/mac/displays.svg",    label: "Displays",     width: 90, height: 49, path: "displays" },
  { src: "https://Thundermac-Images.b-cdn.net/mac/accessories.svg", label: "Accessories",  width: 33, height: 34, path: "accessories" },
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
            const href = `/Mac/${item.path}`;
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
