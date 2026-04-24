// Centralized brand helper for UI & server usage
// Uses NEXT_PUBLIC_* so it works on client and server in Next.js

export const brandName = process.env.NEXT_PUBLIC_BRAND_NAME || 'VELASTÉ';
export const brandTagline = process.env.NEXT_PUBLIC_BRAND_TAGLINE || 'The Art Of Timeless Elegance';
export const shopAddress = process.env.NEXT_PUBLIC_SHOP_ADDRESS || 'Near Pal Petrol pump, Bisalpur, Pilibhit 262201';

export const brandSlug = brandName.toLowerCase().replace(/[^a-z0-9]+/gi, '').trim();
export const brandEmail = `hello@${brandSlug || 'brand'}.com`;

export const storeName = process.env.STORE_NAME || `${brandName} Store`;
