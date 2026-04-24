import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToCart from '@/components/products/AddToCart';
import { Rating } from '@/components/products/Rating';
import productService from '@/lib/services/productService';
import { convertDocToObj, formatPrice } from '@/lib/utils';
import ProductGallery from '@/components/products/ProductGallery';
import ProductActions from '@/components/products/ProductActions';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export const generateMetadata = async ({ params }: { params: { slug: string } }) => {
  const product = await productService.getBySlug(params.slug);
  if (!product) return notFound();
  return { title: product.name, description: product.description };
};

const ProductPage = async ({ params }: { params: { slug: string } }) => {
  const product = await productService.getBySlug(params.slug);
  if (!product) return notFound();

  const relatedProducts = await productService.getRelatedProducts(product.category, product.slug);

  return (
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm opacity-60 mb-8">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href={`/search?category=${product.category}`} className="hover:text-primary transition-colors">{product.category}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="font-semibold text-base-content truncate">{product.name}</span>
      </nav>

      <div className='grid gap-8 lg:grid-cols-12'>
        {/* Left: Product Gallery */}
        <div className='lg:col-span-7'>
          <ProductGallery
            mainImage={product.image}
            images={product.images || []}
            name={product.name}
          />
        </div>

        {/* Right: Product Info */}
        <div className='lg:col-span-5 space-y-8'>
          <div className="space-y-4">
            <p className="text-sm font-bold tracking-widest text-primary uppercase">{product.brand}</p>
            <h1 className='text-3xl sm:text-4xl font-extrabold tracking-tight'>{product.name}</h1>
            <div className="flex items-center gap-4">
              <Rating value={product.rating} caption={`${product.numReviews} Global Reviews`} />
              <div className="badge badge-outline badge-sm">Best Seller</div>
            </div>
            <div className="text-3xl font-bold text-primary">
              {formatPrice(product.price)}
            </div>
          </div>

          <div className="divider"></div>

          <ProductActions product={product} />

          {/* Highlights */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Product Highlights</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(product.highlights && product.highlights.length > 0 ? product.highlights : [
                'Premium breathable fabric',
                'Minimalist elegant design',
                'Ethically sourced material',
                'Tear-resistant stitching'
              ]).map((h: string) => (
                <li key={h} className="flex items-center gap-2 text-sm opacity-80">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h3 className="font-bold text-lg">Detailed Description</h3>
            <p className="text-sm leading-relaxed opacity-70 italic">
              {product.description}
            </p>
          </div>

          {/* Technical Specs */}
          {product.details && Object.entries(product.details).length > 0 && (
            <div className="space-y-4 pt-4 border-t border-base-300">
              <h3 className="font-bold text-lg uppercase tracking-wider">Technical Specifications</h3>
              <div className="grid grid-cols-1 gap-y-2">
                {Object.entries(product.details).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-sm py-2 border-b border-base-200 last:border-0">
                    <span className="font-semibold opacity-60">{key}</span>
                    <span className="font-bold">{String(value)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="mt-24 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold italic">Pairs Perfectly With</h2>
            <Link href={`/search?category=${product.category}`} className="text-primary text-sm font-bold hover:underline">View All Collection</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <Link key={p.slug} href={`/product/${p.slug}`} className="group space-y-3">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-base-200">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm truncate group-hover:text-primary transition-colors">{p.name}</h4>
                  <p className="text-sm font-bold opacity-60">{formatPrice(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPage;
