'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface RecentProduct {
  id: number;
  name: string;
  reviews: number;
  price?: number;
  originalPrice?: number;
  badge?: string;
  discount?: number;
  priceRange?: { min: number; max: number };
  image: string;
}

export default function PromoBannersAndRecent() {
  const recentProducts: RecentProduct[] = [
    {
      id: 1,
      name: 'Apple Watch Series 9 GPS 41mm Starlight Aluminum Case',
      reviews: 152,
      price: 399.00,
      badge: 'NEW',
      image: '/pexels-regeci-29730990.jpg'
    },
    {
      id: 2,
      name: 'MacBook Air 15-inch M2 Chip 8GB Memory 256GB SSD',
      reviews: 0,
      price: 1299.00,
      badge: 'NEW',
      image: '/macbook m2.jpg'
    },
    {
      id: 3,
      name: 'iPad Pro 12.9-inch Wi-Fi 256GB Space Gray',
      reviews: 0,
      priceRange: { min: 1099.00, max: 1299.00 },
      image: '/ipad 2029.jpg'
    },
    {
      id: 4,
      name: 'Samsung Galaxy S24 Ultra 512GB Titanium Black',
      reviews: 152,
      price: 1299.00,
      originalPrice: 1419.00,
      discount: 120.00,
      badge: 'SAVE $120.00',
      image: '/samsung phone.jpg'
    }
  ];

  return (
    <div className="bg-gray-50 py-8">
      <div className="max-w-[1400px] mx-auto px-4 space-y-8">
        
        {/* Promotional Banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* PlayStation Banner */}
          <div className="relative bg-gray-900 rounded-2xl p-6 overflow-hidden group cursor-pointer hover:shadow-2xl transition-all h-64">
            <div className="absolute inset-0">
              <img 
                src="/gamepad.jpg" 
                alt="PlayStation 5" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
            </div>

            <div className="relative z-10 max-w-xs h-full flex flex-col justify-center">
              <div className="text-blue-400 font-bold tracking-wider text-sm mb-2">PLAYSTATION 5</div>
              <h2 className="text-4xl font-bold text-white mb-4">
                DualSense<br/>Wireless
              </h2>
              <p className="text-gray-300 mb-6 text-sm">Heighten Your Senses™</p>
              <button className="bg-white text-black px-6 py-3 rounded-full font-bold text-sm w-fit hover:bg-gray-100 transition-colors">
                SHOP NOW
              </button>
            </div>
          </div>

          {/* iPhone Banner */}
          <div className="relative bg-white rounded-2xl p-6 overflow-hidden group cursor-pointer hover:shadow-2xl transition-all h-64 border border-gray-100">
            <div className="absolute inset-0">
              <img 
                src="/Iphone.jpg" 
                alt="iPhone 15 Pro" 
                className="w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
            </div>

            <div className="relative z-10 max-w-xs h-full flex flex-col justify-center">
              <div className="text-gray-900 font-bold tracking-wider text-sm mb-2">NEW ARRIVAL</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                iPhone 15<br/>Pro Max
              </h2>
              <p className="text-gray-600 mb-6 text-sm">Titanium. So strong. So light. So Pro.</p>
              <button className="bg-gray-900 text-white px-6 py-3 rounded-full font-bold text-sm w-fit hover:bg-gray-800 transition-colors">
                BUY NOW
              </button>
            </div>
          </div>
        </div>

        {/* Recently Viewed Section */}
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              YOUR RECENTLY VIEWED
            </h2>
            <div className="flex items-center gap-4">
              <button className="text-sm text-gray-600 hover:text-red-500 font-medium transition-colors">
                View All
              </button>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-gray-400 hover:bg-gray-50 transition-all">
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-gray-400 hover:bg-gray-50 transition-all">
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {recentProducts.map((product, index) => (
              <div
                key={product.id}
                className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-gray-300 transition-all cursor-pointer"
              >
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-3 left-3 z-10">
                    <div className={`${
                      product.discount 
                        ? 'bg-red-500' 
                        : 'bg-gray-900'
                    } text-white px-3 py-1.5 rounded-lg font-bold text-xs`}>
                      {product.badge}
                    </div>
                  </div>
                )}

                {/* Product Image */}
                <div className="relative bg-gray-50 aspect-square overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                </div>

                {/* Product Info */}
                <div className="p-3 space-y-2">
                  {/* Reviews */}
                  {product.reviews > 0 && (
                    <div className="text-xs text-gray-500">
                      ({product.reviews})
                    </div>
                  )}

                  {/* Product Name */}
                  <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 min-h-[40px] leading-tight">
                    {product.name}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 flex-wrap">
                    {product.priceRange ? (
                      <span className="text-base font-bold text-gray-900">
                        ${product.priceRange.min.toFixed(2)} - ${product.priceRange.max.toFixed(2)}
                      </span>
                    ) : (
                      <>
                        <span className="text-base font-bold text-red-600">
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}