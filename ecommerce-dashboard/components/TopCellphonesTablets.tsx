'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  reviews: number;
  price?: number;
  originalPrice?: number;
  priceRange?: { min: number; max: number };
  discount?: number;
  badge?: string;
  shipping?: string;
  stockStatus: string;
  stockColor: string;
  colors?: string[];
  image: string;
}

interface Category {
  name: string;
  items: string;
  icon: string;
}

export default function TopCellphonesTablets() {
  const categories: Category[] = [
    { name: 'iPhone (iOS)', items: '76 Items', icon: 'phone' },
    { name: 'Android', items: '25 Items', icon: 'android' },
    { name: '5G Support', items: '12 Items', icon: '5g' },
    { name: 'Gaming', items: '6 Items', icon: 'game' },
    { name: 'Xiaomi', items: '25 Items', icon: 'xiaomi' },
    { name: 'Accessories', items: '93 Items', icon: 'accessories' },
  ];

  const products: Product[] = [
    {
      id: 1,
      name: 'Apple iPhone 16 Pro Max 256GB, Natural Titanium',
      reviews: 152,
      price: 1199.00,
      originalPrice: 1299.00,
      discount: 100.00,
      badge: 'SAVE $100.00',
      shipping: 'FREE SHIPPING',
      stockStatus: 'In stock',
      stockColor: 'green',
      image: '/iphone 16 1tb.jpg'
    },
    {
      id: 2,
      name: 'Apple iPad Pro 13 (M4) Wi-Fi + Cellular, 256GB',
      reviews: 0,
      priceRange: { min: 1299.00, max: 1499.00 },
      badge: 'NEW',
      shipping: '$2.99 SHIPPING',
      stockStatus: 'In stock',
      stockColor: 'green',
      image: '/Iphone IPAD.jpg'
    },
    {
      id: 3,
      name: 'Google Pixel Tablet 2 256GB, Porcelain',
      reviews: 0,
      price: 499.00,
      shipping: 'FREE SHIPPING',
      badge: 'FREE GIFT',
      stockStatus: 'In stock',
      stockColor: 'green',
      colors: ['#1e40af', '#06b6d4', '#10b981'],
      image: '/shopping.webp'
    },
    {
      id: 4,
      name: 'Xiaomi 15 Ultra 5G, 512GB, Black',
      reviews: 9,
      price: 1099.00,
      originalPrice: 1199.00,
      discount: 100.00,
      badge: 'SAVE $100.00',
      shipping: 'FREE SHIPPING',
      stockStatus: 'Contact',
      stockColor: 'gray',
      image: '/xiaomi ultra.webp'
    },
    {
      id: 5,
      name: 'Samsung Galaxy S25 Ultra 5G, 1TB, Titanium Gray',
      reviews: 48,
      price: 1499.00,
      shipping: 'FREE SHIPPING',
      stockStatus: 'Contact',
      stockColor: 'gray',
      colors: ['#06b6d4', '#3b82f6'],
      image: '/s25 samsung.jpg'
    }
  ];

  return (
    <div className="bg-white py-12 px-6 mt-12 rounded-2xl shadow-sm border border-gray-100">
      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            TOP CELLPHONES & TABLETS
          </h2>
          <button className="text-sm text-gray-600 hover:text-red-500 font-medium transition-colors">
            View All
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Left Hero Card */}
          <div className="lg:col-span-1">
            <div className="relative rounded-2xl p-6 h-full min-h-[340px] overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow">
              <div className="absolute inset-0">
                <img 
                  src="/Iphone.jpg" 
                  alt="iPhone 14 Pro Max" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    IPHONE 14<br />PRO MAX
                  </h3>
                  <p className="text-sm text-white/90 mb-6">
                    Rise to the challenge
                  </p>
                  <button className="bg-white text-black px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-gray-100 transition-all hover:scale-105">
                    SHOP NOW
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Categories Grid */}
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className="group bg-white border border-gray-200 rounded-xl p-4 hover:border-red-500 hover:shadow-lg transition-all cursor-pointer text-center"
                >
                  {/* Category Icon Placeholder */}
                  <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-red-50 transition-colors">
                    {index === 0 && (
                      <img 
                        src="/iphone 23.jpg" 
                        alt={category.name} 
                        className="w-full h-full object-cover rounded-lg"
                      />
                    )}
                    {index === 1 && (
                      <img 
                        src="/android.jpg" 
                        alt={category.name} 
                        className="w-full h-full object-cover rounded-lg"
                      />
                    )}
                    {index === 2 && (
                      <img 
                        src="/5g support.jpg" 
                        alt={category.name} 
                        className="w-full h-full object-cover rounded-lg"
                      />
                    )}
                    {index === 3 && (
                      <img 
                        src="/gamepad.jpg" 
                        alt={category.name} 
                        className="w-full h-full object-cover rounded-lg"
                      />
                    )}
                    {index === 4 && (
                      <img 
                        src="/xiaomi lite 25.jpg" 
                        alt={category.name} 
                        className="w-full h-full object-cover rounded-lg"
                      />
                    )}
                    {index === 5 && (
                      <img 
                        src="/accessories.jpg" 
                        alt={category.name} 
                        className="w-full h-full object-cover rounded-lg"
                      />
                    )}
                  </div>
                  <div className="text-xs font-bold text-gray-900 mb-1 group-hover:text-red-500 transition-colors">
                    {category.name}
                  </div>
                  <div className="text-xs text-gray-500">
                    {category.items}
                  </div>
                </div>
              ))}
            </div>

            {/* Products Scroll Area */}
            <div className="relative">
              {/* Products Grid */}
              <div className="overflow-hidden group">
                <div className="flex gap-6 pb-4 group-hover:[animation-play-state:paused]" style={{ animation: 'scroll 40s linear infinite' }}>
                  {[...products, ...products].map((product, index) => (
                  <div
                    key={`${product.id}-${index}`}
                    className="group rounded-xl overflow-hidden hover:shadow-xl transition-all cursor-pointer relative flex flex-col w-60 h-80 flex-shrink-0 bg-gray-900 border-none shadow-lg"
                  >
                    {/* Background Image */}
                      <div className="absolute inset-0 z-0">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                      </div>

                    {/* Discount Badge */}
                    {product.discount && (
                      <div className="absolute top-3 left-3 z-10">
                        <div className="bg-red-500 text-white px-2 py-1 rounded-md font-bold text-xs">
                          {product.badge}
                        </div>
                      </div>
                    )}

                    {/* New/Gift Badge */}
                    {product.badge && !product.discount && (
                      <div className="absolute top-3 left-3 z-10">
                        <div className="bg-gray-900 text-white px-2 py-1 rounded-md font-bold text-xs">
                          {product.badge}
                        </div>
                      </div>
                    )}

                    {/* Product Info */}
                    <div className="p-4 space-y-2 relative z-10 mt-auto">
                      {/* Reviews */}
                      {product.reviews > 0 && (
                        <div className="text-xs text-white/80 mb-1">
                          ({product.reviews})
                        </div>
                      )}

                      {/* Product Name */}
                      <h3 className="font-bold leading-tight text-base text-white mb-2 drop-shadow-md tracking-wide">
                        {product.name}
                      </h3>

                      {/* Price */}
                      <div className="flex items-baseline gap-2 flex-wrap">
                        {product.priceRange ? (
                          <span className="font-bold text-base text-white/90 drop-shadow-md">
                            ${product.priceRange.min.toFixed(2)} - ${product.priceRange.max.toFixed(2)}
                          </span>
                        ) : (
                          <>
                            <span className="font-bold text-xl text-white drop-shadow-md">
                              ${product.price?.toFixed(2)}
                            </span>
                            {product.originalPrice && (
                              <span className="text-sm text-gray-400 line-through">
                                ${product.originalPrice.toFixed(2)}
                              </span>
                            )}
                          </>
                        )}
                      </div>

                      {/* Shipping Badge */}
                      {product.shipping && (
                        <div className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded inline-block">
                          {product.shipping}
                        </div>
                      )}

                      {/* Stock Status */}
                      <div className="text-xs font-semibold pt-1 text-gray-300">
                        {product.stockStatus === 'In stock' && (
                          <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 bg-green-500 rounded-full" />
                            {product.stockStatus}
                          </div>
                        )}
                        {product.stockStatus === 'Contact' && (
                          <div>{product.stockStatus}</div>
                        )}
                      </div>

                      {/* Color Options */}
                      {product.colors && (
                        <div className="flex gap-1.5 pt-1">
                          {product.colors.map((color, i) => (
                            <div
                              key={i}
                              className="w-5 h-5 rounded-full border-2 border-gray-300"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}