import { AlignJustify } from 'lucide-react';
import Link from 'next/link';

import Menu from './Menu';
import { SearchBox } from './SearchBox';

import { brandName } from '@/lib/brand';

const Header = () => {
  return (
    <header className="bg-base-300 dark:bg-slate-100 dark:text-gray-900">
      <nav aria-label="Main navigation" className="w-full">
        <div className='w-full grid grid-cols-12 items-center gap-2 min-h-[4.25rem] px-2 sm:px-3 lg:px-4'>
          {/* Left: Drawer + Logo */}
          <div className='col-span-5 sm:col-span-3 lg:col-span-2 flex items-center min-w-0'>
            <label htmlFor='my-drawer' className='btn btn-square btn-ghost dark:bg-slate-200 dark:text-gray-900 shrink-0' aria-label='Open menu'>
              <AlignJustify />
            </label>
            <Link
              href='/'
              className='ml-2 text-base font-semibold tracking-tight sm:ml-3 sm:text-lg dark:text-gray-900 truncate'
            >
              {brandName}
            </Link>
          </div>
          {/* Center: Search (desktop) */}
          <div className='hidden md:flex col-span-6 lg:col-span-8 justify-center'>
            <div className='w-full max-w-xl'>
              <SearchBox />
            </div>
          </div>
          {/* Right: Menu items (without internal search) */}
          <div className='col-span-7 sm:col-span-9 lg:col-span-2 flex items-center justify-end gap-2 sm:gap-3'>
            <Menu showSearch={false} />
          </div>
        </div>
        {/* Mobile search below nav (still centered within padding) */}
        <div className='block bg-base-300 dark:bg-slate-100 dark:text-gray-900 md:hidden px-2 sm:px-3 pb-3'>
          <div className='max-w-full'>
            <SearchBox />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
