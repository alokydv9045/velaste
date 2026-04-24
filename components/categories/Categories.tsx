import fs from 'node:fs';
import path from 'node:path';

import Image from 'next/image';
import Link from 'next/link';

import productService from '@/lib/services/productService';

import Overlay from './Overlay';

const categoriesDir = path.join(process.cwd(), 'public', 'images', 'categories');

function categoryImageSrc(name: string) {
  const base = name.replace(/\s+/g, '');
  const webp = path.join(categoriesDir, `${base}.webp`);
  const jpg = path.join(categoriesDir, `${base}.jpg`);
  if (fs.existsSync(webp)) return `/images/categories/${base}.webp`;
  if (fs.existsSync(jpg)) return `/images/categories/${base}.jpg`;
  return '/images/banner/banner0.jpg';
}

export default async function Categories() {
  const all = await productService.getCategories();
  const categories = Array.isArray(all) ? all.slice(0, 6) : [];
  return (
    <div className='grid auto-rows-[300px] grid-cols-2 gap-4 md:auto-rows-[330px] md:grid-cols-4'>
      {categories.map((cat, idx) => (
        <Link
          key={cat}
          href={`/search?category=${encodeURIComponent(cat)}`}
          className={`group relative col-span-2 overflow-hidden ${idx === 0 ? 'row-span-1 md:row-span-2' : ''}`}
        >
          <Image
            src={categoryImageSrc(cat)}
            alt={`Collection of ${cat.toLowerCase()}`}
            width={500}
            height={500}
            className='h-full w-full object-cover'
            {...(idx === 0
              ? { priority: true }
              : { loading: 'lazy' })}
          />
          <Overlay category={cat} />
        </Link>
      ))}
      {categories.length === 0 && (
        <div className='col-span-2 rounded-lg bg-base-300 p-8 text-center md:col-span-4'>
          No categories found.
        </div>
      )}
    </div>
  );
}
