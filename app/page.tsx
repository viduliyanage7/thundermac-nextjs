export const dynamic = 'force-dynamic';

import Hero from '@/components/Hero/Hero';
import HomeiPhone from './Home/iPhone';
import Image from 'next/image';
import HomeMacBook from './Home/macbook';
import HomeiMac from './Home/imac';
import HomeIpad from './Home/iPad';
import HomeWatch from './Home/watch';
import HomeMacMini from './Home/mac-mini';
import Categories from './Home/categories';
import LatestProducts from './Home/latestProducts';
import MacEssentialsWrapper from './Home/mac-EssentialsWrapper';
import IphoneEssentialsWrapper from './Home/iphone-EssentialsWrapper';
import WatchEssentialsWrapper from './Home/watch-EssentialsWrapper';


const LatestProductDetails = [
  { id: 1, img: "/Home/LatestProducts/iPhone-16-pro.webp", Title: "iPhone 16 Pro", AI: "True", Description: "With a titanium design, A19 chip, and advanced pro camera.", Text: 'White', Link: "/iPhone" },
  { id: 2, img: "/Home/LatestProducts/Macbook-Air.webp", Title: "MacBook Air", AI: "True", Description: "With a fanless M4 chip, thin body and stunning Retina display.", Text: 'Black', Link: "/mac" },
  { id: 3, img: "/Home/LatestProducts/iPad-Air.webp", Title: "iPad Air", AI: "True", Description: "With a sleek build, M2 chip and an edge-to-edge Liquid Retina display.", Text: 'Black', Link: "/iPad" },
  { id: 4, img: "/Home/LatestProducts/Apple-Watch-10.webp", Title: "Apple Watch Series 10", AI: "False", ShortDescription: "Thinstant classic.", Description: "With a refined design, new sensors and a crisp always-on display.", Text: 'Black', Link: "/Watch" },
  { id: 5, img: "/Home/LatestProducts/iPhone-16e.webp", Title: "iPhone 16e", AI: "True", Description: "With a compact body, A17 chip and AI-smart camera features.", Text: 'Black', Link: "/iPhone" },
  { id: 6, img: "/Home/LatestProducts/iPad.webp", Title: "iPad", AI: "False", ShortDescription: "Lovable. Drawable. Magical.", Description: "With vibrant colors, Apple Pencil support, and a fun, creative experience.", Text: 'Black', Link: "/iPad" },
  { id: 7, img: "/Home/LatestProducts/Mac-studio.webp", Title: "Mac Studio", AI: "True", Description: "With ultra-fast M4 Ultra chip, compact build, and pro-grade performance.", Text: 'Black', Link: "/mac" },
  { id: 8, img: "/Home/LatestProducts/iPhone-16.webp", Title: "iPhone 16", AI: "True", Description: "With a sleek design, A18 chip, and a dual camera powered by Apple Intelligence.", Text: 'White', Link: "/iPhone" },
  { id: 9, img: "/Home/LatestProducts/Apple-watch-ultra-2.webp", Title: " Apple Watch Ultra 2", AI: "False", ShortDescription: "New finish. Never quit.", Description: "With a titanium case, bright display, and new gesture controls.", Text: 'White', Link: "/mac" },
];

export default async function HomePage() {
  return (
    <div className='mt-13'>
      <Hero />
      <Categories />
      <div>
        <div className="p-6 md:p-0 max-w-[2000px] mx-auto flex justify-between items-center pl-6 pr-6 md:pl-20">
          <p className="text-[40px] font-bold text-left mt-10 mb-10">Latest Products</p>
        </div>
        <LatestProducts details={LatestProductDetails} />
      </div>
      <HomeiPhone />
      <IphoneEssentialsWrapper />
      <HomeMacBook />
      <div className="w-full mt-10">
        <Image
          src="/Home/Apple-Mac-mini-home-banner.webp"
          alt="Mac Essentials"
          width={1054}
          height={202}
          className="object-contain w-full h-auto"
          priority
        />
      </div>
      <HomeMacMini />
      <div className="w-full mt-10">
        <Image
          src="/Home/Apple-iMac-home-banner.webp"
          alt="Mac Essentials"
          width={1054}
          height={202}
          className="object-contain w-full h-auto"
          priority
        />
      </div>
      <HomeiMac />
      <MacEssentialsWrapper />
      <HomeIpad />
      <div className="w-full mt-10">
        <Image
          src="/Home/Apple-Watch-home-banner.webp"
          alt="Mac Essentials"
          width={1054}
          height={202}
          className="object-contain w-full h-auto"
          priority
        />
      </div>
      <HomeWatch />
      <WatchEssentialsWrapper />
      
    </div>
  );
}
