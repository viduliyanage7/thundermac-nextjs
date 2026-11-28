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
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-duo.png", label: "iPhone Duo", width: 40, height: 14, path: "iphone-duo" },
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-18-pro.png", label: "iPhone 18 Pro", width: 40, height: 14, path: "iphone-18-pro" },
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-17-pro.webp", label: "iPhone 17 Pro", width: 40, height: 14, path: "iphone-17-pro" },
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-17-air.webp", label: "iPhone Air", width: 40, height: 7, path: "iphone-air" },
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-17.webp", label: "iPhone 17", width: 40, height: 7, path: "iphone-17" },
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-16-pro.webp", label: "iPhone 16 Pro", width: 40, height: 10, path: "iphone-16-pro" },
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-16.webp", label: "iPhone 16", width: 40, height: 10, path: "iphone-16" },
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-16-e.webp", label: "iPhone 16e", width: 40, height: 10, path: "iphone-16-e" },
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-15.webp", label: "iPhone 15", width: 40, height: 7, path: "iphone-15" },
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-14.webp", label: "iPhone 14", width: 40, height: 7, path: "iphone-14" },
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-13.webp", label: "iPhone 13", width: 40, height: 14, path: "iphone-13" },
  // { src: "/iPhone/airtag.svg", label: "AirTag", width: 32, height: 49, path: "airtag" },
  { src: "https://Thundermac-Images.b-cdn.net/iphone/iphone-accesories.png", label: "Accessories", width: 63, height: 34, path: "iphone-accessories" },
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
      className={` h-auto transition-all duration-300 ease-in-out transform ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
        } absolute top-full left-0 right-0 md:z-45 bg-black py-4 text-white shadow-md`}
    >
      <div className="overflow-x-auto px-10">
        <div className="mt-10 flex w-max gap-20 items-center md:mx-auto md:w-auto md:max-w-[80%] md:flex-wrap md:justify-center">
          {Items.map((item, index) => {
            const href = `/iphone/${item.path}`;
            const hrefLower = href.toLowerCase();
            const isSelected =
              current === hrefLower || current.startsWith(`${hrefLower}/`);

            return (
              <Link
                className="transition delay-145 duration-300 ease-in-out hover:-translate-y-1 hover:scale-100"
                key={index}
                href={href}
                aria-current={isSelected ? "page" : undefined}
              >
                <div
                  className="flex-shrink-0 text-center flex flex-col items-center"
                  style={{ height: "100%", justifyContent: "flex-start" }}
                >
                  <div
                    style={{
                      height: 50,
                      display: "flex",
                      alignItems: "flex-end",

                    }}
                  >
                    <Image
                      src={item.src}
                      alt={item.label}
                      width={item.width}
                      height={item.height}
                    />
                  </div>
                  <p
                    className={`w-[90px] text-[14px] mt-2 ${isSelected ? "text-blue-440" : "text-white"
                      }`}
                  >
                    {item.label}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

    </div >
  );
}
