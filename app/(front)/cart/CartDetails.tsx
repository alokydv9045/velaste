'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';

import useCartService from '@/lib/hooks/useCartStore';
import { formatPrice } from '@/lib/utils';

const CartDetails = () => {
  const { items, itemsPrice, decrease, increase } = useCartService();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    setMounted(true);
  }, [items, itemsPrice, decrease, increase]);

  const handleCheckout = () => {
    if (process.env.NODE_ENV === 'development') {
      console.log('[CartDetails] Checkout clicked, session status:', status);
      console.log('[CartDetails] Session data:', session);
    }
    
    if (status === 'unauthenticated') {
      if (process.env.NODE_ENV === 'development') {
        console.log('[CartDetails] User not authenticated, redirecting to signin');
      }
      toast.error('Please sign in to proceed to checkout');
      router.push('/signin?callbackUrl=/shipping');
      return;
    }
    
    if (status === 'loading') {
      if (process.env.NODE_ENV === 'development') {
        console.log('[CartDetails] Session still loading');
      }
      toast.error('Please wait while we verify your session');
      return;
    }
    
    if (process.env.NODE_ENV === 'development') {
      console.log('[CartDetails] User authenticated, proceeding to shipping');
    }
    // If authenticated, proceed to shipping
    router.push('/shipping');
  };

  if (!mounted) return <>Loading...</>;

  return (
    <div>
      <h1 className='py-4 text-2xl'>Shopping Cart</h1>
      {items.length === 0 ? (
        <div>
          <p className='mb-2'>Cart is empty :(</p>
          <Link href='/' className='btn'>
            Go shopping
          </Link>
        </div>
      ) : (
        <div className='grid md:grid-cols-4 md:gap-5'>
          <div className='overflow-x-auto md:col-span-3'>
            <table className='table'>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Quantity</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.slug}>
                    <td className='flex items-center'>
                      <Link
                        href={`/product/${item.slug}`}
                        className='flex items-center'
                      >
                        <Image
                          src={/^(\/|https?:)/.test(item.image) ? item.image : '/images/banner/banner0.jpg'}
                          alt={item.name}
                          width={50}
                          height={50}
                        />
                      </Link>
                      <span className='px-2'>{item.name}</span>
                    </td>
                    <td>
                      <div>
                        <button
                          className='btn'
                          type='button'
                          onClick={() => decrease(item)}
                        >
                          -
                        </button>
                        <span className='px-2'>{item.qty}</span>
                        <button
                          className='btn'
                          type='button'
                          onClick={() => increase(item)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>{formatPrice(item.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className='card bg-base-300'>
            <div className='card-body'>
              <ul>
                <li className='pb-3 text-xl'>
                  Subtotal: {items.reduce((acc, item) => acc + item.qty, 0)}:
                  <br />{formatPrice(itemsPrice)}
                </li>
                <li>
                  <button
                    type='button'
                    className='btn btn-primary w-full'
                    onClick={handleCheckout}
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? 'Verifying...' : 'Proceed to Checkout'}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartDetails;
