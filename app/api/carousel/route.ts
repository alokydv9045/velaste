import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import BannerModel from '@/lib/models/BannerModel';

// Ensure this handler runs on the Node.js runtime (not Edge)
export const runtime = 'nodejs';
// Banners can change frequently; avoid caching at the route level
export const dynamic = 'force-dynamic';

export const GET = async () => {
  try {
    await dbConnect();
    // Only return active banners, sorted by order and creation date
    const banners = await BannerModel.find({ isActive: true }).sort({ order: 1, createdAt: -1 });
    // Map to carousel item shape
    const items = banners.map((banner) => ({
      key: banner._id.toString(),
      href: banner.link || '/',
      src: banner.image,
      alt: banner.title || 'Banner',
    }));
    if (process.env.NODE_ENV !== 'production') {
      console.log('[API /api/carousel] Returning banners:', items);
    }
    return NextResponse.json(items, { status: 200 });
  } catch (err: any) {
    console.error('[API /api/carousel] Error:', err?.message || err);
    return NextResponse.json(
      { message: 'Failed to load banners' },
      { status: 500 },
    );
  }
};
