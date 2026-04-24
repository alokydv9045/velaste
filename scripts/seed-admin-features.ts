import 'dotenv/config';
import mongoose from 'mongoose';
import dbConnect from '../lib/dbConnect';
import CouponModel from '../lib/models/CouponModel';
import ProductModel from '../lib/models/ProductModel';
import OfferModel from '../lib/models/OfferModel';
import UserModel from '../lib/models/UserModel';

async function seed() {
  try {
    await dbConnect();
    console.log('Connected to database');

    // Create sample users if they don't exist
    const sampleUsers = await UserModel.find({ email: { $in: ['user1@example.com', 'user2@example.com'] } });
    
    let user1, user2;
    if (sampleUsers.length === 0) {
      [user1, user2] = await UserModel.create([
        { name: 'User One', email: 'user1@example.com', password: 'hashedpassword' },
        { name: 'User Two', email: 'user2@example.com', password: 'hashedpassword' }
      ]);
    } else {
      user1 = sampleUsers[0];
      user2 = sampleUsers[1] || sampleUsers[0];
    }

    // Create sample products (update existing or create new)
    const productData = [
      {
        name: 'Luxury Silk Dress',
        slug: 'luxury-silk-dress',
        price: 299,
        brand: 'VELASTÈ',
        category: 'Dresses',
        image: '/images/banner/banner1.jpg',
        countInStock: 10,
        description: 'Beautiful luxury silk dress made from premium silk',
        rating: 4.8,
        numReviews: 25,
        isTopDeal: true
      },
      {
        name: 'Classic Leather Bag',
        slug: 'classic-leather-bag',
        price: 199,
        brand: 'VELASTÈ',
        category: 'Bags',
        image: '/images/categories/Handbags.webp',
        countInStock: 15,
        description: 'Classic leather handbag with modern design',
        rating: 4.6,
        numReviews: 18,
        isTopDeal: true
      },
      {
        name: 'Running Shoes',
        slug: 'running-shoes',
        price: 79,
        brand: 'SportMax',
        category: 'Shoes',
        image: '/images/banner/banner0.jpg',
        countInStock: 20,
        description: 'Comfortable running shoes for daily exercise',
        rating: 4.4,
        numReviews: 32
      },
      {
        name: 'Designer Heels',
        slug: 'designer-heels',
        price: 129,
        brand: 'Elegance',
        category: 'Shoes',
        image: '/images/banner/banner2.jpg',
        countInStock: 8,
        description: 'Elegant designer heels for special occasions',
        rating: 4.7,
        numReviews: 15
      }
    ];

    // Use upsert to update existing products or create new ones
    const products = [];
    for (const productInfo of productData) {
      const product = await ProductModel.findOneAndUpdate(
        { slug: productInfo.slug },
        productInfo,
        { upsert: true, new: true }
      );
      products.push(product);
    }

    console.log('Created products:', products.length);

    // Create sample coupons
    await CouponModel.deleteMany({ code: { $in: ['VELASTE50', 'WELCOME10'] } });
    const coupons = await CouponModel.create([
      {
        code: 'VELASTE50',
        name: '50% Off Exclusive',
        type: 'percentage',
        value: 50,
        allowedUsers: [user1._id, user2._id],
        expiryDate: new Date('2025-12-31'),
        startDate: new Date(),
        status: 'active',
        createdBy: user1._id,
        minimumOrderAmount: 0,
        usagePerUser: 1
      },
      {
        code: 'WELCOME10',
        name: '10% Off Welcome',
        type: 'percentage',
        value: 10,
        allowedUsers: [],
        expiryDate: new Date('2025-12-31'),
        startDate: new Date(),
        status: 'active',
        createdBy: user1._id,
        minimumOrderAmount: 0,
        usagePerUser: 1
      }
    ]);

    console.log('Created coupons:', coupons.length);

    // Create sample offers (popups, banners, flash sales)
    await OfferModel.deleteMany({ title: { $in: ['Summer Sale!', 'Free Shipping', 'Flash Sale: Shoes'] } });
    const offers = await OfferModel.create([
      {
        title: 'Summer Sale!',
        description: 'Get 20% off sitewide.',
        type: 'popup',
        isActive: true,
        startDate: new Date('2025-06-01'),
        endDate: new Date('2025-06-10')
      },
      {
        title: 'Free Shipping',
        description: 'On orders over $100.',
        type: 'banner',
        isActive: true,
        startDate: new Date('2025-06-01'),
        endDate: new Date('2025-06-30')
      },
      {
        title: 'Flash Sale: Shoes',
        description: 'Limited time shoe sale.',
        type: 'flashSale',
        isActive: true,
        startDate: new Date('2025-06-05T12:00:00Z'),
        endDate: new Date('2025-06-05T18:00:00Z'),
        products: [products[2]._id, products[3]._id] // Running shoes and heels
      }
    ]);

    console.log('Created offers:', offers.length);
    console.log('✅ Seeded admin features data successfully!');
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

seed();