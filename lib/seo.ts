import type { Metadata } from 'next';

export const siteOrigin = 'https://thundermac.com';

export const storefrontPages = {
  "/accessories/ipad-accessories": "iPad Accessories",
  "/accessories/iphone-accessories": "iPhone Accessories",
  "/accessories/mac-accessories": "Mac Accessories",
  "/accessories": "Apple Accessories",
  "/accessories/watch-accesories": "Apple Watch Accessories",
  "/airpods/airpods-2": "AirPods (2nd generation)",
  "/airpods/airpods-3": "AirPods (3rd generation)",
  "/airpods/airpods-4": "AirPods 4",
  "/airpods/airpods-5": "AirPods 5",
  "/airpods/airpods-max": "AirPods Max",
  "/airpods/airpods-pro": "AirPods Pro",
  "/airpods": "AirPods Prices in Sri Lanka",
  "/ipad/accessories": "iPad Keyboards & Accessories",
  "/ipad/ipad": "iPad",
  "/ipad/ipad-air": "iPad Air",
  "/ipad/ipad-pro": "iPad Pro",
  "/ipad/keyboard": "iPad Keyboards",
  "/ipad": "iPad Prices in Sri Lanka",
  "/ipad/pencil": "Apple Pencil",
  "/iphone/airtag": "AirTag",
  "/iphone/iphone-13": "iPhone 13",
  "/iphone/iphone-14": "iPhone 14",
  "/iphone/iphone-15": "iPhone 15",
  "/iphone/iphone-16": "iPhone 16",
  "/iphone/iphone-16-e": "iPhone 16e",
  "/iphone/iphone-17-e": "iPhone 17e",
  "/iphone/iphone-16-pro": "iPhone 16 Pro",
  "/iphone/iphone-17": "iPhone 17",
  "/iphone/iphone-17-pro": "iPhone 17 Pro",
  "/iphone/iphone-18-pro": "iPhone 18 Pro",
  "/iphone/iphone-duo": "iPhone Duo",
  "/iphone/iphone-accessories": "iPhone Accessories",
  "/iphone/iphone-air": "iPhone Air",
  "/iphone": "iPhone Prices in Sri Lanka",
  "/mac/accessories": "Mac Accessories & Peripherals",
  "/mac/displays": "Mac Displays",
  "/mac/imac": "iMac",
  "/mac/mac-mini": "Mac mini",
  "/mac/mac-studio": "Mac Studio",
  "/mac/macbook-air": "MacBook Air",
  "/mac/macbook-pro": "MacBook Pro",
  "/mac": "Mac & MacBook Prices in Sri Lanka",
  "/": "Apple Products in Sri Lanka",
  "/pre-owned/ipad-refurbished": "Pre-Owned iPad",
  "/pre-owned/iphone-refurbished": "Pre-Owned iPhone",
  "/pre-owned/mac-refurbished": "Pre-Owned Mac",
  "/pre-owned": "Pre-Owned Apple Products",
  "/pre-owned/watch-refurbished": "Pre-Owned Apple Watch",
  "/services": "Apple Device Services",
  "/tv-home/homepod": "HomePod",
  "/tv-home/homepod-mini": "HomePod mini",
  "/tv-home": "Apple TV & HomePod",
  "/tv-home/tv-4k": "Apple TV 4K",
  "/watch/accessories": "Apple Watch Accessories & Bands",
  "/watch/airpods": "AirPods for Apple Watch",
  "/watch/bands": "Apple Watch Bands",
  "/watch": "Apple Watch Prices in Sri Lanka",
  "/watch/watch": "Apple Watch Series",
  "/watch/watch-11": "Apple Watch Series 11",
  "/watch/watch-12": "Apple Watch Series 12",
  "/watch/watch-se": "Apple Watch SE",
  "/watch/watch-ultra": "Apple Watch Ultra",
} as const;

type StorefrontPath = keyof typeof storefrontPages;

const descriptions: Partial<Record<StorefrontPath, string>> = {
  "/": "Shop Apple products in Sri Lanka at Thundermac. Explore iPhone, MacBook, iPad, Apple Watch, AirPods and accessories.",
  "/iphone": "Compare iPhone prices in Sri Lanka and explore models, storage options and accessories at Thundermac.",
  "/mac": "Compare Mac prices in Sri Lanka. Explore MacBook Air, MacBook Pro, iMac, Mac mini and Mac Studio at Thundermac.",
  "/services": "Explore Apple device services and contact Thundermac in Sri Lanka.",
  "/airpods/airpods-max": "Explore AirPods Max at Thundermac. Check prices, colours and availability in Sri Lanka.",
  "/accessories/ipad-accessories": "Shop iPad accessories in Sri Lanka at Thundermac, including keyboards, Apple Pencil and charging accessories.",
};

export function storefrontMetadata(path: StorefrontPath): Metadata {
  const title = storefrontPages[path];

  return {
    title: `${title} | Thundermac`,
    description: descriptions[path] ?? `Explore ${title} at Thundermac. Check the selection and availability in Sri Lanka.`,
    alternates: { canonical: new URL(path, siteOrigin) },
  };
}
