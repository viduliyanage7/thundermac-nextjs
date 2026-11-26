'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { XMarkIcon } from '@heroicons/react/24/outline';

type SearchOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);


  const handleSearch = () => {
    if (!query.trim()) return;
    // use ?q= instead of a path segment
    router.push(`/search-result?q=${encodeURIComponent(query.trim())}`);
    onClose();
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 bg-white/60 backdrop-blur-md text-black transition-opacity duration-300 ease-in-out ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
    >
      <div className="absolute top-4 right-4">
        <button onClick={onClose} aria-label="Close Search">
          <XMarkIcon className="h-6 w-6 text-black" />
        </button>
      </div>

      <div className="flex flex-col items-center justify-start pt-24 text-center px-4">

        <input
          type="text"
          placeholder="Search thundermac.com"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyPress}
          className="w-full max-w-xl text-2xl font-medium border-b border-gray-400 py-2 px-4 focus:outline-none focus:border-black bg-transparent text-center placeholder:text-center"
        />

        <button
          onClick={handleSearch}
          className="mt-4 px-6 py-2 bg-black text-white rounded-md"
        >
          Search
        </button>
      </div>
    </div>
  );
}
