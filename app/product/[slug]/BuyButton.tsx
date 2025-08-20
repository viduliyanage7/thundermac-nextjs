'use client';
import { Bag } from "@phosphor-icons/react";

export default function BuyButton({ inventory_status }: { inventory_status: number }) {
  const inStock = inventory_status > 0;

  return (
    <div className="mt-6 flex items-center gap-4">
      <button className="p-2 border border-gray-300 rounded-lg flex items-center justify-center w-[60px] h-[47px]">
        <Bag size={24} />
      </button>
      <button
        disabled={!inStock}
        className={`w-full h-[47px] rounded-lg font-medium ${inStock
            ? 'bg-[#0071E3] text-white'
            : 'bg-[#010101] text-gray-100 cursor-not-allowed opacity-80'
          }`}
      >
        {inStock ? 'Buy' : 'Out of Stock'}
      </button>

    </div>
  );
}
