'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '../productCard';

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

export default function SearchResult() {
  const searchParams = useSearchParams();

  const initialName = searchParams.get('name') || '';
  const [name, setName] = useState(initialName);
  const [products, setProducts] = useState<DataRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?name=${encodeURIComponent(name)}`);
        const data = await res.json();

        if (!res.ok) {
          setProducts([]);
        } else {
          setProducts(data);
        }
      } catch (error) {
        console.error('Error fetching search results:', error);
      } finally {
        setLoading(false);
      }
    };

    if (name) fetchProducts();
    else {
      setProducts([]);
      setLoading(false);
    }
  }, [name]);

  const handleClear = () => {
    setName('');
  };

  return (
    <div className="p-6 pl-4 pr-4 md:pl-20 md:pr-20 pt-10">
      <h1 className="text-3xl font-semibold mb-4">Search Results</h1>
      <div className="relative w-full max-w-xl mb-6">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Search products..."
          className="w-full text-2xl font-medium border-b border-gray-400 py-2 px-4 pr-10 bg-transparent text-left"
        />
        {name && (
          <button
            onClick={handleClear}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-black"
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
