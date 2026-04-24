// Seed script for admin features: coupons, top deals, popups/banners, flash sales
const mongoose = require('mongoose');
const path = require('path');

// Set up module resolution for ES modules
async function loadModules() {
  const { default: Coupon } = await import(path.resolve(__dirname, '../lib/models/CouponModel.ts'));
  const { default: Product } = await import(path.resolve(__dirname, '../lib/models/ProductModel.ts'));
  const { default: Offer } = await import(path.resolve(__dirname, '../lib/models/OfferModel.ts'));
  const { default: User } = await import(path.resolve(__dirname, '../lib/models/UserModel.ts'));
  const { default: dbConnect } = await import(path.resolve(__dirname, '../lib/dbConnect.ts'));
  
  return { Coupon, Product, Offer, User, dbConnect };
}

async function seed() {
  const { Coupon, Product, Offer, User, dbConnect } = await loadModules();
  await dbConnect();

  // 1. Users
  const [user1, user2] = await Promise.all([
    User.findOne({ email: 'user1@example.com' }) || new User({ name: 'User One', email: 'user1@example.com' }).save(),
    User.findOne({ email: 'user2@example.com' }) || new User({ name: 'User Two', email: 'user2@example.com' }).save(),
  ]);

  // 2. Products
  const [prod1, prod2, prod3, prod4] = await Promise.all([
    Product.findOne({ name: 'Luxury Silk Dress' }) || new Product({ name: 'Luxury Silk Dress', price: 299, discount: 25, isTopDeal: true, image: 'https://example.com/silk-dress.jpg' }).save(),
    Product.findOne({ name: 'Classic Leather Bag' }) || new Product({ name: 'Classic Leather Bag', price: 199, discount: 15, isTopDeal: true, image: 'https://example.com/leather-bag.jpg' }).save(),
    Product.findOne({ name: 'Running Shoes' }) || new Product({ name: 'Running Shoes', price: 79, discount: 10 }).save(),
    Product.findOne({ name: 'Heels' }) || new Product({ name: 'Heels', price: 129, discount: 20 }).save(),
  ]);

  // 3. Coupons
  await Coupon.deleteMany({ code: { $in: ['VELASTE50', 'WELCOME10'] } });
  await Coupon.create([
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
    },
  ]);

  // 4. Top Deals (set isTopDeal)
  await Product.updateMany({ _id: { $in: [prod1._id, prod2._id] } }, { $set: { isTopDeal: true } });

  // 5. Offers: Popups, Banners, Flash Sales
  await Offer.deleteMany({ title: { $in: ['Summer Sale!', 'Free Shipping', 'Flash Sale: Shoes'] } });
  await Offer.create([
    {
      title: 'Summer Sale!',
      type: 'popup',
      description: 'Get 20% off sitewide.',
      isActive: true,
      startDate: new Date('2025-06-01'),
      endDate: new Date('2025-06-10'),
    },
    {
      title: 'Free Shipping',
      type: 'banner',
      description: 'On orders over $100.',
      isActive: true,
      startDate: new Date('2025-06-01'),
      endDate: new Date('2025-06-30'),
    },
    {
      title: 'Flash Sale: Shoes',
      type: 'flashSale',
      isActive: true,
      startDate: new Date('2025-06-05T12:00:00Z'),
      endDate: new Date('2025-06-05T18:00:00Z'),
      products: [prod3._id, prod4._id],
    },
  ]);

  console.log('Seeded admin features data.');
  process.exit(0);
}

seed().catch(e => { console.error(e); process.exit(1); });
