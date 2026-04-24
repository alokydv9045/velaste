'use client';

import { useRouter } from 'next/navigation';
import useCartService from '@/lib/hooks/useCartStore';
import { OrderItem } from '@/lib/models/OrderModel';
import toast from 'react-hot-toast';

export default function BuyNowButton({ item, selectedSize }: { item: OrderItem; selectedSize?: string }) {
    const router = useRouter();
    const { increase, clear } = useCartService();

    const handleBuyNow = () => {
        if ((item as any).sizes?.length > 0 && !selectedSize) {
            toast.error('Please select a size first');
            return;
        }
        try {
            // Clear cart first for a clean "Direct Buy" experience
            clear();
            // Add the single item
            increase({ ...item, size: selectedSize || item.size });
            // Immediate redirect to shipping/checkout
            toast.success('Proceeding to checkout...');
            router.push('/shipping');
        } catch (err) {
            toast.error('Failed to initiate direct buy');
        }
    };

    return (
        <button
            className="btn btn-primary btn-outline w-full transform transition-all active:scale-95 duration-200 border-2 font-bold shadow-lg shadow-primary/10 hover:shadow-primary/25"
            onClick={handleBuyNow}
        >
            Buy Now
        </button>
    );
}
