'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import useCartService from '@/lib/hooks/useCartStore';
import { OrderItem } from '@/lib/models/OrderModel';
import toast from 'react-hot-toast';

const AddToCart = ({ item, selectedSize }: { item: OrderItem; selectedSize?: string }) => {
  const { items, increase, decrease } = useCartService();
  const [existItem, setExistItem] = useState<OrderItem | undefined>();

  useEffect(() => {
    // Find item matching both slug and size for accurate cart state
    setExistItem(items.find((x) => x.slug === item.slug && x.size === (selectedSize || item.size)));
  }, [item.slug, item.size, selectedSize, items]);

  const addToCartHandler = () => {
    if ((item as any).sizes?.length > 0 && !selectedSize) {
      toast.error('Please select a size first');
      return;
    }
    increase({ ...item, size: selectedSize || item.size });
    toast.success('Added to cart');
  };

  return existItem ? (
    <div className="flex items-center gap-4 bg-base-200 p-1 rounded-xl border border-base-300">
      <button
        className='btn btn-ghost btn-sm hover:bg-base-300'
        type='button'
        onClick={() => decrease(existItem)}
      >
        -
      </button>
      <span className='font-bold min-w-[1.5rem] text-center'>{existItem.qty}</span>
      <button
        className='btn btn-ghost btn-sm hover:bg-base-300'
        type='button'
        onClick={() => increase(existItem)}
      >
        +
      </button>
    </div>
  ) : (
    <button
      className='btn btn-primary w-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transform transition-all active:scale-95 duration-200'
      type='button'
      onClick={addToCartHandler}
    >
      Add to cart
    </button>
  );
};

export default AddToCart;
