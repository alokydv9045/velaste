import React from 'react';

const Text = () => {
  const BRAND = process.env.NEXT_PUBLIC_BRAND_NAME || 'VELASTÈ';
  const TAGLINE = process.env.NEXT_PUBLIC_BRAND_TAGLINE || 'The Art Of Timeless Elegance';
  return (
    <div>
      <h1 className='mb-4 text-3xl font-bold'>
        {BRAND}: {TAGLINE}
      </h1>

      <h2 className='mb-2 text-2xl font-semibold'>
        Where Elegance Meets Contemporary Style
      </h2>

      <p className='mb-4'>
        At {BRAND}, we blend timeless elegance with modern flair. Our curated
        collection features sophisticated dresses, tailored blazers, premium
        knitwear, and exquisite accessories—each piece designed to reflect your
        unique sense of style. Crafted from the finest materials with impeccable
        workmanship, our pieces offer both luxury and comfort for every
        occasion.
      </p>

      <p className='mb-4'>
        Explore our exclusive collections, from evening wear to day essentials,
        all delivered with white-glove service for a seamless shopping
        experience. Stay ahead of the trends with new arrivals and enjoy priority
        access to limited-edition collaborations and private events by
        subscribing to our newsletter.
      </p>

      <p className='mb-4 font-medium'>
        VELASTÈ: Where luxury meets personalized service.
      </p>

      <h2 className='mb-2 text-2xl font-semibold'>
        Why Choose {BRAND}?
      </h2>

      <p className='mb-4'>
        Conscious luxury is at the heart of everything we do. Our ethically
        sourced materials and sustainable practices result in timeless, high-
        quality pieces that transcend trends. Enjoy personalized service—from
        expert styling advice to complimentary alterations—designed to make
        every purchase effortless and memorable.
      </p>

      <p className='mb-4'>
        Join our exclusive VIP membership for rewards, early access to sales,
        and invitations to private events. Discover VELASTÈ’s curated
        collections, where luxury, sustainability, and exceptional craftsmanship
        meet.
      </p>

      <h2 className='mb-2 text-2xl font-semibold'>
        Discover Exclusive Collections at {BRAND}
      </h2>

      <p className='mb-4'>
        Uncover limited-edition luxury pieces that embody sophistication and
        rarity. Our exclusive collections feature couture-inspired designs and
        bespoke accessories, offering the ultimate in unique, high-end fashion.
      </p>

      <p className='mb-4'>
        Through partnerships with renowned designers, we deliver innovative
        collections that set the standard for contemporary elegance. Elevate
        your personal style with VELASTÈ and enjoy a shopping experience like no
        other.
      </p>

      <p className='mb-4'>
        Join us today and discover your perfect expression of luxury and
        confidence.
      </p>
    </div>
  );
};

export default Text;
