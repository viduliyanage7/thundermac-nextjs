'use client';

import { useState, useEffect, useRef } from 'react';
import ProductCard from '../productCard';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

type DataRow = {
    id: number;
    name: string;
    price: number | null;
    main_image: string;
    colours: string | null;
    color_images: string | null;
    storage_variants: string | null;
    Memory_variants: string | null;
};

export default function ProductNavigator({ products, category }: { products: DataRow[], category: string }) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [sidePadding, setSidePadding] = useState('1.25rem');
    const [rightPadding, setRightPadding] = useState('1.25rem');
    const [cardWidth, setCardWidth] = useState('300px');
    // compute padding based on viewport width
    useEffect(() => {
        const update = () => {
            const w = window.innerWidth;
            if (w < 640) {
                setSidePadding('1.55rem');
                setRightPadding('1.25rem');
            }
            else if (w < 2000) {
                setSidePadding('5%');
                setRightPadding('5%'); 
            }
            else {
                setSidePadding('12.5%');
                setRightPadding('13.5%');
            }
        };
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, []);

    useEffect(() => {
        const updateCardWidth = () => {
            const w = window.innerWidth;
            if (w < 640) setCardWidth('250px'); // mobile
            else if (w < 1024) setCardWidth('280px'); // tablet
            else if (w < 2000) setCardWidth('310px'); // normal desktop
            else setCardWidth('400px'); // ultra-wide
        };
        updateCardWidth();
        window.addEventListener('resize', updateCardWidth);
        return () => window.removeEventListener('resize', updateCardWidth);
    }, []);
    const [canLeft, setCanLeft] = useState(false);
    const [canRight, setCanRight] = useState(false);
    const updateButtons = () => {
        const c = scrollRef.current;
        if (!c) return;
        setCanLeft(c.scrollLeft > 0);
        setCanRight(c.scrollLeft + c.clientWidth < c.scrollWidth);
    };
    useEffect(() => {
        const c = scrollRef.current;
        if (!c) return;
        c.scrollLeft = 0;
        updateButtons();
        c.addEventListener('scroll', updateButtons);
        window.addEventListener('resize', updateButtons);
        return () => {
            c.removeEventListener('scroll', updateButtons);
            window.removeEventListener('resize', updateButtons);
        };
    }, []);

    const scroll = (dir: 'left' | 'right') => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollBy({ left: dir === 'left' ? -310 : 310, behavior: 'smooth' });
    };

    return (
        <div className="pt-10 relative">
            <div className="p-6 md:p-0 max-w-[2000px] mx-auto pl-6 pr-6 md:pl-20 md:pr-20 mb-4 flex justify-between items-center">
                <p className="text-[40px] font-bold">{category}</p>
                {(canLeft || canRight) && (
                    <div className="flex gap-2">
                        <button onClick={() => scroll('left')} disabled={!canLeft}
                            className={`rounded-full p-2 shadow ${canLeft ? 'bg-white' : 'bg-gray-200 cursor-not-allowed'}`}
                            aria-label="Scroll left"
                        >
                            <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
                        </button>
                        <button onClick={() => scroll('right')} disabled={!canRight}
                            className={`rounded-full p-2 shadow ${canRight ? 'bg-white' : 'bg-gray-200 cursor-not-allowed'}`}
                            aria-label="Scroll right"
                        >
                            <ChevronRightIcon className="w-6 h-6 text-gray-700" />
                        </button>
                    </div>
                )}
            </div>
            <div className="md:p-0 max-w-[8000px] mx-auto h-[1200px]">
                <div ref={scrollRef} className="overflow-x-auto scrollbar-hide">
                    {/* only these classes + dynamic padding */}
                    <div
                        className="flex space-x-4 snap-x snap-mandatory"
                        style={{ paddingLeft: sidePadding }}
                    >
                        {products.map(p => (
                            <div
                                key={p.id}
                                className="mb-3 h-full snap-start flex-shrink-0 bg-white rounded-3xl shadow-md flex flex-col justify-between"
                                style={{ width: cardWidth }}
                            >
                                <ProductCard product={p} />
                            </div>

                        ))}
                        <div className="flex-shrink-0" style={{ width: rightPadding }} />
                    </div>
                </div>
            </div>
        </div>
    );
}
