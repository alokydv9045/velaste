export const dynamic = 'force-dynamic';
import { MetadataRoute } from 'next';
import ProductModel from '@/lib/models/ProductModel';
import dbConnect from '@/lib/dbConnect';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  await dbConnect();

  // Fetch all product slugs for dynamic routes
  const products = await ProductModel.find({}, 'slug updatedAt').lean();

  const productRoutes = products.map((product: any) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: product.updatedAt ? new Date(product.updatedAt) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const routes = [
    {
      path: '',
      changeFreq: 'daily' as const,
      priority: 1,
    },
    {
      path: '/search',
      changeFreq: 'weekly' as const,
      priority: 0.8,
    },
    {
      path: '/cart',
      changeFreq: 'weekly' as const,
      priority: 0.8,
    },
    {
      path: '/signin',
      changeFreq: 'weekly' as const,
      priority: 0.5,
    },
    {
      path: '/register',
      changeFreq: 'weekly' as const,
      priority: 0.5,
    },
    {
      path: '/shipping',
      changeFreq: 'monthly' as const,
      priority: 0.6,
    },
    {
      path: '/payment',
      changeFreq: 'monthly' as const,
      priority: 0.6,
    },
    {
      path: '/place-order',
      changeFreq: 'weekly' as const,
      priority: 0.7,
    },
    {
      path: '/order-history',
      changeFreq: 'weekly' as const,
      priority: 0.7,
    },
    {
      path: '/profile',
      changeFreq: 'weekly' as const,
      priority: 0.6,
    },
    {
      path: '/help',
      changeFreq: 'monthly' as const,
      priority: 0.5,
    },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFreq,
    priority: route.priority,
  }));

  return [...routes, ...productRoutes];
}
