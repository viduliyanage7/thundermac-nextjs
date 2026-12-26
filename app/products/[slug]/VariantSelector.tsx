'use client';

import { useCallback, useEffect, useState } from 'react';
import { Bag, WhatsappLogoIcon } from '@phosphor-icons/react';
import { useRouter } from "next/navigation";
import { pickDefault, type DefaultSelection } from '@/lib/default-variant';

type VariantItem = {
    name: string;
    color: string | null;
    image: string | null;
};

type VariantGroup = {
    attribute_name: string;
    variants: string; // e.g. "Black:#000000:black.jpg,White:#FFFFFF:white.jpg"
};

type Props = {
    variantGroups: VariantGroup[];
    price: number | null;
    id: number;
    setMainImage: (image: string) => void;
    setImages: (mainImage: string, subImages: string) => void;
    inventory: number;
    pre_order: boolean;
    productName: string;
    selection?: DefaultSelection;
};

export default function VariantSelector({ variantGroups, price: initialPrice, id, setImages, pre_order, inventory, productName, selection }: Props) {
    const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: string }>({});
    const [price, setPrice] = useState<number | null>(initialPrice);
    // const [variantPrices, setVariantPrices] = useState<{ [key: string]: number }>({});
    const [selectedVariantsString, setSelectedVariantsString] = useState("");
    const [loading, setLoading] = useState(false);
    const inStock = inventory > 0;
    const btText = pre_order ? 'Pre Order' : 'Buy';
    const router = useRouter();
    useEffect(() => {
        const str = Object.entries(selectedVariants)
            .map(([attribute, variantName]) => `${attribute}: ${variantName}`)
            .join(" - ");
        setSelectedVariantsString(str);
    }, [selectedVariants]);
    const handleGetImagesForColour = useCallback(async (selectedColor: string) => {
        try {
            const res = await fetch('/api/get-image', {
                method: 'POST',
                body: JSON.stringify({
                    productId: id,
                    selectedColor,
                }),
                headers: { 'Content-Type': 'application/json' },
            });

            const data = await res.json();
            setImages(data.mainImage, data.sub_images);
        } catch (error) {
            console.error('Error fetching variant images:', error);
        }
    }, [id, setImages]);

    const handleVariantSelect = (attribute: string, variantName: string) => {
        setSelectedVariants((prev) => ({
            ...prev,
            [attribute]: variantName,
        }));

        const group = variantGroups.find(g => g.attribute_name === attribute);
        if (group?.variants.includes('#')) {
            handleGetImagesForColour(variantName);
        }
    };

    // Initial selection
    useEffect(() => {
        const initialSelection: { [key: string]: string } = {};
        let initialColor: string | null = null;

        variantGroups.forEach(group => {
            const variantStrings = group.variants?.split(',') ?? [];
            const defaultName = group.variants?.includes('#')
                ? undefined
                : pickDefault(variantStrings.map(item => item.split(':')[0]), selection);
            const firstVariantString =
                variantStrings.find(item => item.split(':')[0] === defaultName) ?? variantStrings[0];
            if (firstVariantString) {
                const [name] = firstVariantString.split(':');
                initialSelection[group.attribute_name] = name;

                if (firstVariantString.includes('#')) {
                    initialColor = name;
                }
            }
        });

        setSelectedVariants(initialSelection);

        if (initialColor) {
            handleGetImagesForColour(initialColor);
        }
    }, [variantGroups, selection, handleGetImagesForColour]);

    const priceVariants = variantGroups
        .filter(group => !group.variants.includes('#'))
        .map(group => selectedVariants[group.attribute_name]);
    const priceRequestBody = priceVariants.length > 0 && priceVariants.every(Boolean)
        ? JSON.stringify({ productId: id, selectedVariants: priceVariants })
        : null;

    useEffect(() => {
        if (!priceRequestBody) return;

        const controller = new AbortController();
        fetch('/api/variant-price', {
            method: 'POST',
            body: priceRequestBody,
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
        })
            .then((res) => res.json())
            .then((data) => {
                if (!controller.signal.aborted && data?.regular_price) {
                    setPrice(Number(data.regular_price));
                }
            })
            .catch((error) => {
                if (!controller.signal.aborted) {
                    console.error('Error fetching variant price:', error);
                }
            });

        return () => controller.abort();
    }, [priceRequestBody]);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);

        const formData = new FormData(event.currentTarget);
        const name = formData.get("name");
        const phone = formData.get("phone");
        const email = formData.get("email");

        // Format and open WhatsApp message
        const formattedVariants = variantGroups
            .filter(group => selectedVariants[group.attribute_name])
            .map((group) => {
                const variantItems = group.variants?.split(',').map((item) => {
                    const [name, color, image] = item.split(':');
                    return { name, color: color || null };
                }) ?? [];
                
                const isColorGroup = variantItems.some((variant) => variant.color);
                const attrName = isColorGroup ? 'Color' : group.attribute_name;
                
                return `${attrName}: ${selectedVariants[group.attribute_name]}`;
            })
            .join('\n');

        const message = `Hello, I am interested in pre-ordering the ${productName}.
            \n\nName: ${name}
            Phone: ${phone}
            Email: ${email}
            \nProduct ID: ${id}
            Product: ${productName}
            ${formattedVariants}
        `;
        const whatsappUrl = `https://wa.me/94778167474?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');

        const res = await fetch("/api/checkout", {
            method: "POST",
            body: JSON.stringify({
                name: name,
                phone: phone,
                email: email,
                productId: id,
                variants: selectedVariantsString,
            }),
            headers: { "Content-Type": "application/json" },
        });



        setLoading(false);

        if (res.ok) {
            router.push(`/`);
        } else {
            console.log(res)
            alert("Something went wrong.");
        }
    }
const fmt = (n: number) => `Rs ${Number(n).toLocaleString('en-US')}`;
    return (
        <>
            {/* <p className="text-xl font-semibold text-[#0071E3] mb-4 tracking-wider">
                {price !== null
                    ? `Rs ${Number(price).toLocaleString('en-US')}.00`
                    : 'Select a variant to see price'}
            </p> */}
            {pre_order == false && (
                <div className="mt-4 mb-6">
                    {price !== null && price > 0 ? (
                        <>
                            <p className="text-[13px] font-medium text-[#0071E3]">Cash price</p>
                            <p className="mt-1 text-[28px] lg:text-[34px] font-semibold leading-tight tracking-[-0.02em] text-[#1D1D1F] tabular-nums">
                                {fmt(Number(price))}
                            </p>
                            <p className="mt-1 text-[15px] text-[#86868B] tabular-nums">
                                <span className="line-through decoration-[#86868B]/60">{fmt(Math.round((price * 1.03) / 1000) * 1000)}</span>
                                <span className="ml-2 text-[#1D1D1F]">Save {fmt(Math.round((price * 1.03) / 1000) * 1000 - Number(price))}</span>
                            </p>
                        </>
                    ) : (
                        <>
                            <p className="text-[13px] font-medium text-[#86868B]">Cash price</p>
                            <p className="mt-1 text-[20px] font-medium text-[#86868B]">
                                {price === null ? 'Select a variant to see price' : 'Contact us for price'}
                            </p>
                        </>
                    )}
                </div>
            )}

            {pre_order == true && (
                <p className="mt-4 mb-6 text-[20px] font-medium text-[#1D1D1F]">Contact us for price</p>
            )}

            <hr className="text-[#d6d6d6]" />

            {variantGroups.length > 0 &&
                variantGroups.some(group => group.variants?.trim()) &&
                variantGroups.map((group) => {
                    const variantItems: VariantItem[] =
                        group.variants?.split(',').map((item) => {
                            const [name, color, image] = item.split(':');
                            return {
                                name,
                                color: color || null,
                                image: image || null,
                            };
                        }) ?? [];

                    const selected = selectedVariants[group.attribute_name];
                    const isColorGroup = variantItems.some((variant) => variant.color);

                    return (
                        <div key={group.attribute_name} className="mt-6">
                            <p className="mb-3 text-[13px] font-medium text-[#86868B]">
                                {isColorGroup ? 'Colour' : group.attribute_name}
                            </p>

                            <div className={isColorGroup ? 'flex flex-wrap items-start gap-4' : 'grid gap-2.5'}>
                                {variantItems.map((variant) => {
                                    const isSelected = selected === variant.name;

                                    return (
                                        <div
                                            key={variant.name}
                                            role="button"
                                            tabIndex={0}
                                            className="cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
                                            onClick={() => handleVariantSelect(group.attribute_name, variant.name)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    handleVariantSelect(group.attribute_name, variant.name);
                                                }
                                            }}
                                        >
                                            {variant.color ? (
                                                <div className="flex flex-col items-center gap-1.5">
                                                    <span className={`grid h-10 w-10 place-items-center rounded-full transition-shadow duration-200 ${isSelected ? 'ring-[1.5px] ring-[#1D1D1F]' : ''}`}>
                                                        <span
                                                            className="h-8 w-8 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12),inset_0_-3px_6px_rgba(0,0,0,0.12)]"
                                                            style={{ backgroundColor: variant.color || '#ccc' }}
                                                        />
                                                    </span>
                                                    <span className={`text-[12px] ${isSelected ? 'text-[#1D1D1F] font-medium' : 'text-[#86868B]'}`}>
                                                        {variant.name}
                                                    </span>
                                                </div>
                                            ) : (
                                                <div
                                                    className={`w-full rounded-2xl px-4 py-3.5 transition-colors duration-200 ${isSelected
                                                        ? 'bg-[#1D1D1F] text-white'
                                                        : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]'
                                                        }`}
                                                >
                                                    <span className="text-[14px] font-medium tracking-tight flex items-center">
                                                        {variant.name}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            {pre_order == true && (
                <div className='w-full mt-7'>
                    <form onSubmit={handleSubmit} className="flex flex-col ">
                        <p className="mb-5 font-medium text-[#6E6E73]">Name</p>
                        <input
                            name="name"
                            className="border-[#e5e7eb] border-1 p-2 rounded-lg w-full h-[50px] mb-5"
                            type="text"
                            placeholder="Enter your name"
                            required
                        />
                        <p className="mb-5 font-medium text-[#6E6E73]">Phone Number</p>
                        <input
                            name="phone"
                            className="border-[#e5e7eb] border-1 p-2 rounded-lg mb-5 w-full h-[50px]"
                            type="text"
                            placeholder="Enter your phone number"
                            required
                        />
                        <p className="mb-5 font-medium text-[#6E6E73]">Email</p>
                        <input
                            name="email"
                            className="border-[#e5e7eb] border-1 p-2 rounded-lg w-full h-[50px]"
                            type="email"
                            placeholder="Enter your email"
                            required
                        />
                        <hr className="text-[#d6d6d6] mt-10" />
                        <div className="mt-12 flex items-center gap-4">
                            <button disabled={true} className="p-2 border border-gray-300 rounded-lg flex items-center justify-center w-[60px] h-[47px]">
                                <Bag size={24} />
                            </button>
                            <button
                                type="submit"
                                disabled={!inStock}
                                className={`cursor-pointer w-full h-[47px] rounded-lg font-medium flex items-center justify-center gap-2 ${inStock
                                    ? 'bg-green-500 text-white'
                                    : 'bg-[#010101] text-gray-100 cursor-not-allowed opacity-80'
                                    }`}
                            >
                                <WhatsappLogoIcon size={22} />
                                {loading ? "Openning Whatsapp..." : "Order Via Whatsapp"}
                            </button>

                        </div>
                    </form>
                </div>
            )}
            {pre_order == false && (
                <div>
                    <hr className="text-[#d6d6d6] mt-10" />
                    <div className="mt-12 flex items-center gap-4">
                        <button disabled={true} className="p-2 border border-gray-300 rounded-lg flex items-center justify-center w-[60px] h-[47px]">
                            <Bag size={24} />
                        </button>
                        <button
                            disabled={!inStock}
                            className={`cursor-pointer w-full h-[47px] rounded-lg font-medium ${inStock
                                ? 'bg-[#0071E3] text-white'
                                : 'bg-[#010101] text-gray-100 cursor-not-allowed opacity-80'
                                }`}
                        >
                            {inStock ? btText : 'Out of Stock'}
                        </button>

                    </div>
                </div>
            )}
        </>
    );
}
