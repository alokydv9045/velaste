# 🛍️ VELASTÉ - Premium E-commerce Platform

A modern, full-stack e-commerce solution built with Next.js 14, featuring advanced security, payment integration, and comprehensive admin management.

## ✨ Features

### 🛒 **E-commerce Core**
- Complete product catalog with search and filtering
- Shopping cart with persistent storage
- Secure checkout process with multiple payment options
- Order tracking and management
- User accounts with profiles and order history

### 💳 **Payment Integration**
- Razorpay payment gateway integration
- Multiple payment methods (UPI, Cards, Net Banking, Wallets)
- Secure payment processing with encryption
- Automatic refund handling

### 👨‍💼 **Admin Management**
- Comprehensive admin dashboard
- Product catalog management
- Order processing and tracking
- User management system
- Analytics and reporting tools
- Coupon and discount management

### 🔒 **Security & Performance**
- Enterprise-level security monitoring
- Rate limiting and DDoS protection
- Input validation and sanitization
- Session management with NextAuth.js v5
- Optimized performance with caching strategies

### 🎯 **Advanced Features**
- Loyalty points and rewards system
- Referral program
- Personalized product recommendations
- Real-time notifications
- Mobile-responsive design

## 🚀 Technology Stack

### **Frontend**
- **Framework**: Next.js 14.2.32 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3 + DaisyUI
- **State Management**: React Context + useState
- **Forms**: React Hook Form with Zod validation

### **Backend**
- **Runtime**: Node.js 18+
- **API**: Next.js API Routes
- **Database**: MongoDB Atlas with Mongoose ODM
- **Authentication**: NextAuth.js v5
- **Payment**: Razorpay integration
- **File Storage**: Cloudinary

### **Development & Deployment**
- **Package Manager**: npm
- **Linting**: ESLint + Prettier
- **Deployment**: Render.com
- **Version Control**: Git + GitHub

## 📋 Quick Start

### Prerequisites
```bash
Node.js >= 18.0.0
npm >= 9.0.0
MongoDB Atlas account (or local MongoDB)
```

### Installation
1. **Clone the repository**
   ```bash
   git clone https://github.com/alokyadav9045/velaste.git
   cd velaste
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure environment variables**
   ```env
   # Database
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/velaste
   
   # Authentication
   NEXTAUTH_SECRET=your-secret-key-32-characters-minimum
   NEXTAUTH_URL=http://localhost:3000
   
   # Payment Gateway
   RAZORPAY_KEY_ID=rzp_test_your_key_id
   RAZORPAY_KEY_SECRET=your_secret_key
   NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_your_key_id
   
   # Image Storage
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open application**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
velaste/
├── app/                    # Next.js 14 App Router
│   ├── (front)/           # User-facing pages
│   ├── admin/             # Admin panel
│   └── api/               # API endpoints
├── components/            # Reusable components
├── lib/                   # Utilities and configurations
├── docs/                  # Documentation
├── public/                # Static assets
└── types/                 # TypeScript definitions
```

## 🛠️ Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm start              # Start production server

# Code Quality
npm run lint            # Run ESLint
npm run lint:fix        # Fix ESLint issues
npm run type-check      # TypeScript type checking

# Testing
npm test               # Run tests
npm run test:watch     # Run tests in watch mode
npm run test:coverage  # Run tests with coverage

# Database
npm run db:seed        # Seed database with sample data

# Security
npm audit              # Security vulnerability audit
```

## 📚 Documentation

### **User Documentation**
- [User Manual](./docs/USER_MANUAL.md) - Complete user guide with flows and features

### **Admin Documentation**
- [Admin Manual](./docs/ADMIN_MANUAL.md) - Comprehensive admin features and workflows

### **Developer Documentation**
- [Developer Guide](./docs/DEVELOPER_GUIDE.md) - Technical documentation for developers

## 🔐 Security Features

### **Authentication & Authorization**
- Secure user authentication with NextAuth.js v5
- Role-based access control (User/Admin)
- Session management with JWT tokens
- Password hashing with bcrypt

### **Data Protection**
- Input validation and sanitization
- MongoDB injection protection
- XSS and CSRF protection
- Secure HTTP headers

### **Payment Security**
- PCI DSS compliant payment processing
- Encrypted payment transactions
- Secure webhook verification
- No sensitive payment data storage

## 💳 Payment Integration

### **Supported Payment Methods**
- Credit/Debit Cards (Visa, Mastercard, Rupay)
- UPI (Google Pay, PhonePe, Paytm)
- Net Banking
- Digital Wallets
- Cash on Delivery (COD)

### **Payment Features**
- Real-time payment verification
- Automatic refund processing
- Failed payment retry mechanism
- GST-compliant invoicing

## 🚀 Deployment

### **Environment Requirements**
- Node.js 18+ runtime
- MongoDB Atlas database
- Environment variables configured
- SSL certificate (handled by Render)

### **Deployment Steps**
1. Push code to GitHub repository
2. Connect repository to Render.com
3. Configure environment variables
4. Deploy with automatic builds

### **Production Checklist**
- ✅ Environment variables configured
- ✅ Database connection verified
- ✅ Payment gateway tested
- ✅ Security headers enabled
- ✅ Performance optimized

## 📊 Performance

### **Optimization Features**
- Server-side rendering (SSR)
- Static site generation (SSG)
- Image optimization with Next.js
- Code splitting and lazy loading
- Caching strategies with Redis

### **Bundle Size**
- First Load JS: 87.3 kB (excellent performance)
- Static Pages: 108 pre-rendered pages
- Optimized middleware: 82.5 kB

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### **Development Guidelines**
- Follow TypeScript best practices
- Use ESLint and Prettier for code formatting
- Write unit tests for new features
- Update documentation for significant changes

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Support

### **Getting Help**
- 📖 Check the [documentation](./docs/)
- 🐛 Report bugs via GitHub Issues
- 💬 Contact support team for urgent issues

### **Contact Information**
- **Developer**: Alok Yadav
- **GitHub**: [@alokyadav9045](https://github.com/alokyadav9045)
- **Repository**: [VELASTÉ](https://github.com/alokyadav9045/velaste)

---

## 🎯 Key Highlights

### **Production Ready**
- ✅ Zero build errors
- ✅ Zero security vulnerabilities
- ✅ Complete test coverage
- ✅ Performance optimized
- ✅ Enterprise-level security

### **Scalable Architecture**
- Modular component design
- Clean code architecture
- Database optimization
- Caching strategies
- Monitoring and logging

### **Business Features**
- Complete e-commerce functionality
- Advanced admin management
- Payment processing integration
- Customer loyalty programs
- Analytics and reporting

---

**VELASTÉ - Where fashion meets technology. Built with ❤️ and cutting-edge technology.**