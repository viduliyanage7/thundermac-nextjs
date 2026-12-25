import type { Metadata } from 'next';

export const siteOrigin = 'https://thundermac.com';

export const storefrontPages = {
  "/accessories/ipad-accessories": "iPad Accessories",
  "/accessories/iphone-accessories": "iPhone Accessories",
  "/accessories/mac-accessories": "Mac Accessories",
  "/accessories": "Apple Accessories",
  "/accessories/watch-accessories": "Apple Watch Accessories",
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
  "/iphone-price-in-sri-lanka": "iPhone Price in Sri Lanka - All Models",
  "/macbook-price-in-sri-lanka": "MacBook Price in Sri Lanka - Air, Pro & Neo",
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

const descriptions: Record<StorefrontPath, string> = {
  "/": "Shop Apple products in Sri Lanka at Thundermac. Explore iPhone, MacBook, iPad, Apple Watch, AirPods and accessories.",
  "/accessories": "Apple accessories in Sri Lanka: cases, chargers, cables, keyboards, mice, speakers and more for iPhone, iPad, Mac and Apple Watch.",
  "/accessories/ipad-accessories": "Shop iPad accessories in Sri Lanka at Thundermac, including keyboards, Apple Pencil and charging accessories.",
  "/accessories/iphone-accessories": "iPhone cases, chargers, cables, power banks and car mounts available in Sri Lanka from Thundermac.",
  "/accessories/mac-accessories": "Keyboards, mice, hubs, stands, sleeves and chargers for MacBook and desktop Mac, sold in Sri Lanka by Thundermac.",
  "/accessories/watch-accessories": "Apple Watch bands and charging cables available in Sri Lanka. Browse sport, loop and Milanese styles at Thundermac.",
  "/airpods": "AirPods prices in Sri Lanka. Compare AirPods, AirPods Pro and AirPods Max at Thundermac in Colombo.",
  "/airpods/airpods-2": "AirPods 2nd generation with charging case. See the current price and availability in Sri Lanka at Thundermac.",
  "/airpods/airpods-3": "AirPods 3rd generation with spatial audio. See the current price and availability in Sri Lanka at Thundermac.",
  "/airpods/airpods-4": "AirPods 4, with and without Active Noise Cancellation. Compare prices in Sri Lanka at Thundermac.",
  "/airpods/airpods-5": "AirPods 5 in Sri Lanka, including the wireless charging case model. Compare prices and order from Thundermac.",
  "/airpods/airpods-max": "Explore AirPods Max at Thundermac. Check prices, colours and availability in Sri Lanka.",
  "/airpods/airpods-pro": "AirPods Pro with Active Noise Cancellation. Compare models and prices in Sri Lanka at Thundermac.",
  "/ipad": "iPad prices in Sri Lanka. Compare iPad, iPad Air and iPad Pro, with keyboards and Apple Pencil, at Thundermac.",
  "/ipad/accessories": "Magic Keyboard, Smart Folio, Apple Pencil and more iPad accessories available in Sri Lanka from Thundermac.",
  "/ipad/ipad": "The standard iPad for study, work and play. Compare storage, colours and prices in Sri Lanka at Thundermac.",
  "/ipad/ipad-air": "iPad Air in 11-inch and 13-inch sizes. Compare chips, storage and prices in Sri Lanka at Thundermac.",
  "/ipad/ipad-pro": "iPad Pro in 11-inch and 13-inch sizes. Compare storage options and prices in Sri Lanka at Thundermac.",
  "/ipad/keyboard": "Magic Keyboard and Smart Keyboard options for iPad. Find the right fit and price in Sri Lanka at Thundermac.",
  "/ipad/pencil": "Apple Pencil Pro, Apple Pencil 2 and Apple Pencil USB-C. Compare prices in Sri Lanka at Thundermac.",
  "/iphone": "Compare iPhone prices in Sri Lanka and explore models, storage options and accessories at Thundermac.",
  "/iphone-price-in-sri-lanka": "Current iPhone prices in Sri Lanka for every model at Thundermac. Compare storage and colours, then order online or visit us in Colombo 05.",
  "/iphone/airtag": "Apple AirTag item tracker for keys, bags and luggage. See the current price in Sri Lanka at Thundermac.",
  "/iphone/iphone-13": "iPhone 13 price in Sri Lanka. Compare storage and colour options available from Thundermac.",
  "/iphone/iphone-14": "iPhone 14 price in Sri Lanka. Compare storage and colour options available from Thundermac.",
  "/iphone/iphone-15": "iPhone 15 price in Sri Lanka. Compare storage and colour options available from Thundermac.",
  "/iphone/iphone-16": "iPhone 16 price in Sri Lanka. Choose your colour and storage and order from Thundermac in Colombo.",
  "/iphone/iphone-16-e": "iPhone 16e price in Sri Lanka, Apple's lower-cost iPhone 16 model. Compare storage and colours at Thundermac.",
  "/iphone/iphone-16-pro": "iPhone 16 Pro and Pro Max in Sri Lanka. Compare prices, storage and titanium finishes at Thundermac.",
  "/iphone/iphone-17": "iPhone 17 price in Sri Lanka. See every colour and storage option available from Thundermac.",
  "/iphone/iphone-17-e": "iPhone 17e price in Sri Lanka. Compare storage and colour options and order from Thundermac.",
  "/iphone/iphone-17-pro": "iPhone 17 Pro and Pro Max prices in Sri Lanka. Compare storage and colours and order from Thundermac.",
  "/iphone/iphone-18-pro": "iPhone 18 Pro and Pro Max prices in Sri Lanka. Compare storage and finishes and pre-order from Thundermac.",
  "/iphone/iphone-accessories": "iPhone cases, chargers, cables, power banks and car mounts available in Sri Lanka from Thundermac.",
  "/iphone/iphone-air": "iPhone Air price in Sri Lanka. Compare storage and colour options for Apple's thin iPhone at Thundermac.",
  "/iphone/iphone-duo": "iPhone Duo, Apple's two-display iPhone. See storage options and the price in Sri Lanka at Thundermac.",
  "/mac": "Compare Mac prices in Sri Lanka. Explore MacBook Air, MacBook Pro, iMac, Mac mini and Mac Studio at Thundermac.",
  "/macbook-price-in-sri-lanka": "Current MacBook prices in Sri Lanka for MacBook Air, MacBook Pro and MacBook Neo. Compare memory and storage options at Thundermac.",
  "/mac/accessories": "Magic Keyboard, Magic Mouse, chargers and adapters for Mac, available in Sri Lanka from Thundermac.",
  "/mac/displays": "Apple Studio Display and Studio Display XDR prices in Sri Lanka. Compare models at Thundermac.",
  "/mac/imac": "iMac all-in-one desktop prices in Sri Lanka. Compare chip, memory and storage options at Thundermac.",
  "/mac/mac-mini": "Mac mini price in Sri Lanka. Compare chip, memory and storage configurations available from Thundermac.",
  "/mac/mac-studio": "Mac Studio price in Sri Lanka. Compare Max and Ultra configurations for demanding work at Thundermac.",
  "/mac/macbook-air": "MacBook Air price in Sri Lanka. Compare 13-inch and 15-inch models, memory and storage at Thundermac.",
  "/mac/macbook-pro": "MacBook Pro price in Sri Lanka. Compare 14-inch and 16-inch models with Pro and Max chips at Thundermac.",
  "/pre-owned": "Pre-owned iPhone, iPad, Mac and Apple Watch in Sri Lanka. See what is in stock and compare prices at Thundermac.",
  "/pre-owned/ipad-refurbished": "Pre-owned iPads in Sri Lanka at lower prices than new. See the models currently available at Thundermac.",
  "/pre-owned/iphone-refurbished": "Pre-owned iPhones in Sri Lanka. See the models, storage options and prices currently available at Thundermac.",
  "/pre-owned/mac-refurbished": "Pre-owned MacBook and Mac computers in Sri Lanka. See available configurations and prices at Thundermac.",
  "/pre-owned/watch-refurbished": "Pre-owned Apple Watch in Sri Lanka. See the series and sizes currently available at Thundermac.",
  "/services": "Explore Apple device services and contact Thundermac in Sri Lanka.",
  "/tv-home": "Apple TV 4K, HomePod and HomePod mini prices in Sri Lanka. Shop Apple home products at Thundermac.",
  "/tv-home/homepod": "HomePod smart speaker in Sri Lanka. See colours and the current price at Thundermac.",
  "/tv-home/homepod-mini": "HomePod mini price in Sri Lanka. Choose from the available colours at Thundermac.",
  "/tv-home/tv-4k": "Apple TV 4K price in Sri Lanka. Compare storage options at Thundermac.",
  "/watch": "Apple Watch prices in Sri Lanka. Compare Apple Watch Series, SE and Ultra models and bands at Thundermac.",
  "/watch/accessories": "Apple Watch chargers, bands and accessories available in Sri Lanka from Thundermac.",
  "/watch/airpods": "AirPods that pair with your Apple Watch for music and calls. Compare prices in Sri Lanka at Thundermac.",
  "/watch/bands": "Apple Watch bands in Sri Lanka: sport, loop and Milanese styles. Find your size and colour at Thundermac.",
  "/watch/watch": "Apple Watch Series models in Sri Lanka. Compare sizes, straps and prices at Thundermac.",
  "/watch/watch-11": "Apple Watch Series 11 price in Sri Lanka. Compare sizes and bands at Thundermac.",
  "/watch/watch-12": "Apple Watch Series 12 price in Sri Lanka in 42mm and 46mm, with aluminium, titanium and ceramic cases.",
  "/watch/watch-se": "Apple Watch SE price in Sri Lanka. Compare sizes and bands for Apple's lower-cost watch at Thundermac.",
  "/watch/watch-ultra": "Apple Watch Ultra price in Sri Lanka. Compare titanium finishes and bands at Thundermac.",
};

// Pages that show the same products as another page point search engines at that one.
const canonicalOverrides: Partial<Record<StorefrontPath, StorefrontPath>> = {
  "/iphone/iphone-accessories": "/accessories/iphone-accessories",
};

export const sitemapPaths = (Object.keys(storefrontPages) as StorefrontPath[])
  .filter((path) => !canonicalOverrides[path]);

const shareImage = (name: string) => `https://Thundermac-Images.b-cdn.net/latest-products/store-card-40-holiday-${name}`;

// Social preview image by section; the first matching prefix wins.
const shareImages: [string, string][] = [
  ["/iphone", shareImage("iphone-18-pro-202611.webp")],
  ["/mac", shareImage("macbook-pro-202611.webp")],
  ["/watch", shareImage("watch-s12-202611.webp")],
  ["/airpods", shareImage("airpods-202611.jpg")],
  ["/tv-home", shareImage("apple-tv-4k-202611.webp")],
];

export const defaultShareImage = shareImage("iphone-duo-202611.webp");

export function storefrontMetadata(path: StorefrontPath): Metadata {
  const fullTitle = `${storefrontPages[path]} | Thundermac`;
  const title = fullTitle.length <= 60 ? fullTitle : storefrontPages[path];
  const description = descriptions[path];
  const canonical = new URL(canonicalOverrides[path] ?? path, siteOrigin);
  const image = shareImages.find(([prefix]) => path.startsWith(prefix))?.[1] ?? defaultShareImage;

  return {
    title,
    description,
    alternates: { canonical: canonical.href },
    openGraph: {
      title,
      description,
      url: canonical.href,
      siteName: 'Thundermac',
      type: 'website',
      images: [{ url: image, alt: storefrontPages[path] }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
