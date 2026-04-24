'use client';

import { useState } from 'react';
import AddToCart from './AddToCart';
import BuyNowButton from './BuyNowButton';
import SizeChart from './SizeChart';
import DeliveryEstimate from './DeliveryEstimate';
import { Product } from '@/lib/models/ProductModel';
import { convertDocToObj } from '@/lib/utils';

export default function ProductActions({ product }: { product: Product }) {
    // Component to handle local size selection state
    const [selectedSize, setSelectedSize] = useState<string>('');

    const productObj = convertDocToObj(product);
    const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : ['S', 'M', 'L', 'XL'];

    return (
        <div className="space-y-8">
            {/* Sizing Section */}
            <div className="space-y-4">
                <SizeChart category={product.category} sizeChart={product.sizeChart} />
                <div className="flex flex-wrap gap-2">
                    {sizes.map((s: string) => (
                        <button
                            key={s}
                            onClick={() => setSelectedSize(s)}
                            className={`btn btn-sm min-w-[3.5rem] transition-all duration-200 ${selectedSize === s
                                ? 'btn-primary shadow-lg shadow-primary/20 scale-105'
                                : 'btn-outline border-base-300 hover:border-primary'
                                }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* Action Area */}
            <div className="space-y-4 bg-base-200/30 p-6 rounded-2xl border border-base-300 backdrop-blur-sm">
                <div className="flex flex-col gap-3">
                    {product.countInStock > 0 ? (
                        <>
                            <div className="flex gap-3">
                                <div className="flex-1">
                                    <AddToCart
                                        item={{
                                            ...productObj,
                                            qty: 0,
                                            color: '',
                                            size: selectedSize,
                                        }}
                                        selectedSize={selectedSize}
                                    />
                                </div>
                            </div>
                            <BuyNowButton
                                item={{
                                    ...productObj,
                                    qty: 1,
                                    color: '',
                                    size: selectedSize,
                                }}
                                selectedSize={selectedSize}
                            />
                        </>
                    ) : (
                        <button className="btn btn-error btn-block cursor-not-allowed opacity-50">Out of Stock</button>
                    )}
                </div>
                <DeliveryEstimate />
            </div>
        </div>
    );
}
