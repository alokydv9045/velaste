'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useSession } from 'next-auth/react';

import CheckoutSteps from '@/components/checkout/CheckoutSteps';
import { ShippingAddress } from '@/lib/models/OrderModel';
import useCartService from '@/lib/hooks/useCartStore';

export default function Form() {
    const router = useRouter();
    const { data: session, status } = useSession();
    const { saveShippingAddress, shippingAddress } = useCartService();

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<ShippingAddress>({
        defaultValues: {
            fullName: '',
            address: '',
            city: '',
            postalCode: '',
            country: '',
        },
    });

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/signin?callbackUrl=/shipping');
        }
    }, [status, router]);

    useEffect(() => {
        if (shippingAddress) {
            setValue('fullName', shippingAddress.fullName || '');
            setValue('address', shippingAddress.address || '');
            setValue('city', shippingAddress.city || '');
            setValue('postalCode', shippingAddress.postalCode || '');
            setValue('country', shippingAddress.country || '');
        }
    }, [setValue, shippingAddress]);

    const formSubmit: SubmitHandler<ShippingAddress> = (data) => {
        saveShippingAddress(data);
        router.push('/payment');
    };

    if (status === 'loading') {
        return <div className="flex justify-center p-20"><span className="loading loading-spinner loading-lg"></span></div>;
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <CheckoutSteps current={1} />
            <div className="card bg-base-100 shadow-xl mt-8">
                <div className="card-body">
                    <h2 className="card-title text-2xl mb-6">Shipping Address</h2>
                    <form onSubmit={handleSubmit(formSubmit)} className="space-y-4">
                        <div className="form-control">
                            <label className="label" htmlFor="fullName">
                                <span className="label-text">Full Name</span>
                            </label>
                            <input
                                id="fullName"
                                type="text"
                                className={`input input-bordered ${errors.fullName ? 'input-error' : ''}`}
                                {...register('fullName', { required: 'Full name is required' })}
                            />
                            {errors.fullName && <p className="text-error text-xs mt-1">{errors.fullName.message}</p>}
                        </div>

                        <div className="form-control">
                            <label className="label" htmlFor="address">
                                <span className="label-text">Address</span>
                            </label>
                            <input
                                id="address"
                                type="text"
                                className={`input input-bordered ${errors.address ? 'input-error' : ''}`}
                                {...register('address', { required: 'Address is required' })}
                            />
                            {errors.address && <p className="text-error text-xs mt-1">{errors.address.message}</p>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label" htmlFor="city">
                                    <span className="label-text">City</span>
                                </label>
                                <input
                                    id="city"
                                    type="text"
                                    className={`input input-bordered ${errors.city ? 'input-error' : ''}`}
                                    {...register('city', { required: 'City is required' })}
                                />
                                {errors.city && <p className="text-error text-xs mt-1">{errors.city.message}</p>}
                            </div>

                            <div className="form-control">
                                <label className="label" htmlFor="postalCode">
                                    <span className="label-text">Postal Code</span>
                                </label>
                                <input
                                    id="postalCode"
                                    type="text"
                                    className={`input input-bordered ${errors.postalCode ? 'input-error' : ''}`}
                                    {...register('postalCode', { required: 'Postal code is required' })}
                                />
                                {errors.postalCode && <p className="text-error text-xs mt-1">{errors.postalCode.message}</p>}
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label" htmlFor="country">
                                <span className="label-text">Country</span>
                            </label>
                            <input
                                id="country"
                                type="text"
                                className={`input input-bordered ${errors.country ? 'input-error' : ''}`}
                                {...register('country', { required: 'Country is required' })}
                            />
                            {errors.country && <p className="text-error text-xs mt-1">{errors.country.message}</p>}
                        </div>

                        <div className="card-actions justify-end mt-6">
                            <button type="submit" className="btn btn-primary w-full md:w-auto px-8">
                                Continue to Payment
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
