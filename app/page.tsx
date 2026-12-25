import { defaultShareImage, siteOrigin, storefrontMetadata } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const revalidate = 60;

import Hero from '@/components/Hero/Hero';
import HomeCarousel from '@/components/HomeCarousel/HomeCarousel';
import Image from 'next/image';
import Categories from './Home/categories';
import LatestProducts from './Home/latestProducts';

import HomeiPhone from './Home/iPhone';
import HomeMacBookAir from './Home/macbook-air';
import HomeiMac from './Home/imac';
import HomeIpad from './Home/iPad';
import HomeWatch from './Home/watch';
import HomeMacMini from './Home/mac-mini';
import MacEssentialsWrapper from './Home/mac-essentials';
import IphoneEssentialsWrapper from './Home/iphone-essentials';
import WatchEssentialsWrapper from './Home/watch-essentials';
import HomeMacBookPro from './Home/macbook-pro';

export const metadata = storefrontMetadata("/");

const LatestProductDetails = [
  // { id: 1, img: "https://Thundermac-Images.b-cdn.net/macbook_neo.jpeg", Title: "MacBook Neo", AI: "True", Description: "The magic of Mac at a surprising price.", Text: 'black', Link: "/iphone", bg:"#ffffffff" },
  // { id: 2, img: "https://Thundermac-Images.b-cdn.net/iphone_17e.jpeg", Title: "iPhone 17e", AI: "True", Description: "Feature stacked. Value packed.", Text: 'black', Link: "/iphone", bg:"#ffffffff" },
  // { id: 3, img: "https://Thundermac-Images.b-cdn.net/MacBook-Pro-M4-hero.jpg", Title: "MacBook Pro", AI: "True", Description: "Now with M5, M5 Pro, and M5 Max.", Text: 'white', Link: "/iphone", bg:"#000000" },
  // { id: 4, img: "https://Thundermac-Images.b-cdn.net/macbook_air.jpeg", Title: "MacBook Air", AI: "True", Description: "Now supercharged by M5.", Text: 'black', Link: "/iphone", bg:"#FFFFFF" },
  // { id: 5, img: "https://Thundermac-Images.b-cdn.net/ipad.jpeg", Title: "iPad Air", AI: "True", Description: "Now supercharged by M4.", Text: 'black', Link: "/iphone", bg:"#FFFFFF" },
  // { id: 6, img: "https://Thundermac-Images.b-cdn.net/studio_display.jpeg", Title: "Studio Display", AI: "True", Description: "A sight to be bold.", Text: 'black', Link: "/iphone", bg:"#FFFFFF" },
  // { id: 7, img: "https://Thundermac-Images.b-cdn.net/studio_display_xdr.jpeg", Title: "Studio Display XDR", AI: "True", Description: "Pixel sharpener.", Text: 'White', Link: "/iphone", bg:"rgb(0, 0, 0)" },
  // { id: 8, img: "https://Thundermac-Images.b-cdn.net/iphone-17-pro.jpeg", Title: "iPhone 17 Pro", AI: "True", Description: "All out Pro.", Text: 'White', Link: "/iphone", bg:"rgb(0, 0, 0)" },
  // { id: 9, img: "https://Thundermac-Images.b-cdn.net/apple-watch-11.jpeg", Title: "Apple Watch Series 11", AI: "True", Description: "The ultimate way to watch your health.", Text: 'black', Link: "/iphone", bg:"#FFFFFF" },
  // { id: 10, img: "https://Thundermac-Images.b-cdn.net/iphone-17.jpeg", Title: "iPhone 17", AI: "True", Description: "Magichromatic.", Text: 'black', Link: "/iphone", bg:"#FFFFFF" },
  // { id: 11, img: "https://Thundermac-Images.b-cdn.net/iphone-air.jpeg", Title: "iPhone Air", AI: "True", Description: "The thinnest iPhone ever.", Text: 'black', Link: "/iphone", bg:"#FFFFFF" },
  // { id: 12, img: "https://Thundermac-Images.b-cdn.net/watch-SE.jpeg", Title: "Apple Watch SE 3", AI: "True", Description: "Walk it. Talk it. Track it. Love it.", Text: 'black', Link: "/iphone", bg:"#FFFFFF" },

  // new products
  { id: 13, img: "https://Thundermac-Images.b-cdn.net/latest-products/store-card-40-holiday-iphone-duo-202611.webp", Title: "iPhone Duo", AI: "False", ShortDescription: "Two displays. Endless possibilities.", Description: "Unfold a whole new way to create and connect.", Text: 'black', Link: "/iphone/iphone-duo", bg: "#f9cbb6" },
  { id: 14, img: "https://Thundermac-Images.b-cdn.net/latest-products/store-card-40-holiday-iphone-18-pro-202611.webp", Title: "iPhone 18 Pro", AI: "False", ShortDescription: "All out Pro.", Description: "Pro camera system. Next-level performance.", Text: 'black', Link: "/iphone/iphone-18-pro", bg: "#f7c9df" },
  { id: 15, img: "https://Thundermac-Images.b-cdn.net/latest-products/store-card-40-holiday-macbook-pro-202611.webp", Title: "MacBook Pro", AI: "False", ShortDescription: "Mind-blowing. Head-turning.", Description: "Supercharged with M6, M6 Pro, and M6 Max.", Text: 'black', Link: "/mac/macbook-pro", bg: "#c7c0ed" },
  { id: 16, img: "https://Thundermac-Images.b-cdn.net/latest-products/store-card-40-holiday-imac-202611.webp", Title: "iMac", AI: "False", ShortDescription: "All-in-one. All-out brilliant.", Description: "Vibrant 24-inch 4.5K Retina display.", Text: 'black', Link: "/mac/imac", bg: "#f9c4de" },
  // { id: 17, img: "https://Thundermac-Images.b-cdn.net/latest-products/store-card-40-holiday-ipad-mini-202611.webp", Title: "iPad Mini", AI: "False", ShortDescription: "Mega power. Mini sized.", Description: "Ultra-portable design with all-day battery life.", Text: 'black', Link: "/ipad/ipad", bg: "#f9e79f" },
  { id: 18, img: "https://Thundermac-Images.b-cdn.net/latest-products/store-card-40-holiday-airpods-202611.jpg", Title: "AirPods 5", AI: "False", ShortDescription: "Iconic sound. Now smarter.", Description: "Adaptive Audio and effortless setup.", Text: 'white', Link: "/airpods/airpods-5", bg: "#4e0e23" },
  { id: 19, img: "https://Thundermac-Images.b-cdn.net/latest-products/store-card-40-holiday-watch-s12-202611.webp", Title: "Apple Watch Series 12", AI: "False", ShortDescription: "Thinner. Faster. Smarter.", Description: "The ultimate way to watch your health.", Text: 'black', Link: "/watch/watch-12", bg: "#b9d5ee" },
  { id: 20, img: "https://Thundermac-Images.b-cdn.net/latest-products/store-card-40-holiday-watch-ultra-202611.jpg", Title: "Apple Watch Ultra 4", AI: "False", ShortDescription: "Built for the extreme.", Description: "Rugged titanium case with precision GPS.", Text: 'black', Link: "/watch/watch-ultra", bg: "#f16c37" },
  { id: 21, img: "https://Thundermac-Images.b-cdn.net/latest-products/store-card-40-holiday-homepod-202611.webp", Title: "HomePod mini", AI: "False", ShortDescription: "Big sound. Compact design.", Description: "Room-filling 360-degree audio for every room.", Text: 'black', Link: "/tv-home/homepod-mini", bg: "#51b890" },
  { id: 22, img: "https://Thundermac-Images.b-cdn.net/latest-products/store-card-40-holiday-apple-tv-4k-202611.webp", Title: "Apple TV 4K", AI: "False", ShortDescription: "The Apple experience. Cinematic.", Description: "4K Dolby Vision with Siri Remote.", Text: 'black', Link: "/tv-home/tv-4k", bg: "#d9e378" },
];

