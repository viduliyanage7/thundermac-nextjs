import Link from 'next/link';
import Image from 'next/image';

export default function Categories() {


  const macItems = [
    { src: "https://Thundermac-Images.b-cdn.net/Mac.webp", label: "Mac", width: 72, height: 30, path: "/Mac" },
    { src: "https://Thundermac-Images.b-cdn.net/iPhone.webp", label: "iPhone", width: 72, height: 32, path: "/iPhone" },
    { src: "https://Thundermac-Images.b-cdn.net/iPad.webp", label: "iPad", width: 42, height: 50, path: "/iPad" },
    { src: "https://Thundermac-Images.b-cdn.net/AppleWatch.webp", label: "Apple Watch", width: 18, height: 7, path: "/Watch" },
    { src: "https://Thundermac-Images.b-cdn.net/AirPods.webp", label: "AirPods", width: 28, height: 14, path: "/AirPods" },

    { src: "https://Thundermac-Images.b-cdn.net/AirTags.webp", label: "AirTag", width: 90, height: 49, path: "/iPhone/airtag" },
    { src: "https://Thundermac-Images.b-cdn.net/AppleTV.webp", label: "Apple TV", width: 33, height: 34, path: "/TV-Home" },
    { src: "https://Thundermac-Images.b-cdn.net/HomePod.webp", label: "HomePod", width: 33, height: 34, path: "/TV-Home/homepod" },

    { src: "https://Thundermac-Images.b-cdn.net/Accessories.webp", label: "Accessories", width: 33, height: 34, path: "/Accessories" },
  ];

  return (
    <div className="overflow-x-scroll bg-[#f5f5f7] py-4 px-10 mt-15 text-black pl-6 md:pl-20 mt-10 scrollbar-hide">

      <div className="flex gap-10 items-center justify-center w-max mx-auto">
        {macItems.map((item, index) => {
          return (
            <Link key={index} href={`${item.path}`}>
              <div
                className="flex-shrink-0 text-center flex flex-col items-center"
                style={{ height: 100, justifyContent: 'flex-start' }}
              >
                <div
                  style={{
                    height: 60,
                    display: 'flex',
                    alignItems: 'flex-end',
                  }}
                >
                  <Image src={item.src} alt={item.label} width={116} height={110} />
                </div>
                <p className={`text-sm mt-2 text-black font-semibold mt-5`}>
                  {item.label}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
