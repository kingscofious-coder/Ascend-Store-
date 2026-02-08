'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/navbar';
import SearchBar from '../../components/SearchBar';
import { ChevronRight, Grid, List, Star, Heart, ShoppingBag, X } from 'lucide-react';
import Footer from '../../components/Footer';



export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 3000 });
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productForModal, setProductForModal] = useState<any>(null);
  const [wishlist, setWishlist] = useState<number[]>([]);


  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  const isProductInWishlist = (productId: number) => {
    return wishlist.includes(productId);
  };

  // Popular Categories Data
  const popularCategories = [
    { name: 'iPhone (iOS)', items: 74, image: '/iphone 23.jpg' },
    { name: 'Android', items: 35, image: '/android.jpg' },
    { name: '5G Support', items: 12, image: '/5g support.jpg' },
    { name: 'Apple Tablets', items: 22, image: '/ipad 2029.jpg' },
    { name: 'Smartphone Chargers', items: 33, image: '/accessories.jpg' },
    { name: 'Gaming', items: 9, image: '/gamepad.jpg' },
    { name: 'Xiaomi', items: 52, image: '/xiaomi lite 25.jpg' },
    { name: 'Accessories', items: 29, image: '/accessories.jpg' },
    { name: 'Samsung Tablets', items: 26, image: '/samsung phone.jpg' },
    { name: 'eReader', items: 5, image: '/ipad 2029.jpg' },
  ];

  // Sidebar Categories
  const sidebarCategories = [
    { name: 'All Categories', count: null },
    { name: 'Cell Phones & Tablets', count: null, active: true },
    { name: 'All', count: null },
    { name: 'iPhone', count: null },
    { name: 'Samsung', count: null },
    { name: 'Xiaomi', count: null },
    { name: 'Asus', count: null },
    { name: 'Oppo', count: null },
    { name: 'Gaming Smartphone', count: null },
    { name: 'Ipad', count: null },
    { name: 'Window Tablets', count: null },
    { name: 'eReader', count: null },
    { name: 'Smartphone Chargers', count: null },
    { name: '5G Support Smartphone', count: null },
    { name: 'Smartphone Accessories', count: null },
    { name: 'Tablets Accessories', count: null },
    { name: 'Cell Phones', count: 3200 },
  ];

  // Brands
  const brands = [
    { name: 'uLoek', count: 24 },
    { name: 'Oppio', count: 6 },
    { name: 'Samsung', count: 47 },
    { name: 'Xiaomi', count: 130 },
    { name: 'Apple', count: 11 },
  ];

  // Products Data
  const products = [
    {
      id: 1,
      name: 'NZXT H9 Elite Gaming PC, Intel Core i9 / 32GB RAM / 1TB SSD / RTX 4080',
      brand: 'NZXT',
      price: 1729.00,
      originalPrice: 2119.00,
      discount: 199.00,
      rating: 4,
      reviews: 8,
      badge: 'SAVE $199.00',
      shipping: 'FREE SHIPPING',
      stock: 'Out of stock',
      image: '/PC case.jpg',
      colors: ['#000000']
    },
    {
      id: 2,
      name: 'Apple Watch Series 8 GPS + Cellular Stainless Steel Case with Milanese Loop',
      brand: 'Apple',
      price: 979.00,
      priceMax: 1259.00,
      rating: 0,
      reviews: 0,
      badge: 'PRE - ORDER',
      shipping: '$2.99 SHIPPING',
      stock: 'PRE - ORDER',
      image: '/pexels-regeci-29730990.jpg',
      colors: ['#000000', '#3b82f6']
    },
    {
      id: 3,
      name: 'iSmart 24V Charger',
      brand: 'iSmart',
      price: 99.00,
      originalPrice: 129.00,
      discount: 30.00,
      rating: 5,
      reviews: 0,
      badge: 'SAVE $30.00',
      shipping: '$2.99 SHIPPING',
      stock: 'Contact',
      image: '/accessories.jpg',
      colors: ['#ffffff']
    },
    {
      id: 4,
      name: 'Apple iPad Pro 12.9 inch M1 2023, 64GB + Wifi, GPS',
      brand: 'Apple',
      price: 659.00,
      originalPrice: 759.00,
      discount: 199.00,
      rating: 0,
      reviews: 152,
      badge: 'SAVE $199.00',
      shipping: 'FREE SHIPPING',
      stock: 'In stock',
      image: '/ipad 2029.jpg',
      colors: ['#1e40af', '#06b6d4', '#10b981']
    },
    {
      id: 5,
      name: 'iPhone 16 Pro Max 256GB, Natural Titanium',
      brand: 'Apple',
      price: 579.00,
      originalPrice: 659.00,
      rating: 4,
      reviews: 152,
      badge: 'SAVE $199.00',
      shipping: 'FREE SHIPPING',
      stock: 'In stock',
      image: '/iphone 16 1tb.jpg',
      colors: ['#000000', '#ffffff']
    },
    {
      id: 6,
      name: 'Apple iPad Pro 12.9 inch 2023 LTE + Wifi, GPS Cellular',
      brand: 'Apple',
      price: 979.00,
      priceMax: 1259.00,
      rating: 0,
      reviews: 0,
      badge: 'NEW',
      shipping: '$2.99 SHIPPING',
      stock: 'In stock',
      image: '/Iphone IPAD.jpg',
      colors: ['#3b82f6']
    },
    {
      id: 7,
      name: 'Samsung S25 Ultra 5G, 512GB, Titanium Gray',
      brand: 'Samsung',
      price: 659.00,
      rating: 5,
      reviews: 5,
      badge: 'NEW',
      shipping: 'FREE SHIPPING',
      stock: 'In stock',
      image: '/samsung phone.jpg',
      colors: ['#000000']
    },
    {
      id: 8,
      name: 'Xiaomi Redmi Note 6, 64GB',
      brand: 'Xiaomi',
      price: 1239.00,
      originalPrice: 2419.00,
      discount: 599.00,
      rating: 0,
      reviews: 8,
      badge: 'SAVE $599.00',
      shipping: 'FREE SHIPPING',
      stock: 'Contact',
      image: '/xiaomi lite 25.jpg',
      colors: ['#10b981', '#000000']
    },
  ];

  const colors = [
    { name: 'Black', hex: '#000000', count: 15 },
    { name: 'Blue', hex: '#3b82f6', count: 8 },
    { name: 'Green', hex: '#10b981', count: 12 },
    { name: 'Yellow', hex: '#fbbf24', count: 6 },
    { name: 'Purple', hex: '#8b5cf6', count: 9 },
    { name: 'Orange', hex: '#f97316', count: 4 },
    { name: 'Pink', hex: '#ec4899', count: 7 },
    { name: 'Cyan', hex: '#06b6d4', count: 10 },
  ];

  // Filter Logic
  const filteredProducts = products.filter(product => {
    // Price Filter
    if (product.price < priceRange.min || product.price > priceRange.max) {
      return false;
    }

    // Brand Filter
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
      return false;
    }

    // Color Filter
    if (selectedColors.length > 0) {
      const productColors = product.colors || [];
      const hasColor = selectedColors.some(color => productColors.includes(color));
      if (!hasColor) return false;
    }

    return true;
  });

  const toggleBrand = (brandName: string) => {
    setSelectedBrands(prev => prev.includes(brandName) ? prev.filter(b => b !== brandName) : [...prev, brandName]);
  };

  const toggleColor = (colorHex: string) => {
    setSelectedColors(prev => prev.includes(colorHex) ? prev.filter(c => c !== colorHex) : [...prev, colorHex]);
  };

  const handleAddToCart = (product: any) => {
    setProductForModal(product);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-white">
      <Navbar />

      <SearchBar />

      {/* Page Header */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6 py-10">
          <div className="flex flex-col gap-3">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
              <Link href="/" className="hover:text-red-600 transition-colors">Home</Link>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <Link href="/products" className="hover:text-red-600 transition-colors">Shop</Link>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <span className="text-red-600">Top Cell Phones & Tablets</span>
            </div>
            
            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
              TOP CELL PHONES & TABLETS
            </h1>
          </div>
        </div>
      </div>

      {/* Hero Banners */}
      <div className="bg-gray-50 py-8">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Banner - Headphones */}
            <div className="relative rounded-2xl overflow-hidden group cursor-pointer shadow-xl hover:shadow-2xl transition-all h-64">
              <div className="absolute inset-0">
                <img 
                  src="/pexels-danielbalarezo-11199906.jpg" 
                  alt="Noise Cancelling Headphone" 
                  className="w-full h-full object-cover transform scale-[2.0] transition-transform duration-700 group-hover:scale-[2.1] origin-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 h-full flex flex-col justify-center max-w-lg">
                <div className="text-red-500 font-bold tracking-widest text-[10px] mb-2 uppercase">New Arrival</div>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-2 leading-tight drop-shadow-lg">
                  Noise Cancelling<br />Headphone
                </h2>
                <p className="text-gray-200 text-[11px] mb-5 leading-relaxed drop-shadow-md max-w-xs">
                  Bose Over-Ear Headphone<br />
                  With Voice Assistant,<br />
                  Low-Latency Game Mode.
                </p>
                <button className="bg-white text-gray-900 px-5 py-2 rounded-full font-bold text-[11px] hover:bg-gray-100 transition-all hover:scale-105 w-fit shadow-lg hover:shadow-white/25">
                  BUY NOW
                </button>
              </div>
            </div>

            {/* Right Banner - Redmi Note 12 Pro+ 5g */}
            <div className="relative rounded-2xl overflow-hidden group cursor-pointer shadow-xl hover:shadow-2xl transition-all h-64">
              <div className="absolute inset-0">
                <img 
                  src="/xiaomi lite 25.jpg" 
                  alt="Redmi Note 12 Pro+" 
                  className="w-full h-full object-cover transform scale-[1.0] transition-transform duration-700 group-hover:scale-[1.1] origin-center"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 h-full flex flex-col justify-center items-end text-right max-w-lg ml-auto">
                <div className="text-red-500 font-bold tracking-widest text-[10px] mb-2 uppercase">Top Seller</div>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-2 leading-tight drop-shadow-lg">
                  Redmi Note 12<br />Pro+ 5G
                </h2>
                <p className="text-gray-200 text-[11px] mb-5 leading-relaxed drop-shadow-md max-w-xs">
                  Rise to the challenge with next-gen performance and a stunning display.
                </p>
                <button className="bg-white text-gray-900 px-5 py-2 rounded-full font-bold text-[11px] hover:bg-gray-100 transition-all hover:scale-105 w-fit shadow-lg hover:shadow-white/25">
                  SHOP NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Categories Section */}
      <div className="bg-white py-12 border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">POPULAR CATEGORIES</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {popularCategories.map((category, index) => (
              <div
                key={index}
                className="group bg-white border border-gray-200 rounded-xl p-3 hover:border-red-500 hover:shadow-lg transition-all cursor-pointer text-center"
              >
                <div className="w-8 h-8 mx-auto mb-2 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-red-50 transition-colors overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-bold text-gray-900 mb-0.5 text-xs group-hover:text-red-500 transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-500">{category.items} Items</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Shop Content */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              
              {/* Categories */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3 text-xs uppercase tracking-wider">CATEGORIES</h3>
                <ul className="space-y-2">
                  {sidebarCategories.map((cat, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className={`text-sm flex items-center justify-between ${
                          cat.active
                            ? 'text-red-500 font-semibold'
                            : 'text-gray-700 hover:text-red-500'
                        } transition-colors`}
                      >
                        {cat.name}
                        {cat.count && <span className="text-gray-400">{cat.count}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Filter */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider">By Price</h3>
                  <button 
                    onClick={() => {
                      setPriceRange({ min: 0, max: 3000 });
                      setSelectedBrands([]);
                      setSelectedColors([]);
                    }}
                    className="text-xs text-red-500 hover:text-red-600 font-semibold"
                  >
                    Reset All
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className="text-xs text-gray-500 block mb-1">Min: $45.00</label>
                      <input
                        type="number"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange({ ...priceRange, min: parseFloat(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-gray-500 block mb-1">Max: $1200.00</label>
                      <input
                        type="number"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange({ ...priceRange, max: parseFloat(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3000"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange({ ...priceRange, max: parseFloat(e.target.value) })}
                    className="w-full accent-red-500 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Brands Filter */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3 text-xs uppercase tracking-wider">By Brands</h3>
                <div className="space-y-3">
                  {brands.map((brand, index) => (
                    <label key={index} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand.name)}
                        onChange={() => toggleBrand(brand.name)}
                        className="w-4 h-4 text-red-500 border-gray-300 rounded focus:ring-red-500 accent-red-500"
                      />
                      <span className="text-sm text-gray-700 group-hover:text-red-500 transition-colors flex-1">
                        {brand.name}
                      </span>
                      <span className="text-xs text-gray-400">({brand.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3 text-xs uppercase tracking-wider">By Color</h3>
                <div className="grid grid-cols-4 gap-3">
                  {colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => toggleColor(color.hex)}
                      className={`relative w-6 h-6 rounded-full border-2 ${selectedColors.includes(color.hex) ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-200'} hover:border-red-500 transition-all group`}
                      style={{ backgroundColor: color.hex }}
                      title={`${color.name} (${color.count})`}
                    >
                      <div className="absolute -top-1 -right-1 bg-white border border-gray-300 text-gray-600 text-[7px] rounded-full w-2.5 h-2.5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                        {color.count}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Featured Product */}
              <div className="rounded-2xl p-4 text-white relative overflow-hidden group cursor-pointer shadow-lg h-[340px] flex flex-col justify-end">
                <img 
                  src="/_Check more at https___tr_ee_SamsungGalaxyS25Ultra_.jpg" 
                  alt="Samsung Galaxy S24 Ultra" 
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                <div className="relative z-10 text-center">
                  <div className="inline-block bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full mb-2 tracking-wider">
                    HOT DEAL
                  </div>
                  <h3 className="font-bold text-lg leading-tight drop-shadow-md">
                    Samsung Galaxy<br />S24 Ultra
                  </h3>
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-300 font-medium mt-1">
                    <span>5G</span>
                    <span>•</span>
                    <span>AI Camera</span>
                  </div>
                  <div className="text-2xl font-black text-white mt-2 drop-shadow-lg">$1,299</div>
                  
                  <div className="flex gap-1 justify-center my-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <button className="w-full bg-white text-black py-2.5 rounded-lg font-bold text-xs hover:bg-gray-200 transition-all transform hover:-translate-y-0.5 shadow-lg">
                    Shop Now
                  </button>
                </div>
              </div>
            </div>

            {/* Products Area */}
            <div className="lg:col-span-3">
              
              {/* Toolbar */}
              <div className="bg-white rounded-xl p-4 mb-6 flex items-center justify-between flex-wrap gap-4 shadow-sm border border-gray-100">
                <div className="text-sm text-gray-600">
                  Showing <span className="font-semibold text-gray-900">{filteredProducts.length}</span> results
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Show:</span>
                    <div className="flex gap-1">
                      <button className="px-3 py-1 bg-gray-100 rounded text-sm font-semibold text-gray-900">24</button>
                      <button className="px-3 py-1 hover:bg-gray-100 rounded text-sm text-gray-600">48</button>
                      <button className="px-3 py-1 hover:bg-gray-100 rounded text-sm text-gray-600">72</button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Sort by:</span>
                    <select className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-red-500 bg-white">
                      <option>Default</option>
                      <option>Price: Low to High</option>
                      <option>Price: High to Low</option>
                      <option>Newest</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-1 border-l border-gray-200 pl-4">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:bg-gray-100'}`}
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:bg-gray-100'}`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              <div className={`grid ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' : 'grid-cols-1'} gap-4`}>
                {filteredProducts.map((product) => (
                  <Link href={`/single-product?id=${product.id}`} key={product.id} className="block">
                  <div
                    className={`group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-gray-300 transition-all cursor-pointer ${viewMode === 'list' ? 'flex' : ''}`}
                  >
                    {/* Badge */}
                    <div className="relative">
                      {product.discount ? (
                        <div className="absolute top-3 left-3 z-10">
                          <div className="bg-red-500 text-white px-3 py-1.5 rounded-lg font-bold text-xs shadow-sm">
                            {product.badge}
                          </div>
                        </div>
                      ) : product.badge === 'NEW' || product.badge === 'PRE - ORDER' ? (
                        <div className="absolute top-3 left-3 z-10">
                          <div className="bg-gray-900 text-white px-3 py-1.5 rounded-lg font-bold text-xs shadow-sm">
                            {product.badge}
                          </div>
                        </div>
                      ) : null}

                      {/* Wishlist Button */}
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                        className={`absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center hover:bg-white transition-all shadow-sm opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 duration-300 ${isProductInWishlist(product.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                      >
                        <Heart className="w-4 h-4" fill={isProductInWishlist(product.id) ? 'currentColor' : 'none'} />
                      </button>

                      {/* Product Image */}
                      <div className={`relative bg-gray-50 overflow-hidden ${viewMode === 'list' ? 'w-48 h-full' : 'aspect-square'}`}>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                        />
                        {/* Hover action buttons for grid view */}
                        {viewMode === 'grid' && (
                          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 bg-gradient-to-t from-white/90 to-transparent pt-8">
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                              className="w-full bg-gray-900 text-white py-2.5 rounded-lg font-bold text-xs shadow-lg hover:bg-red-500 transition-colors flex items-center justify-center gap-2"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                              Shop Now
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-3 flex flex-col justify-between flex-1">
                      <div className="space-y-2">
                        {product.reviews > 0 && (
                          <div className="flex items-center gap-1">
                            <div className="flex text-yellow-400">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3 h-3 ${i < product.rating ? 'fill-current' : 'text-gray-300'}`} />
                              ))}
                            </div>
                            <span className="text-xs text-gray-500">({product.reviews})</span>
                          </div>
                        )}

                        <h3 className="text-xs font-bold text-gray-900 line-clamp-2 leading-relaxed group-hover:text-red-600 transition-colors min-h-[32px]">
                          {product.name}
                        </h3>

                        {/* Price */}
                        <div className="flex items-baseline gap-2">
                          {product.priceMax ? (
                            <span className="text-base font-bold text-gray-900">
                              ${product.price.toFixed(2)} - ${product.priceMax.toFixed(2)}
                            </span>
                          ) : (
                            <>
                              <span className="text-sm font-bold text-red-600">
                                ${product.price.toFixed(2)}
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

                      <div className="mt-2 space-y-2">
                        {/* Shipping */}
                        {product.shipping && (
                          <div className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded inline-block uppercase tracking-wide">
                            {product.shipping}
                          </div>
                        )}

                        {/* Stock & Colors */}
                        <div className="flex items-center justify-between pt-1.5 border-t border-gray-100">
                          <div className={`text-xs font-semibold flex items-center gap-1.5 ${
                            product.stock === 'In stock' ? 'text-green-600' : 'text-gray-500'
                          }`}>
                            {product.stock === 'In stock' && <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />}
                            {product.stock}
                          </div>

                          {product.colors.length > 0 && (
                            <div className="flex gap-1">
                              {product.colors.map((color, i) => (
                                <div
                                  key={i}
                                  className="w-3 h-3 rounded-full border border-gray-200 shadow-sm"
                                  style={{ backgroundColor: color }}
                                />
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Add to cart button for list view */}
                        {viewMode === 'list' && (
                          <div className="mt-4">
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                              className="w-full bg-gray-900 text-white py-2.5 rounded-lg font-bold text-xs shadow-lg hover:bg-red-500 transition-colors flex items-center justify-center gap-2"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                              Shop Now
                            </button>
                          </div>
                        )}

                      </div>
                    </div>
                  </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-8 flex items-center justify-center gap-1">
                <button className="w-8 h-8 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 hover:text-red-500 transition-colors flex items-center justify-center">
                  &lt;
                </button>
                <button className="w-8 h-8 bg-red-500 text-white rounded-lg text-xs font-bold shadow-md shadow-red-500/30">1</button>
                <button className="w-8 h-8 border border-gray-300 rounded-lg text-xs hover:bg-gray-50 hover:text-red-500 transition-colors">2</button>
                <button className="w-8 h-8 border border-gray-300 rounded-lg text-xs hover:bg-gray-50 hover:text-red-500 transition-colors">...</button>
                <button className="w-8 h-8 border border-gray-300 rounded-lg text-xs hover:bg-gray-50 hover:text-red-500 transition-colors">157</button>
                <button className="w-8 h-8 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 hover:text-red-500 transition-colors flex items-center justify-center">
                  &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add to Cart Modal */}
      {isModalOpen && productForModal && (
        <div 
          className="fixed inset-0 z-[999] flex items-center justify-center p-4"
          style={{ animation: 'fadeIn 0.3s ease-out forwards' }}
        >
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />
          <div 
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md m-4"
            style={{ animation: 'scaleIn 0.3s ease-out forwards' }}
          >
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors z-10"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
            <div className="p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center border-4 border-green-200">
                <ShoppingBag className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Successfully Added to Cart!</h3>
              <div className="flex items-center gap-4 my-4 bg-gray-50 p-3 rounded-lg border border-gray-200">
                <img src={productForModal.image} alt={productForModal.name} className="w-16 h-16 object-cover rounded-md" />
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-800">{productForModal.name}</p>
                  <p className="text-sm text-red-600 font-bold">${productForModal.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setIsModalOpen(false)} className="flex-1 bg-gray-100 text-gray-800 py-2.5 rounded-lg font-semibold text-sm hover:bg-gray-200 transition-colors">Continue Shopping</button>
                <button className="flex-1 bg-gray-900 text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-red-600 transition-colors">View Cart</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}