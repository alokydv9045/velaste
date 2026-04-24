import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  MapPin,
  Phone,
  CreditCard,
  Shield,
  Truck,
  RotateCcw
} from 'lucide-react';
import React from 'react';
import Link from 'next/link';
import { brandEmail } from '@/lib/brand';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white dark:bg-gradient-to-br dark:from-slate-100 dark:via-slate-200 dark:to-slate-100 dark:text-gray-900">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-[oklch(83.6861%_0.164422_84.428628_/_1)] to-gray-500 rounded-lg flex items-center justify-center dark:bg-gradient-to-r dark:from-[oklch(83.6861%_0.164422_84.428628_/_0.3)] dark:to-gray-300">
                <span className="text-white font-bold text-sm dark:text-gray-900">{(process.env.NEXT_PUBLIC_BRAND_NAME || 'VE').slice(0, 2).toUpperCase()}</span>
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-[oklch(83.6861%_0.164422_84.428628_/_1)] to-gray-400 bg-clip-text text-transparent dark:from-[oklch(83.6861%_0.164422_84.428628_/_1)] dark:to-gray-700 dark:text-transparent">
                {process.env.NEXT_PUBLIC_BRAND_NAME || 'VELASTÈ'}
              </h3>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed dark:text-gray-700">
              {process.env.NEXT_PUBLIC_BRAND_TAGLINE || 'The Art Of Timeless Elegance'}
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover:bg-slate-700 hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)] transition-colors dark:hover:bg-slate-200 dark:hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)]">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-slate-700 hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)] transition-colors">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-slate-700 hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)] transition-colors">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-slate-700 hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)] transition-colors">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white dark:text-gray-900">Collections</h4>
            <ul className="space-y-2">
              {[
                'New Arrivals',
                'Premium Collection',
                'Sale & Offers',
                'Designer Picks',
                'Size Guide',
                'Style Inspiration'
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-slate-300 hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)] transition-colors text-sm hover:underline dark:text-gray-700 dark:hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white dark:text-gray-900">Customer Care</h4>
            <ul className="space-y-2">
              {[
                'Contact Us',
                'FAQs',
                'Shipping & Delivery',
                'Returns & Exchanges',
                'Order Tracking',
                'Personal Styling'
              ].map((link) => {
                const href =
                  link === 'Contact Us' ? `mailto:${brandEmail}` :
                    link === 'FAQs' ? '#faqs' :
                      link === 'Shipping & Delivery' ? '/shipping' :
                        link === 'Returns & Exchanges' ? '/returns' :
                          link === 'Order Tracking' ? '/track' :
                            '#';
                return (
                  <li key={link}>
                    <Link
                      href={href}
                      className="text-slate-300 hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)] transition-colors text-sm hover:underline dark:text-gray-700 dark:hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)]"
                    >
                      {link}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Contact Info */}
            <div className="pt-4 space-y-2">
              <div className="flex items-center space-x-2 text-sm text-slate-300 dark:text-gray-700">
                <Phone className="h-4 w-4 text-[oklch(83.6861%_0.164422_84.428628_/_1)]" />
                <span>+91 903433333434</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-300 dark:text-gray-700">
                <Mail className="h-4 w-4 text-[oklch(83.6861%_0.164422_84.428628_/_1)]" />
                <span>{brandEmail}</span>
              </div>
              <div className="flex items-start space-x-2 text-sm text-slate-300 dark:text-gray-700">
                <MapPin className="h-4 w-4 text-[oklch(83.6861%_0.164422_84.428628_/_1)] mt-0.5" />
                <span>{process.env.NEXT_PUBLIC_SHOP_ADDRESS || 'Bareilly , Uttar Pradesh'}</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white dark:text-gray-900">Join {process.env.NEXT_PUBLIC_BRAND_NAME || 'VELASTÈ'}</h4>
            <p className="text-slate-300 text-sm dark:text-gray-700">
              Be the first to discover new collections, exclusive offers, and
              style tips curated just for you from {process.env.NEXT_PUBLIC_BRAND_NAME || 'VELASTÈ'}.
            </p>
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-400 focus:border-[oklch(83.6861%_0.164422_84.428628_/_1)]"
              />
              <Button className="w-full bg-gradient-to-r from-[oklch(83.6861%_0.164422_84.428628_/_1)] to-gray-500 hover:from-[oklch(83.6861%_0.164422_84.428628_/_0.8)] hover:to-gray-600 text-white dark:bg-gradient-to-r dark:from-[oklch(83.6861%_0.164422_84.428628_/_0.3)] dark:to-gray-300 dark:text-gray-900 dark:hover:from-[oklch(83.6861%_0.164422_84.428628_/_0.5)] dark:hover:to-gray-400">
                Subscribe Now
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="pt-4">
              <p className="text-sm text-slate-300 mb-3 dark:text-gray-700">{process.env.NEXT_PUBLIC_BRAND_NAME || 'VELASTÈ'} Promise</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center space-x-2 text-xs text-slate-300 dark:text-gray-700">
                  <Truck className="h-3 w-3 text-green-400" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-300 dark:text-gray-700">
                  <RotateCcw className="h-3 w-3 text-blue-400" />
                  <span>Easy Returns</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-300 dark:text-gray-700">
                  <Shield className="h-3 w-3 text-[oklch(83.6861%_0.164422_84.428628_/_1)]" />
                  <span>Secure Shopping</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-300 dark:text-gray-700">
                  <CreditCard className="h-3 w-3 text-yellow-400" />
                  <span>Flexible Payment</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-8 pt-8 border-t border-slate-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div>
              <p className="text-sm text-slate-300 mb-2">Accepted Payments</p>
              <div className="flex space-x-2">
                {['Visa', 'Mastercard', 'Razorpay', 'Apple Pay', 'Google Pay'].map((payment) => (
                  <Badge key={payment} variant="outline" className="border-slate-600 text-slate-300 hover:border-[oklch(83.6861%_0.164422_84.428628_/_1)]">
                    {payment}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-slate-300">
                Secure Shopping Guaranteed
              </p>
              <div className="flex items-center justify-center md:justify-end space-x-1 mt-1">
                <Shield className="h-4 w-4 text-green-400" />
                <span className="text-xs text-green-400">256-bit SSL</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-slate-700 dark:bg-slate-300" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex flex-wrap justify-center md:justify-start space-x-6 text-sm text-slate-300 dark:text-gray-700">
            <a href="#" className="hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)] transition-colors dark:hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)]">Privacy Policy</a>
            <a href="#" className="hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)] transition-colors dark:hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)]">Terms of Service</a>
            <a href="#" className="hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)] transition-colors dark:hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)]">Cookie Policy</a>
            <a href="#" className="hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)] transition-colors dark:hover:text-[oklch(83.6861%_0.164422_84.428628_/_1)]">Accessibility</a>
          </div>
          <p className="text-sm text-slate-400 text-center md:text-right dark:text-gray-500">
            © {currentYear} {process.env.NEXT_PUBLIC_BRAND_NAME || 'VELASTÈ'}. All rights reserved.Made by-{'Rao Alok yadav'}
            <span className="text-red-400 dark:text-red-600">♥</span> Clothing Brand.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
