'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  reviews: number;
  price: number;
  originalPrice?: number;
  discount?: number;
  badge?: string;
  shipping?: string;
  stockStatus: string;
  stockColor: string;
  colors?: string[];
  image?: string;
}

interface Category {
  name: string;
  items: string;
  image: string;
}

export default function BestLaptopsComputers() {
  const categories: Category[] = [
    { name: 'Macbook', items: '74 Items', image: '/macbook m2.jpg' },
    { name: 'Gaming PC', items: '8 Items', image: '/pexels-bertellifotografia-19012047.jpg' },
    { name: 'Laptop Office', items: '23 Items', image: '/pexels-altman-12882906.jpg' },
    { name: 'Laptop 15"', items: '53 Items', image: '/macbook m2.jpg' },
    { name: 'M1 2023', items: '17 Items', image: '/pexels-altman-12882906.jpg' },
    { name: 'Secondhand', items: '16 Items', image: '/pexels-bertellifotografia-19012047.jpg' },
  ];

  const products: Product[] = [
    {
      id: 1,
      name: 'Pineapple Macbook Pro 2022 M1 / 512 GB',
      reviews: 152,
      price: 579.00,
      badge: 'NEW',
      shipping: 'FREE SHIPPING',
      stockStatus: 'In stock',
      stockColor: 'green',
      image: '/macbook light.jpg'
    },
    {
      id: 2,
      name: 'CEO Bluetooth Speaker',
      reviews: 0,
      price: 979.00,
      shipping: 'FREE SHIPPING',
      stockStatus: 'In stock',
      stockColor: 'green',
      colors: ['#D4C5B9', '#2C2C2C'],
      image: '/Speaker.jpg'
    },
    {
      id: 3,
      name: 'Gigaby Customs Case, i7/ 16GB / SSD 256GB',
      reviews: 5,
      price: 1259.00,
      shipping: 'FREE SHIPPING',
      badge: 'FREE GIFT',
      stockStatus: 'In stock',
      stockColor: 'green',
      image: '/PC case.jpg'
    },
    {
      id: 4,
      name: 'BEOS PC Gaming Case',
      reviews: 9,
      price: 1239.00,
      originalPrice: 1419.00,
      discount: 450.00,
      badge: 'SAVE $450.00',
      shipping: '$2.98 SHIPPING',
      stockStatus: 'Contact',
      stockColor: 'gray',
      image: '/PC gaming.jpg'
    },
    {
      id: 5,
      name: 'aMac All-in-one Computer M1',
      reviews: 8,
      price: 1729.00,
      shipping: 'FREE SHIPPING',
      stockStatus: 'Contact',
      stockColor: 'gray',
      image: '/Macbook Egde.jpg'
    }
  ];

  return (
    <div className="bg-gray-50 py-12 px-4">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            BEST LAPTOPS & COMPUTERS
          </h2>
          <button className="text-sm text-gray-600 hover:text-red-500 font-medium transition-colors">
            View All
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Left Hero Card */}
          <div className="lg:col-span-1">
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 h-full min-h-[340px] overflow-hidden group cursor-pointer hover:shadow-2xl transition-shadow">
               <div className="absolute inset-0">
                <img 
                  src="/macbook m2.jpg" 
                  alt="Mobok 2 Superchard" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              </div>
              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end space-y-3">
                <h3 className="text-3xl font-bold text-white leading-tight">
                  Mobok 2<br />Superchard<br />By M2
                </h3>
                <p className="text-gray-300 text-sm">
                  Start from <span className="text-red-400 font-bold">$1199</span>
                </p>
              </div>
               <div className="absolute right-0 bottom-0 w-72 h-48 transform group-hover:scale-110 transition-transform duration-500">
                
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
                  {/* Category Icon */}
                  <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-red-50 transition-colors overflow-hidden">
                    <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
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
              {/* Scroll Arrows */}
              <button className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all">
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all">
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>

              {/* Products Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {products.map((product, index) => (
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
                        } text-white px-2 py-1 rounded-md font-bold text-xs`}>
                          {product.badge}
                        </div>
                      </div>
                    )}

                    {/* Product Image */}
                    <div className="relative bg-gray-50 aspect-square overflow-hidden">
                        {product.image && (
                          <img
                            src={product.image}
                            alt={product.name}
                            className={`w-full h-full transition-transform duration-500 group-hover:scale-110 ${
                              index <= 4 ? 'object-cover' : 'object-contain p-4'
                            }`}
                          />
                        )}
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
                        <span className="text-base font-bold text-red-600">
                          ${product.price.toFixed(2)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      {/* Shipping Badge */}
                      {product.shipping && (
                        <div className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded inline-block">
                          {product.shipping}
                        </div>
                      )}

                      {/* Stock Status */}
                      <div className={`text-xs font-semibold pt-1 ${
                        product.stockColor === 'green' ? 'text-green-600' : 'text-gray-600'
                      }`}>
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
  );
}