const storeSchema = {
  '@context': 'https://schema.org',
  '@type': 'ElectronicsStore',
  name: 'Thundermac',
  url: siteOrigin,
  logo: 'https://Thundermac-Images.b-cdn.net/logo.webp',
  image: defaultShareImage,
  telephone: '+94777710555',
  email: 'support@thundermac.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No 7C, Isipathana Mawatha',
    addressLocality: 'Colombo 05',
    addressCountry: 'LK',
  },
  sameAs: [
    'https://www.facebook.com/expertmac/',
    'https://www.tiktok.com/@thundermac_',
    'https://www.instagram.com/_thundermac_/',
  ],
};

export default function HomePage() {
  return (
    <div className="mt-13">
      <h1 className="sr-only">Apple Products in Sri Lanka</h1>
      <JsonLd data={storeSchema} />
      <div style={{ height: 'calc(100dvh - 52px)' }}>
        <HomeCarousel />
      </div>

      <Categories />

      <div>
        <div className="p-6 md:p-0 max-w-[2000px] mx-auto flex gap-3 items-center pl-6 pr-6 md:pl-20">
          <p className="text-[15px] md:text-[40px] font-bold mt-10 mb-10">Be the First.</p>
          <p className="text-[15px] md:text-[40px] font-bold text-[#0071E3] mt-10 mb-10">Pre-Order</p>
          <p className="text-[15px] md:text-[40px] font-bold mt-10 mb-10">Your New iPhone</p>
        </div>

        <LatestProducts details={LatestProductDetails} />
      </div>

      <HomeiPhone />
      <IphoneEssentialsWrapper />
      <HomeMacBookAir />
      <HomeMacBookPro />

      <div className="w-full mt-10">
        <Image src="https://Thundermac-Images.b-cdn.net/Apple-Mac-mini-home-banner.webp" alt="Mac Essentials" width={1054} height={202} className="object-contain w-full h-auto" priority />
      </div>

      <HomeMacMini />

      <div className="w-full mt-10">
        <Image src="https://Thundermac-Images.b-cdn.net/Apple-iMac-home-banner.webp" alt="iMac Banner" width={1054} height={202} className="object-contain w-full h-auto" priority />
      </div>

      <HomeiMac />
      <MacEssentialsWrapper />
      <HomeIpad />

      <div className="w-full mt-10">
        <Image src="https://Thundermac-Images.b-cdn.net/Apple-Watch-home-banner.webp" alt="Watch Banner" width={1054} height={202} className="object-contain w-full h-auto" priority />
      </div>

      <HomeWatch />
      <WatchEssentialsWrapper />
    </div>
  );
}
