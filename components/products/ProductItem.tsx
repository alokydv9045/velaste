import Image from 'next/image';
import Link from 'next/link';

import { Product } from '@/lib/models/ProductModel';
import { formatPrice } from '@/lib/utils';

import { Rating } from './Rating';

const ProductItem = ({ product }: { product: Product }) => {
  return (
    <div className='card mb-4 bg-base-300'>
      <figure className='img-hover-zoom'>
        <Link
          href={`/product/${product.slug}`}
          className='relative aspect-square h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-base-300'
        >
          <Image
            src={/^(\/|https?:)/.test(product.image) ? product.image : '/images/banner/banner0.jpg'}
            alt={product.name}
            width={350}
            height={350}
            className='h-full w-full object-cover transition-transform duration-500 ease-out'
          />
        </Link>
      </figure>
      <div className='card-body'>
        <Link href={`/product/${product.slug}`}>
          <h3 className='card-title line-clamp-1 font-normal'>
            {product.name}
          </h3>
        </Link>
        <Rating value={product.rating} caption={`(${product.name})`} isCard />
        <p className='line-clamp-1'>{product.brand}</p>
        <div className='card-actions flex items-center justify-between'>
          <span className='text-2xl'>{formatPrice(product.price)}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
