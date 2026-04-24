'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';

import { Product } from '@/lib/models/ProductModel';
import { uploadToCloudinary } from '@/lib/cloudinaryUpload';
import { formatId } from '@/lib/utils';

// Extend product form data with new fields (sizes, images)
interface ProductFormData {
  name: string;
  slug: string;
  price: number | string;
  image: string;
  images: string[];
  category: string;
  brand: string;
  countInStock: number | string;
  description: string;
  sizes: string[];
  highlights: string[];
  sizeChart: string;
  details: Record<string, string>;
}

// Common size options (adjust as needed)
const COMMON_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function ProductEditForm({ productId }: { productId: string }) {
  const { data: product, error } = useSWR<Product & { images?: string[]; sizes?: string[] }>(`/api/admin/products/${productId}`);
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [customSize, setCustomSize] = useState('');
  const [reviewImages, setReviewImages] = useState<string[]>([]);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  const { trigger: updateProduct, isMutating: isUpdating } = useSWRMutation(
    `/api/admin/products/${productId}`,
    async (url, { arg }: { arg: ProductFormData }) => {
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(arg),
      });
      const data = await res.json();
      if (!res.ok) return toast.error(data.message);
      toast.success('Product updated successfully');
      router.push('/admin/products');
    },
  );

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<ProductFormData>({
    defaultValues: {
      name: '', slug: '', price: '', image: '', images: [], category: '', brand: '', countInStock: '', description: '', sizes: [], highlights: [], sizeChart: '', details: {},
    },
  });

  const images = watch('images');
  const sizes = watch('sizes');

  // Populate form when product loads
  useEffect(() => {
    if (!product) return;
    setValue('name', product.name || '');
    setValue('slug', product.slug || '');
    setValue('price', product.price as any);
    setValue('image', product.image || '');
    setValue('category', product.category || '');
    setValue('brand', product.brand || '');
    setValue('countInStock', product.countInStock as any);
    setValue('description', product.description || '');
    setValue('images', product.images || (product.image ? [product.image] : []));
    setValue('sizes', product.sizes || []);
    setValue('highlights', product.highlights || []);
    setValue('sizeChart', product.sizeChart || '');
    setValue('details', product.details || {});
  }, [product, setValue]);

  const addOrRemoveSize = (size: string) => {
    const current = sizes || [];
    if (current.includes(size)) {
      setValue('sizes', current.filter(s => s !== size));
    } else {
      setValue('sizes', [...current, size]);
    }
  };

  const addCustomSize = () => {
    const value = customSize.trim().toUpperCase();
    if (!value) return;
    if (!sizes.includes(value)) setValue('sizes', [...sizes, value]);
    setCustomSize('');
  };

  const removeImage = (url: string) => {
    const updated = images.filter(i => i !== url);
    setValue('images', updated);
    if (watch('image') === url) {
      // If removed primary, set new primary
      setValue('image', updated[0] || '');
    }
  };

  const makePrimary = (url: string) => {
    const without = images.filter(i => i !== url);
    setValue('images', [url, ...without]);
    setValue('image', url);
  };

  const uploadHandler = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsUploading(true);
    const toastId = toast.loading('Uploading image(s)...');
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const url = await uploadToCloudinary(file, 'products');
        if (url) uploaded.push(url);
      }
      if (uploaded.length) {
        const newImages = [...images, ...uploaded];
        setValue('images', newImages);
        if (!watch('image')) setValue('image', newImages[0]);
        setReviewImages(uploaded);
        setCurrentReviewIndex(0);
        setIsReviewOpen(true);
      }
      toast.success(`Uploaded ${uploaded.length} image(s)`, { id: toastId });
    } catch (err: any) {
      toast.error(err.message || 'Upload failed', { id: toastId });
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const formSubmit = async (formData: ProductFormData) => {
    // Ensure numeric coercion
    const payload = {
      ...formData,
      price: Number(formData.price),
      countInStock: Number(formData.countInStock),
    };
    await updateProduct(payload);
  };

  if (error) return <div className='alert alert-error'>{(error as any).message || 'Failed to load product'}</div>;
  if (!product) return <div className='flex flex-col items-center justify-center p-10 gap-3'><span className='loading loading-spinner loading-lg' /><p className='text-sm opacity-70'>Loading product…</p></div>;

  const Field = ({ id, label, type = 'text', required = false }: { id: keyof ProductFormData; label: string; type?: string; required?: boolean }) => (
    <div className='space-y-1'>
      <label className='text-xs font-semibold uppercase tracking-wide opacity-70' htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        {...register(id as any, { required: required && `${label} is required` })}
        className='input input-bordered input-sm w-full'
      />
      {errors[id as keyof ProductFormData]?.message && <p className='text-error text-xs'>{String(errors[id as keyof ProductFormData]?.message)}</p>}
    </div>
  );

  return (
    <div className='space-y-6 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
      <div className='flex flex-col md:flex-row md:items-center justify-between gap-2'>
        <h1 className='h-fluid'>Edit Product <span className='text-primary'>{formatId(productId)}</span></h1>
        <div className='text-xs opacity-70'>Primary Image used in listings</div>
      </div>

      <form onSubmit={handleSubmit(formSubmit)} className='space-y-8'>
        {/* Basic Info Card */}
        <div className='card bg-base-100 shadow-sm'>
          <div className='card-body p-5 space-y-6'>
            <h2 className='font-semibold tracking-wide text-sm uppercase opacity-70'>Basic Information</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
              <Field id='name' label='Name' required />
              <Field id='slug' label='Slug' required />
              <Field id='brand' label='Brand' required />
              <Field id='category' label='Category' required />
              <Field id='price' label='Price' type='number' required />
              <Field id='countInStock' label='Count In Stock' type='number' required />
            </div>
            <div className='space-y-1'>
              <label className='text-xs font-semibold uppercase tracking-wide opacity-70' htmlFor='description'>Description</label>
              <textarea id='description' rows={4} {...register('description', { required: 'Description is required' })} className='textarea textarea-bordered w-full text-sm' />
              {errors.description?.message && <p className='text-error text-xs'>{errors.description.message}</p>}
            </div>
          </div>
        </div>

        {/* Sizes */}
        <div className='card bg-base-100 shadow-sm'>
          <div className='card-body p-5 space-y-4'>
            <div className='flex items-center justify-between'>
              <h2 className='font-semibold tracking-wide text-sm uppercase opacity-70'>Sizes</h2>
              <div className='flex gap-2'>
                <input
                  type='text'
                  placeholder='Custom size'
                  value={customSize}
                  onChange={e => setCustomSize(e.target.value)}
                  className='input input-bordered input-xs'
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addCustomSize(); } }}
                />
                <button type='button' className='btn btn-xs' onClick={addCustomSize}>Add</button>
              </div>
            </div>
            <div className='flex flex-wrap gap-2'>
              {COMMON_SIZES.map(sz => {
                const active = sizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type='button'
                    onClick={() => addOrRemoveSize(sz)}
                    className={`badge badge-lg cursor-pointer select-none transition ${active ? 'badge-primary' : 'badge-outline'}`}
                  >{sz}</button>
                );
              })}
              {sizes.filter(s => !COMMON_SIZES.includes(s)).map(sz => (
                <button
                  key={sz}
                  type='button'
                  onClick={() => addOrRemoveSize(sz)}
                  className='badge badge-lg badge-accent cursor-pointer'
                  title='Custom size'
                >{sz}</button>
              ))}
            </div>
            <input type='hidden' {...register('sizes')} />
            {sizes.length === 0 && <p className='text-[11px] opacity-70'>Select at least one size (optional but recommended).</p>}
          </div>
        </div>

        {/* Highlights & Specs */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {/* Highlights */}
          <div className='card bg-base-100 shadow-sm'>
            <div className='card-body p-5 space-y-4'>
              <h2 className='font-semibold tracking-wide text-sm uppercase opacity-70'>Product Highlights</h2>
              <div className='space-y-3'>
                <div className='flex gap-2'>
                  <input
                    type='text'
                    id='new-highlight'
                    placeholder='Add feature highlight...'
                    className='input input-bordered input-sm flex-1'
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const val = (e.target as HTMLInputElement).value.trim();
                        if (val) {
                          setValue('highlights', [...(watch('highlights') || []), val]);
                          (e.target as HTMLInputElement).value = '';
                        }
                      }
                    }}
                  />
                  <button
                    type='button'
                    className='btn btn-sm'
                    onClick={() => {
                      const input = document.getElementById('new-highlight') as HTMLInputElement;
                      const val = input.value.trim();
                      if (val) {
                        setValue('highlights', [...(watch('highlights') || []), val]);
                        input.value = '';
                      }
                    }}
                  >Add</button>
                </div>
                <ul className='space-y-2'>
                  {(watch('highlights') || []).map((h, i) => (
                    <li key={i} className='flex items-center justify-between bg-base-200/50 p-2 rounded text-xs'>
                      <span>{h}</span>
                      <button type='button' onClick={() => setValue('highlights', watch('highlights').filter((_, idx) => idx !== i))} className='btn btn-ghost btn-xs text-error'>✕</button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Details / Specs */}
          <div className='card bg-base-100 shadow-sm'>
            <div className='card-body p-5 space-y-4'>
              <h2 className='font-semibold tracking-wide text-sm uppercase opacity-70'>Technical Specs</h2>
              <div className='space-y-3'>
                <div className='grid grid-cols-2 gap-2'>
                  <input id='spec-key' type='text' placeholder='Property (e.g. Material)' className='input input-bordered input-sm' />
                  <div className='flex gap-2'>
                    <input id='spec-val' type='text' placeholder='Value (e.g. 100% Cotton)' className='input input-bordered input-sm flex-1' />
                    <button
                      type='button'
                      className='btn btn-sm btn-circle'
                      onClick={() => {
                        const k = (document.getElementById('spec-key') as HTMLInputElement).value.trim();
                        const v = (document.getElementById('spec-val') as HTMLInputElement).value.trim();
                        if (k && v) {
                          setValue('details', { ...watch('details'), [k]: v });
                          (document.getElementById('spec-key') as HTMLInputElement).value = '';
                          (document.getElementById('spec-val') as HTMLInputElement).value = '';
                        }
                      }}
                    >+</button>
                  </div>
                </div>
                <div className='space-y-2'>
                  {Object.entries(watch('details') || {}).map(([k, v]) => (
                    <div key={k} className='flex items-center justify-between text-xs border-b border-base-200 pb-2'>
                      <span className='font-bold opacity-70'>{k}:</span>
                      <div className='flex items-center gap-2'>
                        <span className='opacity-90'>{v}</span>
                        <button type='button' onClick={() => {
                          const updated = { ...watch('details') };
                          delete updated[k];
                          setValue('details', updated);
                        }} className='btn btn-ghost btn-xs text-error'>✕</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Media Assets (Sizes Chart) */}
        <div className='card bg-base-100 shadow-sm'>
          <div className='card-body p-5 space-y-4'>
            <h2 className='font-semibold tracking-wide text-sm uppercase opacity-70'>Media Assets</h2>
            <div className='flex flex-col sm:flex-row items-center gap-4'>
              <div className='flex-1 space-y-1 w-full'>
                <label className='text-[10px] font-bold uppercase opacity-50'>Size Chart URL</label>
                <div className='flex gap-2'>
                  <input
                    type='text'
                    placeholder='External URL or upload...'
                    className='input input-bordered input-sm flex-1'
                    {...register('sizeChart')}
                  />
                  <input
                    type='file'
                    id='size-chart-upload'
                    className='hidden'
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const toastId = toast.loading('Uploading size chart...');
                      try {
                        const url = await uploadToCloudinary(file, 'size-charts');
                        if (url) setValue('sizeChart', url);
                        toast.success('Size chart uploaded', { id: toastId });
                      } catch (err: any) {
                        toast.error(err.message || 'Upload failed', { id: toastId });
                      }
                    }}
                  />
                  <button
                    type='button'
                    className='btn btn-sm btn-outline'
                    onClick={() => document.getElementById('size-chart-upload')?.click()}
                  >Upload</button>
                </div>
              </div>
              {watch('sizeChart') && (
                <div className='w-20 h-20 rounded border overflow-hidden bg-base-200 flex items-center justify-center'>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={watch('sizeChart')} alt="Size Chart Preview" className="max-w-full max-h-full object-contain" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Images / Gallery */}
        <div className='card bg-base-100 shadow-sm'>
          <div className='card-body p-5 space-y-5'>
            <h2 className='font-semibold tracking-wide text-sm uppercase opacity-70'>Images</h2>
            <div className='flex flex-col lg:flex-row gap-6'>
              <div className='space-y-3 w-full lg:w-2/3'>
                <div className='flex items-center gap-3 flex-wrap'>
                  <input
                    type='file'
                    multiple
                    onChange={uploadHandler}
                    disabled={isUploading}
                    className='file-input file-input-sm file-input-bordered'
                  />
                  {isUploading && <span className='loading loading-spinner loading-sm' />}
                  <input
                    type='text'
                    placeholder='Primary image URL (optional)'
                    className='input input-bordered input-sm flex-1'
                    {...register('image', { required: 'Primary image is required' })}
                  />
                </div>
                {errors.image?.message && <p className='text-error text-xs'>{errors.image.message}</p>}
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
                  {images.map((img, idx) => (
                    <div key={img} className={`relative group border rounded-lg overflow-hidden ${idx === 0 ? 'ring-2 ring-primary' : ''}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img} alt={`Image ${idx + 1}`} className='w-full h-28 object-cover' />
                      <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col justify-center items-center gap-2 text-xs'>
                        <button type='button' onClick={() => makePrimary(img)} className='btn btn-xs btn-primary'>Primary</button>
                        <button type='button' onClick={() => removeImage(img)} className='btn btn-xs btn-error'>Remove</button>
                      </div>
                      {idx === 0 && <span className='absolute top-1 left-1 badge badge-primary badge-xs'>Main</span>}
                    </div>
                  ))}
                  {images.length === 0 && (
                    <div className='col-span-full text-center text-xs opacity-60 p-4 border border-dashed rounded'>No images yet. Upload or paste a URL.</div>
                  )}
                </div>
              </div>
              <div className='w-full lg:w-1/3 space-y-3'>
                <p className='text-xs opacity-70 leading-relaxed'>Upload multiple product images to create a gallery. The first image (outlined) is used as the primary image across listings. You can reorder by setting another image as Primary. Removing the primary will automatically shift the next image up.</p>
                <div className='rounded-lg bg-base-200/50 p-3 text-[11px] space-y-1'>
                  <p><strong>Tips:</strong></p>
                  <ul className='list-disc ml-4 space-y-1'>
                    <li>Use square images (800x800) for best consistency.</li>
                    <li>Keep file sizes under 500KB for fast loads.</li>
                    <li>Primary image should be a clear, centered shot.</li>
                  </ul>
                </div>
              </div>
            </div>
            <input type='hidden' {...register('images')} />
          </div>
        </div>

        {/* Submit */}
        <div className='flex flex-col sm:flex-row gap-3 sm:items-center justify-between'>
          <div className='text-xs opacity-60'>Last updated will reflect after saving.</div>
          <div className='flex gap-3'>
            <Link href='/admin/products' className='btn btn-ghost btn-sm'>Cancel</Link>
            <button type='submit' disabled={isUpdating} className='btn btn-primary btn-sm'>
              {isUpdating && <span className='loading loading-spinner loading-xs'></span>}
              Save Changes
            </button>
          </div>
        </div>
      </form>

      {isReviewOpen && reviewImages.length > 0 && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-base-300/70 backdrop-blur-sm p-4'>
          <div className='card bg-base-100 shadow-xl w-full max-w-3xl relative'>
            <button
              type='button'
              className='btn btn-sm btn-circle absolute top-2 right-2'
              aria-label='Close'
              onClick={() => setIsReviewOpen(false)}
            >✕</button>
            <div className='card-body p-5 space-y-4'>
              <h3 className='font-semibold text-sm uppercase tracking-wide opacity-70'>Review Uploaded Images</h3>
              <div className='flex flex-col md:flex-row gap-6'>
                <div className='flex-1 flex flex-col items-center gap-3'>
                  <div className='w-full aspect-square max-w-sm relative rounded-lg overflow-hidden border'>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={reviewImages[currentReviewIndex]}
                      alt={`Uploaded ${currentReviewIndex + 1}`}
                      className='object-contain w-full h-full bg-base-200'
                    />
                    {images[0] === reviewImages[currentReviewIndex] && (
                      <span className='absolute top-2 left-2 badge badge-primary badge-sm'>Primary</span>
                    )}
                  </div>
                  <div className='flex items-center gap-2'>
                    <button
                      type='button'
                      className='btn btn-xs'
                      disabled={currentReviewIndex === 0}
                      onClick={() => setCurrentReviewIndex(i => Math.max(0, i - 1))}
                    >Prev</button>
                    <span className='text-[11px] opacity-70'>{currentReviewIndex + 1} / {reviewImages.length}</span>
                    <button
                      type='button'
                      className='btn btn-xs'
                      disabled={currentReviewIndex === reviewImages.length - 1}
                      onClick={() => setCurrentReviewIndex(i => Math.min(reviewImages.length - 1, i + 1))}
                    >Next</button>
                  </div>
                  <div className='flex flex-wrap gap-2 justify-center max-w-full'>
                    {reviewImages.map((u, idx) => (
                      <button
                        key={u}
                        type='button'
                        onClick={() => setCurrentReviewIndex(idx)}
                        className={`h-12 w-12 overflow-hidden rounded border ${idx === currentReviewIndex ? 'ring ring-primary' : 'opacity-70 hover:opacity-100'}`}
                        title={`Image ${idx + 1}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={u} alt='' className='object-cover w-full h-full' />
                      </button>
                    ))}
                  </div>
                </div>
                <div className='w-full md:w-64 space-y-4'>
                  <div className='space-y-2'>
                    <button
                      type='button'
                      className='btn btn-primary btn-sm w-full'
                      onClick={() => makePrimary(reviewImages[currentReviewIndex])}
                    >Set As Primary</button>
                    <button
                      type='button'
                      className='btn btn-error btn-sm w-full'
                      onClick={() => {
                        const target = reviewImages[currentReviewIndex];
                        removeImage(target);
                        const remaining = reviewImages.filter(i => i !== target);
                        setReviewImages(remaining);
                        if (remaining.length === 0) setIsReviewOpen(false); else setCurrentReviewIndex(Math.min(currentReviewIndex, remaining.length - 1));
                      }}
                    >Remove Image</button>
                  </div>
                  <div className='text-[11px] opacity-70 leading-relaxed'>Review newly uploaded images. You can set a primary image or remove any undesired uploads before saving the product. Closing this panel keeps all remaining images.</div>
                  <div className='flex gap-2'>
                    <button type='button' className='btn btn-ghost btn-sm flex-1' onClick={() => setIsReviewOpen(false)}>Close</button>
                    <button type='button' className='btn btn-accent btn-sm flex-1' onClick={() => setIsReviewOpen(false)}>Done</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
