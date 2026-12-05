import { ChevronRightIcon } from '@heroicons/react/24/outline';
import Image from "next/image";
import Link from 'next/link';

export default function Essentials() {
  return (
    <div className="px-6 md:px-20 max-w-[2000px] mx-auto mb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between mt-20">
        <p className="text-[30px] md:text-[37px] font-bold mb-4 md:mb-0">
          Apple Watch essentials.
        </p>
        <Link href="/watch/accessories">
          <div className="flex items-center">
            <p className="text-[#0066CC] text-[18px]">Apple Watch accessories</p>
            <ChevronRightIcon className="w-5 h-5 ml-3 text-[#0066CC]" />
          </div>
        </Link>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">

        {/* A splash of color */}
        <div
          className="group relative bg-white flex flex-col justify-start pt-10 px-4 md:px-10 text-center items-center
                     rounded-3xl min-h-[320px] md:max-h-[100%] overflow-hidden
                     transform-gpu will-change-transform
                     transition duration-700 ease-[cubic-bezier(.19,1,.22,1)]
                     hover:scale-[1.015]"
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

          <p className="text-[24px] md:text-[31px] font-bold transition-transform duration-500 group-hover:-translate-y-0.5 mb-3">
            A splash of color
          </p>
          <p className="text-[17px] transition-transform duration-500 group-hover:-translate-y-0.5">
            Save big with pre-owned iPhones.
          </p>

          <div className="flex items-center justify-center mt-4 mb-8 transition-transform duration-500 group-hover:-translate-y-0.5">
            <Link href="/pre-owned/iphone-refurbished">
              <p className="text-[#0066CC] text-[14px] md:text-[18px] text-center">
                Shop Now
              </p>
            </Link>
            <ChevronRightIcon className="w-4 h-4 md:w-5 md:h-5 ml-2 text-[#0066CC]" />
          </div>

          <Image
            src="https://Thundermac-Images.b-cdn.net/watch/watch_essentials.webp"
            alt="Apple Watch straps in different colors"
            width={760}
            height={430}
            sizes="(min-width: 2000px) 850px, (min-width: 768px) calc((100vw - 360px) / 2), calc(100vw - 80px)"
            className="w-full aspect-[760/430] object-cover object-[center_80%] mt-auto
                       transform-gpu transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)]
                       group-hover:scale-[1.05]"
          />
        </div>

        {/* Watch Accessories */}
        <div
          className="group relative bg-white flex flex-col justify-start pt-10 px-4 md:px-10 text-center items-center
                     rounded-3xl min-h-[320px] md:max-h-[100%] overflow-hidden
                     transform-gpu will-change-transform
                     transition duration-700 ease-[cubic-bezier(.19,1,.22,1)]
                     hover:scale-[1.015]"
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

          <p className="text-[24px] md:text-[31px] font-bold transition-transform duration-500 group-hover:-translate-y-0.5 mb-3">
            Watch Accessories
          </p>
          <p className="text-[17px] transition-transform duration-500 group-hover:-translate-y-0.5">
            Premium accessories for Apple Watch.
          </p>

          <div className="flex items-center justify-center mt-4 mb-8 transition-transform duration-500 group-hover:-translate-y-0.5">
            <Link href="/accessories/iphone-accessories">
              <p className="text-[#0066CC] text-[14px] md:text-[18px] text-center">
                Shop Now
              </p>
            </Link>
            <ChevronRightIcon className="w-4 h-4 md:w-5 md:h-5 ml-2 text-[#0066CC]" />
          </div>

          <Image
            src="https://Thundermac-Images.b-cdn.net/watch/watch-accessories.webp"
            alt="Premium Apple Watch accessories"
            width={760}
            height={430}
            sizes="(min-width: 2000px) 850px, (min-width: 768px) calc((100vw - 360px) / 2), calc(100vw - 80px)"
            className="w-full aspect-[760/430] object-cover object-[center_80%] mt-auto
                       transform-gpu transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)]
                       group-hover:scale-[1.05]"
          />
        </div>
      </div>
    </div>
  );
}
