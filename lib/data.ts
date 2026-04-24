import bcrypt from 'bcryptjs';

const data = {
  users: [
    {
      name: 'Admin',
      email: 'admin@admin.com',
      password: bcrypt.hashSync('admin123', 12),
      isAdmin: true,
    },
    {
      name: 'Test',
      email: 'test@test.com',
      password: bcrypt.hashSync('test', 12),
      isAdmin: false,
    },
  ],
  products: [
    {
      name: 'Free Shirt',
      slug: 'free-shirt',
      category: 'Shirts',
      image: '/images/categories/Shirts.webp',
      images: [
        '/images/categories/Shirts.webp',
        '/images/banner/banner1.jpg',
        '/images/banner/banner2.jpg'
      ],
      price: 1499,
      brand: 'Nike',
      rating: 4.5,
      numReviews: 8,
      countInStock: 20,
      description: 'A popular premium shirt with breathable fabric.',
      isFeatured: true,
      banner: '/images/banner/banner1.jpg',
      sizes: ['S', 'M', 'L', 'XL'],
      highlights: ['100% Cotton', 'Machine Wash', 'Breathable Mesh', 'Durable Stitching'],
      sizeChart: '/images/size-charts/shirts.jpg',
      details: {
        'Material': '100% Premium Cotton',
        'Fit': 'Regular Fit',
        'Care': 'Machine wash cold, tumble dry low',
        'Origin': 'Made in India'
      }
    },
    {
      name: 'Fit Shirt',
      slug: 'fit-shirt',
      category: 'Shirts',
      image: '/images/categories/Shirts.webp',
      images: [
        '/images/categories/Shirts.webp',
        '/images/banner/banner0.jpg'
      ],
      price: 1699,
      brand: 'Adidas',
      rating: 3.2,
      numReviews: 10,
      countInStock: 20,
      description: 'Sporty fit shirt for active lifestyle.',
      isFeatured: true,
      banner: '/images/banner/banner2.jpg',
      sizes: ['M', 'L', 'XL'],
      highlights: ['Dry-fit technology', 'Lightweight', 'Stretchable', 'Anti-odor'],
      sizeChart: '/images/size-charts/shirts.jpg',
      details: {
        'Material': 'Polyester Blend',
        'Fit': 'Athletic Fit',
        'Technology': 'AeroReady Moisture Wicking',
        'Weight': 'Lightweight'
      }
    },
    {
      name: 'Slim Shirt',
      slug: 'slim-shirt',
      category: 'Shirts',
      image: '/images/categories/Shirts.webp',
      images: ['/images/categories/Shirts.webp'],
      price: 1899,
      brand: 'Raymond',
      rating: 4.5,
      numReviews: 3,
      countInStock: 20,
      description: 'Formal slim fit shirt for office wear.',
      sizes: ['S', 'M', 'L'],
      highlights: ['Premium Silk Blend', 'Iron-free', 'Slim Fit', 'Pointed Collar'],
      sizeChart: '/images/size-charts/shirts.jpg',
      details: {
        'Material': 'Silk & Cotton Blend',
        'Fit': 'Slim Fit',
        'Occasion': 'Formal / Office',
        'Finish': 'Sateen Finish'
      }
    },
    {
      name: 'Golf Pants',
      slug: 'golf-pants',
      category: 'Pants',
      image: '/images/categories/Pants.webp',
      images: ['/images/categories/Pants.webp', '/images/banner/banner1.jpg'],
      price: 1899,
      brand: 'Oliver',
      rating: 2.9,
      numReviews: 13,
      countInStock: 20,
      description: 'Smart looking pants for casual and golf outings.',
      sizes: ['32', '34', '36'],
      highlights: ['Quick Dry', 'Elastic Waist', '4-Way Stretch', 'Multi-pocket'],
      sizeChart: '/images/size-charts/pants.jpg',
      details: {
        'Material': '90% Nylon, 10% Spandex',
        'Fit': 'Straight Leg',
        'Usage': 'Outdoor / Sport',
        'Pockets': '6-Pocket Design'
      }
    },
    {
      name: 'Fit Pants',
      slug: 'fit-pants',
      category: 'Pants',
      image: '/images/categories/Pants.webp',
      images: ['/images/categories/Pants.webp'],
      price: 1999,
      brand: 'Zara',
      rating: 3.5,
      numReviews: 7,
      countInStock: 20,
      description: 'Fashionable fit pants for daily wear.',
      sizes: ['28', '30', '32', '34'],
      highlights: ['Eco-friendly material', 'Slim Tapered', 'Soft Touch'],
      sizeChart: '/images/size-charts/pants.jpg',
      details: {
        'Material': 'Sustainable Organic Cotton',
        'Fit': 'Tapered Fit',
        'Certification': 'OEKO-TEX Standard 100',
        'Texture': 'Soft Chino'
      }
    },
    {
      name: 'Classic Handbag',
      slug: 'classic-handbag',
      category: 'Handbags',
      image: '/images/categories/Handbags.webp',
      images: ['/images/categories/Handbags.webp'],
      price: 2499,
      brand: 'Louis Vuitton',
      rating: 4.8,
      numReviews: 25,
      countInStock: 15,
      description: 'A luxury handbag with timeless design.',
      highlights: ['Genuine Leather', 'Goldplated Hardware', 'Spacious Interiors'],
      details: {
        'Material': 'Monogram Canvas / Leather',
        'Hardware': 'Gold-Finish Stainless Steel',
        'Dimensions': '12" W x 10" H x 6" D',
        'Interior': 'Microfiber Lining'
      }
    },
    {
      name: 'Running Shoes',
      slug: 'running-shoes',
      category: 'Shoes',
      image: '/images/banner/banner0.jpg',
      images: ['/images/banner/banner0.jpg', '/images/categories/Shoes.webp'],
      price: 2999,
      brand: 'Nike',
      rating: 4.6,
      numReviews: 18,
      countInStock: 30,
      description: 'Lightweight running shoes for maximum performance.',
      sizes: ['7', '8', '9', '10', '11'],
      highlights: ['Air Cushion', 'Non-slip Grip', 'Breathable Mesh', 'Ultra Lightweight'],
      sizeChart: '/images/size-charts/shoes.jpg',
      details: {
        'Sole': 'Rubber with Traction pattern',
        'Midsole': 'Phylon foam',
        'Upper': 'Synthetic Mesh',
        'Drop': '10mm'
      }
    },
    {
      name: 'Leather Belt',
      slug: 'leather-belt',
      category: 'Accessories',
      image: '/images/banner/banner1.jpg',
      images: ['/images/banner/banner1.jpg'],
      price: 999,
      brand: 'Gucci',
      rating: 4.2,
      numReviews: 9,
      countInStock: 50,
      description: 'Genuine leather belt with iconic buckle.',
      sizes: ['S', 'M', 'L'],
      highlights: ['Full Grain Leather', 'Designer Buckle', 'Handcrafted'],
      details: {
        'Material': 'Italian Calfskin Leather',
        'Width': '3.5 cm',
        'Buckle': 'Solid Brass with PVD finish',
        'Craft': 'Hand-stitched edges'
      }
    },
    {
      name: 'Chronograph Watch',
      slug: 'chronograph-watch',
      category: 'Watches',
      image: '/images/banner/banner2.jpg',
      images: ['/images/banner/banner2.jpg'],
      price: 7999,
      brand: 'Fossil',
      rating: 4.7,
      numReviews: 40,
      countInStock: 12,
      description: 'Stainless steel chronograph watch with leather strap.',
      highlights: ['Japanese Movement', 'Scratch Resistant', '5ATM Water Resistance'],
      details: {
        'Movement': 'Quartz Chronograph',
        'Case Diameter': '44mm',
        'Band Material': 'Genuine Leather',
        'Glass': 'Mineral Crystal'
      }
    },
  ],
};

export default data;
