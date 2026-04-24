'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

type Inputs = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const Form = () => {
  const { data: session } = useSession();

  const params = useSearchParams();
  const router = useRouter();
  const callbackUrl = params?.get('callbackUrl') ?? '/';

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  useEffect(() => {
    if (session && session.user) {
      // Immediate redirect without delay
      router.replace(callbackUrl);
    }
  }, [callbackUrl, router, session]);

  const formSubmit: SubmitHandler<Inputs> = async (form) => {
    const { name, email, password } = form;

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });
      
      if (res.ok) {
        toast.success('Account created successfully! Redirecting to login...');
        
        // Force immediate page refresh and redirect
        router.refresh();
        setTimeout(() => {
          router.push(`/signin?callbackUrl=${callbackUrl}&success=Account has been created`);
        }, 500); // Small delay to show success message
        
        return;
      } else {
        const data = await res.json();
        
        // Handle new structured error format
        if (data.error) {
          // Single error object
          throw new Error(data.error.message);
        } else if (data.errors && Array.isArray(data.errors)) {
          // Multiple validation errors
          const errorMessages = data.errors.map((err: any) => err.message).join(', ');
          throw new Error(errorMessages);
        } else if (data.message) {
          // Fallback to old format
          throw new Error(data.message);
        } else {
          throw new Error('Registration failed. Please try again.');
        }
      }
    } catch (err: any) {
      let errorMessage = 'Registration failed. Please try again.';
      
      if (err.message) {
        if (err.message.indexOf('E11000') === 0) {
          errorMessage = 'An account with this email already exists. Please sign in instead.';
        } else if (err.message.includes('Password must')) {
          errorMessage = err.message;
        } else if (err.message.includes('email')) {
          errorMessage = 'Please enter a valid email address.';
        } else if (err.message.includes('Name must')) {
          errorMessage = 'Please enter a valid name (2-50 characters).';
        } else if (err.message.includes('character types')) {
          errorMessage = 'Password must include at least 3 of: uppercase letters, lowercase letters, numbers, or symbols.';
        } else {
          errorMessage = err.message;
        }
      }
      
      toast.error(errorMessage);
    }
  };

  return (
    <div className='card mx-auto my-4 max-w-sm bg-base-300'>
      <div className='card-body'>
        <h1 className='card-title'>Register</h1>
        <form onSubmit={handleSubmit(formSubmit)}>
          <div className='my-2'>
            <label className='label' htmlFor='name'>
              Name
            </label>
            <input
              type='text'
              id='name'
              {...register('name', {
                required: 'Name is required',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters long',
                },
                maxLength: {
                  value: 50,
                  message: 'Name must not exceed 50 characters',
                },
                pattern: {
                  value: /^[a-zA-Z\s]+$/,
                  message: 'Name can only contain letters and spaces',
                },
              })}
              className={`input input-bordered w-full max-w-sm ${errors.name ? 'input-error' : ''}`}
            />
            {errors.name?.message && (
              <div className='text-error text-sm mt-1'>
                <svg xmlns="http://www.w3.org/2000/svg" className="inline w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.name.message}
              </div>
            )}
          </div>
          <div className='my-2'>
            <label className='label' htmlFor='email'>
              Email
            </label>
            <input
              type='text'
              id='email'
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: 'Please enter a valid email address',
                },
              })}
              className={`input input-bordered w-full max-w-sm ${errors.email ? 'input-error' : ''}`}
            />
            {errors.email?.message && (
              <div className='text-error text-sm mt-1'>
                <svg xmlns="http://www.w3.org/2000/svg" className="inline w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.email.message}
              </div>
            )}
          </div>
          <div className='my-2'>
            <label className='label' htmlFor='password'>
              Password
            </label>
            <input
              type='password'
              id='password'
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters long',
                },
              })}
              className={`input input-bordered w-full max-w-sm ${errors.password ? 'input-error' : ''}`}
            />
            {errors.password?.message && (
              <div className='text-error text-sm mt-1'>
                <svg xmlns="http://www.w3.org/2000/svg" className="inline w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.password.message}
              </div>
            )}
            {!errors.password && (
              <div className='text-xs text-base-content/60 mt-1'>
                Use at least 6 characters for your password
              </div>
            )}
          </div>
          <div className='my-2'>
            <label className='label' htmlFor='confirmPassword'>
              Confirm Password
            </label>
            <input
              type='password'
              id='confirmPassword'
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (value) => {
                  const { password } = getValues();
                  return password === value || 'Passwords do not match';
                },
              })}
              className={`input input-bordered w-full max-w-sm ${errors.confirmPassword ? 'input-error' : ''}`}
            />
            {errors.confirmPassword?.message && (
              <div className='text-error text-sm mt-1'>
                <svg xmlns="http://www.w3.org/2000/svg" className="inline w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.confirmPassword.message}
              </div>
            )}
          </div>
          <div className='my-2'>
            <button
              type='submit'
              disabled={isSubmitting}
              className='btn btn-primary w-full'
            >
              {isSubmitting && (
                <span className='loading loading-spinner'></span>
              )}
              Register
            </button>
          </div>
        </form>

        <div className='divider'> </div>
        <div>
          Already have an account?{' '}
          <Link className='link' href={`/signin?callbackUrl=${callbackUrl}`}>
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Form;
