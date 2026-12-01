'use client';

import { useState } from 'react';

type Props = {
  productId: number;
  name: string;
  price: number;
};

export default function AddToCartButton({ productId, name, price }: Props) {
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      // Replace with your cart logic
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      cart.push({ productId, name, price, quantity: 1 });
      localStorage.setItem('cart', JSON.stringify(cart));
      alert(`${name} added to cart`);
    } catch (err) {
      console.error('Add to cart failed', err);
    } finally {
      setAdding(false);
    }
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={adding}
      className="mt-2 bg-[#0071E3] text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700 transition"
    >
      {adding ? 'Adding...' : 'Add to Cart'}
    </button>
  );
}
