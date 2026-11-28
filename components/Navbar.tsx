'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  ShoppingBagIcon,
  Bars2Icon,
  XMarkIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import '../app/globals.css';
import SearchOverlay from './SearchOverlay';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';
import Image from 'next/image';


const MacSubmenu = dynamic(() => import('./menus/MacSubmenu'), { ssr: false });
const IphoneSubmenu = dynamic(() => import('./menus/iPhoneSubmenu'), { ssr: false });
const IpadSubmenu = dynamic(() => import('./menus/iPadSubmenu'), { ssr: false });
const WatchSubmenu = dynamic(() => import('./menus/WatchSubmenu'), { ssr: false });
const AirPodsSubmenu = dynamic(() => import('./menus/AirPodsSubmenu'), { ssr: false });
const TVSubmenu = dynamic(() => import('./menus/TvSubmenu'), { ssr: false });
const AccessoriesSubmenu = dynamic(() => import('./menus/AccessoriesSubmenu'), { ssr: false });
const RefurbishedSubmenu = dynamic(() => import('./menus/RefurbishedSubmenu'), { ssr: false });

export default function Navbar() {
  const pathname = usePathname();
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // small delay timer to avoid stealing clicks
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openWithDelay = (href: string) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    if (hoveredMenu) setHoveredMenu(href);
    else hoverTimer.current = setTimeout(() => setHoveredMenu(href), 120);
  };
  const cancelHover = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setHoveredMenu(null);
  };

  useEffect(() => {
    setHoveredMenu(null);
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    return () => { if (hoverTimer.current) clearTimeout(hoverTimer.current); };
  }, [pathname]);

  const menuLinks: Record<
    'Home' | 'iPhone' | 'Mac' | 'iPad' | 'Watch' | 'AirPods' | 'TV & Home' | 'Accessories' | 'Pre-Owned' | 'Services',
    string
  > = {
    Home: '/',
    iPhone: '/iphone',
    Mac: '/mac',
    iPad: '/ipad',
    Watch: '/watch',
    AirPods: '/airpods',
    'TV & Home': '/tv-home',
    Accessories: '/accessories',
    'Pre-Owned': '/pre-owned',
    Services: '/services',
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#000000] shadow-md text-white" onMouseLeave={cancelHover} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) cancelHover(); }}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between min-h-[56px]">
          <div className="flex items-center flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image
                src="https://Thundermac-Images.b-cdn.net/logo.webp"
                alt="ThunderMac Logo"
                width={120}
                height={40}
                priority
                className="object-contain h-10 w-auto"
              />
            </Link>

          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex flex-1 justify-center gap-6 text-[16px] font-medium">
            {Object.entries(menuLinks).map(([label, href]) => {
              const isActive = pathname === href || pathname.startsWith(href + '/');

              return (
                <div
                  key={href}
                  onMouseEnter={() => openWithDelay(href.toLowerCase())}
                  onFocus={() => openWithDelay(href.toLowerCase())}
                >
                  <Link
                    href={href}
                    className={`pb-1 transition-colors duration-200 ${isActive
                      ? 'border-b-2 border-[#0071E3] text-[#0071E3]'
                      : 'hover:text-[#80C2FF]'
                      }`}
                  >
                    {label}
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <MagnifyingGlassIcon className="h-5 w-5 text-white cursor-pointer" onClick={() => setSearchOpen(true)} />
            <ShoppingBagIcon className="h-5 w-5 text-white cursor-pointer" />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6 text-white" />
              ) : (
                <Bars2Icon className="h-6 w-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`fixed inset-0 z-50 bg-[#313233] flex flex-col px-6 py-6 space-y-6 text-xl font-semibold transform transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] ${mobileMenuOpen ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-4 opacity-0 scale-95 pointer-events-none'
            }`}
        >
          <div className="flex justify-end">
            <button onClick={() => setMobileMenuOpen(false)} className="focus:outline-none" aria-label="Close Menu">
              <XMarkIcon className="h-6 w-6 text-white" />
            </button>
          </div>
          {Object.keys(menuLinks).map((item) => (
            <Link key={item} href={menuLinks[item as keyof typeof menuLinks]} onClick={() => setMobileMenuOpen(false)}>
              <div className="w-full py-2 hover:bg-gray-700 px-2 rounded transition-colors duration-200">
                {item}
              </div>
            </Link>
          ))}
        </div>


        {/* Route-based submenus */}
        <div className="absolute left-0 right-0 z-30 top-[56px] md:hidden">
          {pathname.toLowerCase().startsWith('/mac') && <MacSubmenu />}
          {pathname.toLowerCase().startsWith('/iphone') && <IphoneSubmenu />}
          {pathname.toLowerCase().startsWith('/ipad') && <IpadSubmenu />}
          {pathname.toLowerCase().startsWith('/watch') && <WatchSubmenu />}
          {pathname.toLowerCase().startsWith('/airpods') && <AirPodsSubmenu />}
          {pathname.toLowerCase().startsWith('/tv-home') && <TVSubmenu />}
          {pathname.toLowerCase().startsWith('/accessories') && <AccessoriesSubmenu />}
          {pathname.startsWith('/pre-owned') && <RefurbishedSubmenu />}
        </div>

        {/* Hover-triggered submenus — render BELOW the nav, don't block link clicks */}
        <div
          className="absolute left-0 right-0 top-full hidden md:block"
        >
          {hoveredMenu === '/mac' && (
            <div className="pointer-events-auto">
              <MacSubmenu />
            </div>
          )}
          {hoveredMenu === '/iphone' && (
            <div className="pointer-events-auto">
              <IphoneSubmenu />
            </div>
          )}
          {hoveredMenu === '/ipad' && (
            <div className="pointer-events-auto">
              <IpadSubmenu />
            </div>
          )}
          {hoveredMenu === '/watch' && (
            <div className="pointer-events-auto">
              <WatchSubmenu />
            </div>
          )}
          {hoveredMenu === '/airpods' && (
            <div className="pointer-events-auto">
              <AirPodsSubmenu />
            </div>
          )}
          {hoveredMenu === '/tv-home' && (
            <div className="pointer-events-auto">
              <TVSubmenu />
            </div>
          )}
          {hoveredMenu === '/accessories' && (
            <div className="pointer-events-auto">
              <AccessoriesSubmenu />
            </div>
          )}
          {hoveredMenu === '/pre-owned' && (
            <div className="pointer-events-auto">
              <RefurbishedSubmenu />
            </div>
          )}
        </div>

      </nav>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
