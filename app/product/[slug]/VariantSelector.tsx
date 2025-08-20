'use client';

import { useCallback, useEffect, useState } from 'react';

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
};

export default function VariantSelector({ variantGroups, price: initialPrice, id, setImages }: Props) {
    const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: string }>({});
    const [price, setPrice] = useState<number | null>(initialPrice);
    // const [variantPrices, setVariantPrices] = useState<{ [key: string]: number }>({});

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
            const firstVariantString = group.variants?.split(',')[0];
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
    }, [variantGroups, handleGetImagesForColour]);

    // Fetch updated price when selection changes
    useEffect(() => {
        const nonColorAttributes = variantGroups
            .filter(group => !group.variants.includes('#'))
            .map(group => group.attribute_name);

        const selectedVariantValues = nonColorAttributes
            .map(attr => selectedVariants[attr])
            .filter(Boolean);

        if (selectedVariantValues.length !== nonColorAttributes.length) return;

        fetch('/api/variant-price', {
            method: 'POST',
            body: JSON.stringify({
                productId: id,
                selectedVariants: selectedVariantValues,
            }),
            headers: { 'Content-Type': 'application/json' },
        })
            .then((res) => res.json())
            .then((data) => {
                if (data?.regular_price) {
                    setPrice(Number(data.regular_price));
                }
            })
            .catch((error) => {
                console.error('Error fetching variant price:', error);
            });
    }, [
        ...variantGroups
            .filter(group => !group.variants.includes('#'))
            .map(group => selectedVariants[group.attribute_name] || ''),
        id,
    ]);

    // ✅ Fetch all variant prices once
    // useEffect(() => {
    //     async function fetchAllVariantPrices() {
    //         try {
    //             const res = await fetch('/api/variant-prices', {
    //                 method: 'POST',
    //                 body: JSON.stringify({ productId: id }),
    //                 headers: { 'Content-Type': 'application/json' },
    //             });
    //             const data = await res.json();
    //             if (data && typeof data === 'object') {
    //                 setVariantPrices(data);
    //             }
    //         } catch (error) {
    //             console.error('Error fetching all variant prices:', error);
    //         }
    //     }
    //     fetchAllVariantPrices();
    // }, [id]);

    return (
        <>
            {/* <p className="text-xl font-semibold text-[#0071E3] mb-4 tracking-wider">
                {price !== null
                    ? `Rs ${Number(price).toLocaleString('en-US')}.00`
                    : 'Select a variant to see price'}
            </p> */}
            <div className='flex flex-col pl-3 mt-4 font-semi-bold text-[#6E6E73] leading-[15px] mb-4'>
                <p className='text-[15px] '>Original Price </p>
                <p className="mt-2 text-[16px] lg:text-[22px] line-through decoration-[#8F0000]">
                    {price !== null
                        ? `Rs ${(Number(price) * 1.03).toLocaleString('en-US')}.00`
                        : 'Select a variant to see price'}
                </p>

            </div>
            <div className='flex flex-col bg-[#EAF5FF] p-2 pl-3 text-[#0071E3] font-bold rounded-lg mb-4'>
                <p className='text-[15px] '>Special Cash Offer</p>
                <p className=" text-[16px] lg:text-[22px]">
                    {price !== null
                        ? `Rs ${Number(price).toLocaleString('en-US')}.00`
                        : 'Select a variant to see price'}
                </p>
            </div>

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
                            <p className="mb-5 font-medium text-[#6E6E73]">
                                {isColorGroup ? 'Colour' : group.attribute_name}
                            </p>

                            <div className={isColorGroup ? 'flex flex-wrap items-center gap-4' : 'grid gap-4'}>
                                {variantItems.map((variant) => {
                                    const isSelected = selected === variant.name;

                                    return (
                                        <div
                                            key={variant.name}
                                            role="button"
                                            tabIndex={0}
                                            className="cursor-pointer"
                                            onClick={() => handleVariantSelect(group.attribute_name, variant.name)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    handleVariantSelect(group.attribute_name, variant.name);
                                                }
                                            }}
                                        >
                                            {variant.color ? (
                                                <div className="flex flex-col items-center gap-1">
                                                    <div className={`rounded-full ${isSelected ? 'ring-2 ring-[#0071E3] p-0.5' : ''}`}>
                                                        <div
                                                            className={`w-8 h-8 rounded-full ${isSelected ? 'bg-white p-0.5' : 'border border-gray-300'}`}
                                                        >
                                                            <div
                                                                className="w-full h-full rounded-full"
                                                                style={{ backgroundColor: variant.color || '#ccc' }}
                                                            />
                                                        </div>
                                                    </div>
                                                    <span className="text-sm text-black mt-2 flex items-center">
                                                        {variant.name}
                                                    </span>
                                                </div>
                                            ) : (
                                                <div
                                                    className={`w-full rounded-lg p-3 ${isSelected
                                                        ? 'border border-[#0071E3]'
                                                        : 'border border-gray-300'
                                                        }`}
                                                >
                                                    <span className={`text-sm ${isSelected ? 'text-[#0071E3]' : 'text-[#6E6E73]'} flex items-center`}>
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
        </>
    );
}
