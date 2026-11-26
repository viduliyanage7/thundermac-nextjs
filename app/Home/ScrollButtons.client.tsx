'use client';

import { useEffect, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

export default function ScrollButtons({
  targetId,
  step = 310,
  className = '',
}: {
  targetId: string;     // id of the scrollable div
  step?: number;        // how many px to scroll per click
  className?: string;   // optional wrapper classes
}) {
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  useEffect(() => {
    const el = document.getElementById(targetId) as HTMLDivElement | null;
    if (!el) return;

    const update = () => {
      setCanLeft(el.scrollLeft > 0);
      setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth);
    };

    update();
    el.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [targetId]);

  const scroll = (dir: 'left' | 'right') => {
    const el = document.getElementById(targetId) as HTMLDivElement | null;
    if (!el) return;
    el.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
  };

  if (!canLeft && !canRight) return null;

  return (
    <div className={`flex gap-2 ${className}`}>
      <button
        onClick={() => scroll('left')}
        disabled={!canLeft}
        className={`rounded-full p-2 shadow ${canLeft ? 'bg-white' : 'bg-gray-200 cursor-not-allowed'}`}
        aria-label="Scroll left"
      >
        <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
      </button>
      <button
        onClick={() => scroll('right')}
        disabled={!canRight}
        className={`rounded-full p-2 shadow ${canRight ? 'bg-white' : 'bg-gray-200 cursor-not-allowed'}`}
        aria-label="Scroll right"
      >
        <ChevronRightIcon className="w-6 h-6 text-gray-700" />
      </button>
    </div>
  );
}
