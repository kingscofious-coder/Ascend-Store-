'use client';

import { useState, useEffect } from 'react';
import { ArrowRight, Eye, Heart, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Navbar from '../components/navbar';
import HeroSection from '../components/HeroSection';
import SmartWatchCard from '../components/SmartWatchCard';
import SonyCard from '../components/SonyCard';
import LogitechCard from '../components/LogitechCard';
import SearchBar from '../components/SearchBar';
import Sidebar from '../components/Sidebar';
import LoadingScreen from '../components/LoadingScreen';
import BrandNewPromos from '../components/BrandNewPromos';
import TopCellphonesTablets from '../components/TopCellphonesTablets';
import BestLaptopsComputers from '../components/BestLaptopsComputers';
import CategorySections from '../components/CategorySections';
import PromoBannersAndRecent from '../components/PromoBannersAndRecent';
import Footer from '../components/Footer';


interface Product {
  id: number;
  name: string;
  price?: number;
  priceRange?: { min: number; max: number };
  reviews: number;
  badges?: string[];
  stockStatus: string;
  stockColor: string;
  originalPrice?: number;
  discount?: number;
  shipping?: string;
  colors?: string[];
  image?: string;
}

export default function Home() {
  const [loadingPhase, setLoadingPhase] = useState(0); // 0: Cinematic, 1: Skeleton, 2: Content
  const [isVisible, setIsVisible] = useState(false);
  const [currentDeal] = useState({
    id: 1,
    name: 'Xioma Redmi Note 11 Pro 256GB 2023, Black Smartphone',
    price: 569.00,
    originalPrice: 759.00,
    discount: 199.00,
    specs: [
      '6.67" FHD+ AMOLED DotDisplay, 120Hz Refresh Rate',
      '108MP Pro-grade Main Camera',
      '5000mAh Battery, 67W Turbo Charging',
      'MediaTek Helio G96 Processor',
      '8GB RAM + 256GB Storage'
    ],
    badges: ['FREE SHIPPING', 'FREE GIFT'],
    sold: 26,
    total: 75,
  });
  const progress = (currentDeal.sold / currentDeal.total) * 100;
  const [activeTab, setActiveTab] = useState('best-seller');

  const products: Product[] = [
    {
      id: 2,
      name: 'Apple Watch Series 8 GPS + Cellular Stainless Steel Case with Milanese Loop',
      priceRange: { min: 979.00, max: 1259.00 },
      reviews: 0,
      badges: ['PRE - ORDER'],
      stockStatus: 'PRE - ORDER',
      stockColor: 'blue',
      image: '/pexels-regeci-29730990.jpg',
      colors: ['#000000', '#3b82f6']
    },
    {
      id: 5,
      name: 'iPhone 16 Pro Max 256GB, Natural Titanium',
      price: 579.00,
      originalPrice: 659.00,
      discount: 199.00,
      reviews: 152,
      badges: ['SAVE $199.00'],
      stockStatus: 'In stock',
      stockColor: 'green',
      image: '/iphone 16 1tb.jpg',
      colors: ['#000000', '#ffffff']
    },
    {
      id: 7,
      name: 'Samsung S25 Ultra 5G, 512GB, Titanium Gray',
      price: 659.00,
      reviews: 5,
      badges: ['NEW'],
      stockStatus: 'In stock',
      stockColor: 'green',
      image: '/samsung phone.jpg',
      colors: ['#000000']
    },
    {
      id: 4,
      name: 'Apple iPad Pro 12.9 inch M1 2023, 64GB + Wifi, GPS',
      price: 659.00,
      originalPrice: 759.00,
      discount: 100.00,
      reviews: 152,
      badges: ['SAVE $199.00'],
      stockStatus: 'In stock',
      stockColor: 'green',
      image: '/ipad 2029.jpg',
      colors: ['#1e40af', '#06b6d4', '#10b981']
    },
    {
      id: 8,
      name: 'Xiaomi Redmi Note 6, 64GB',
      price: 1239.00,
      originalPrice: 2419.00,
      discount: 599.00,
      reviews: 8,
      badges: ['SAVE $599.00'],
      stockStatus: 'Contact',
      stockColor: 'gray',
      image: '/xiaomi lite 25.jpg',
      colors: ['#10b981', '#000000']
    }
  ];

  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (productId: number) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const isProductInWishlist = (productId: number) => {
    return wishlist.includes(productId);
  };



  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingPhase(2);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loadingPhase === 2) {
      // A short delay to allow the loading screen to fade out before the content fades in
      const visibilityTimer = setTimeout(() => {
        setIsVisible(true);
      }, 100); 
      return () => clearTimeout(visibilityTimer);
    }
  }, [loadingPhase]);

  if (loadingPhase < 2) {
    return (
      <div className="min-h-screen bg-gray-50 relative">
        <LoadingScreen />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-50 transition-opacity duration-1000 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Header */}
      <Navbar />

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-red-500 via-red-600 to-red-500">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-center justify-center gap-12 py-2.5 text-white text-xs font-medium tracking-wide">
            <span>FREE SHIPPING OVER $100</span>
            <span>30 DAYS MONEY BACK</span>
            <span>100% SECURE PAYMENT</span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <SearchBar />

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <main className="flex-1 space-y-8">
            {/* Hero Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Hero Banner - Headphones */}
              <div className="col-span-1 lg:col-span-2 space-y-6">
                <HeroSection />
                <LogitechCard />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-6 h-full">
                {/* Smart Watch Card */}
                <SmartWatchCard />
                <div className="flex-1">
                  <SonyCard />
                </div>
              </div>
            </div>

            {/* Bottom Products Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Top Categories */}
              <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900 text-lg">TOP CATEGORIES</h3>
                  <a href="#" className="text-xs text-red-500 hover:text-red-600 font-semibold flex items-center gap-1">
                    View All <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'Laptop', image: '/pexels-altman-12882906.jpg' },
                    { name: 'PC Gaming', image: '/pexels-bertellifotografia-19012047.jpg' },
                    { name: 'Headphone', image: '/pexels-mario-mota-235376087-14935011.jpg' },
                    { name: 'Monitor', image: '/pexels-xexusdesigner-777001.jpg' },
                  ].map((category, index) => (
                    <div key={index} className="text-center group cursor-pointer">
                      <div className="w-12 h-12 bg-gray-50 rounded-2xl mx-auto mb-2 flex items-center justify-center overflow-hidden group-hover:shadow-lg group-hover:scale-110 transition-all border border-gray-200">
                        <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-xs text-gray-700 font-medium group-hover:text-red-500 transition-colors">{category.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Brands */}
              <div className="lg:col-span-2 bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900 text-lg">FEATURED BRANDS</h3>
                  <a href="#" className="text-xs text-red-500 hover:text-red-600 font-semibold">View All</a>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { name: 'Apple', logo: '/Apple-Logo.png' },
                    { name: 'Samsung', logo: '/Font-Samsung-Logo.jpg' },
                    { name: 'Sony', logo: '/Sony-Logo.jpg' },
                    { name: 'Xiaomi', logo: '/images.jpg' },
                    { name: 'Canon', logo: '/canon.png' },
                    { name: 'Bose', logo: '/bose logo.png' },
                    { name: 'JBL', logo: '/JBL.png' },
                    { name: 'GoPro', logo: '/GOPRO.png' },
                    { name: 'LG', logo: '/LG.png' },
                    { name: 'Beats', logo: '/beats.png' },
                  ].map((brand, index) => (
                    <div
                      key={index}
                      className="bg-white border border-gray-200 rounded-lg p-2 flex items-center justify-center h-16 hover:border-red-300 hover:shadow-md transition-all cursor-pointer group"
                    >
                      <img 
                        src={brand.logo} 
                        alt={brand.name} 
                        className="max-h-full max-w-full object-contain opacity-60 group-hover:opacity-100 transition-all duration-300 grayscale group-hover:grayscale-0" 
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>

        {/* Deals of the Day Section */}
        <div className="mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Deal Card */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                {/* Header */}
                <div className="bg-gradient-to-r from-red-500 via-red-600 to-red-500 px-6 py-4 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                  <h2 className="text-white text-xl font-bold tracking-wide uppercase relative z-10">
                    Deals of the Day
                  </h2>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    {/* Product Image */}
                    <div className="relative group [perspective:1000px]">
                      {/* Discount Badge */}
                      <div className="absolute -top-3 -left-3 z-20 animate-float">
                        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl shadow-2xl px-4 py-2 transform -rotate-6 hover:rotate-0 hover:scale-110 transition-all duration-300 cursor-pointer">
                          <div className="text-xs font-semibold uppercase tracking-wide">SAVE</div>
                          <div className="text-xl font-bold leading-tight">${currentDeal.discount.toFixed(2)}</div>
                        </div>
                      </div>

                      {/* Product Image Container */}
                      <div className="relative bg-gray-50 rounded-2xl aspect-square overflow-hidden border border-gray-100 transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(-15deg)]">
                        <img 
                          src="/Xioami phone.avif" 
                          alt="Smartphone Deal" 
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
                          onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x400?text=Smartphone+Image' }}
                        />
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="space-y-3">
                      {/* Product Name */}
                      <h3 className="text-lg lg:text-xl font-bold text-gray-900 leading-tight hover:text-red-600 transition-colors duration-300 cursor-pointer">
                        {currentDeal.name}
                      </h3>

                      {/* Countdown Timer */}
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-gray-500">Offer ends in:</span>
                        <div className="flex gap-2">
                          {['02', '14', '36', '45'].map((time, i) => (
                            <div key={i} className="bg-gray-100 text-gray-900 px-2.5 py-1 rounded-md font-bold text-sm">
                              {time}<span className="text-[10px] font-normal text-gray-500 ml-0.5">{['d', 'h', 'm', 's'][i]}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Price Section */}
                      <div className="flex items-baseline gap-4">
                        <span className="text-2xl lg:text-3xl font-bold text-red-600 animate-pulse-slow">
                          ${currentDeal.price.toFixed(2)}
                        </span>
                        <span className="text-xl text-gray-400 line-through font-medium">
                          ${currentDeal.originalPrice.toFixed(2)}
                        </span>
                      </div>

                      {/* Specifications */}
                      <ul className="space-y-2 pt-2">
                        {currentDeal.specs.map((spec, index) => (
                          <li 
                            key={index} 
                            className="flex items-start gap-3 text-gray-700 hover:text-gray-900 transition-all duration-300 group/item animate-fade-in-up hover:-translate-y-1"
                            style={{ animationDelay: `${index * 150}ms` }}
                          >
                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform duration-200" />
                            <span className="text-sm leading-relaxed">{spec}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Badges */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {currentDeal.badges.map((badge, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-4 py-1.5 bg-gradient-to-r from-red-50 to-red-100 text-red-600 text-[10px] font-bold uppercase tracking-wider rounded-full border-2 border-red-200 hover:border-red-400 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-2 pt-3 border-t border-gray-200">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-600 font-medium">
                            Sold: <span className="font-bold text-gray-900">{currentDeal.sold}/{currentDeal.total}</span>
                          </span>
                          <span className="text-red-600 font-bold">{Math.round(progress)}%</span>
                        </div>
                        <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                          <div
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-500 via-red-600 to-red-500 rounded-full transition-all duration-1000 ease-out shadow-lg"
                            style={{ width: `${progress}%` }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer-fast" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Products */}
            <div className="space-y-6">
              {/* Gamepad Sale */}
              <div className="relative bg-gray-900 rounded-2xl shadow-xl overflow-hidden group cursor-pointer h-40 transform hover:scale-[1.02] transition-all duration-300 animate-fade-in-up">
                <img 
                  src="/pro gamepads.jpg" 
                  alt="Gamepad Sale" 
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x200?text=Gamepad+Sale' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300" />
                <div className="absolute inset-0 bg-lime-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />
                <div className="relative h-full p-6 flex flex-col justify-between">
                  <div className="self-end z-10 animate-float">
                    <div className="bg-gradient-to-r from-lime-400 to-lime-500 text-gray-900 px-4 py-2 rounded-full font-bold text-sm shadow-xl transform rotate-3">
                      SALE 50%
                    </div>
                  </div>
                </div>
              </div>

              {/* Tablet */}
              <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden group cursor-pointer h-40 transform hover:scale-[1.02] transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <img 
                  src="/tablets.jpg" 
                  alt="Tablet Deal" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x200?text=Tablet+Deal' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-100 group-hover:from-black/70 transition-all duration-500" />
              </div>

              {/* Accessories */}
              <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden group cursor-pointer h-40 transform hover:scale-[1.02] transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <img 
                  src="/accessories.jpg" 
                  alt="Accessories Deal" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x200?text=Accessories' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-100 group-hover:from-black/70 transition-all duration-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Brand New Promos */}
        <BrandNewPromos />


        {/* Product Grid Section */}
        <div className="bg-white py-8 mt-12 rounded-2xl shadow-sm border border-gray-100">
          <div className="px-6">
            {/* Tabs */}
            <div className="flex items-center justify-between mb-8 border-b border-gray-200 pb-0">
              <div className="flex gap-10">
                {['BEST SELLER', 'NEW IN', 'POPULAR'].map((tab, idx) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab.toLowerCase().replace(' ', '-'))}
                    className={`pb-4 text-sm font-bold tracking-wide transition-all relative ${
                      idx === 0 ? 'text-gray-900' : 'text-gray-400'
                    }`}
                  >
                    {tab}
                    {idx === 0 && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500" />
                    )}
                  </button>
                ))}
              </div>
              <button className="text-sm text-gray-600 hover:text-red-500 font-medium transition-colors pb-4">
                View All
              </button>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {products.map((product, index) => (
                <Link href={`/single-product?id=${product.id}`} key={product.id} className="block h-full">
                <div
                  className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-red-100 transition-all duration-500 cursor-pointer relative animate-fade-in-up h-full"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Discount Badge */}
                  {product.discount && (
                    <div className="absolute top-3 left-3 z-20">
                      <div className="bg-red-500/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg font-bold text-[10px] shadow-lg shadow-red-500/20 tracking-wide uppercase">
                        Save ${product.discount.toFixed(0)}
                      </div>
                    </div>
                  )}

                  {/* Wishlist Button */}
                  <button 
                    onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
                    className={`absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center hover:bg-white transition-all shadow-sm opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 duration-300 ${isProductInWishlist(product.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                  >
                    <Heart className="w-4 h-4" fill={isProductInWishlist(product.id) ? 'currentColor' : 'none'} />
                  </button>

                  {/* Product Image Area */}
                  <div className="relative bg-gray-50 aspect-[1/1.1] overflow-hidden group-hover:bg-gray-100/50 transition-colors duration-500">
                    {/* Hover Actions */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 bg-gradient-to-t from-white/90 to-transparent pt-10">
                        <div className="flex gap-2">
                            <button 
                              onClick={(e) => { e.preventDefault(); }}
                              className="flex-1 bg-gray-900 text-white py-2.5 rounded-xl font-bold text-xs shadow-lg hover:bg-red-500 transition-colors flex items-center justify-center gap-2"
                            >
                              <ShoppingBag className="w-4 h-4" />
                              Add To Cart
                            </button>
                            <button onClick={(e) => e.preventDefault()} className="p-2.5 bg-white text-gray-900 border border-gray-100 rounded-xl shadow-lg hover:bg-gray-50 transition-colors">
                                <Eye className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Product Images - Mockups */}
                    <div className="absolute inset-0 w-full h-full transform group-hover:scale-110 transition-transform duration-700 ease-out">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200?text=Product' }}
                      />
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4 space-y-3">
                    {/* Reviews */}
                    <div className="flex items-center gap-1">
                      <div className="flex text-gray-400 text-[10px]">{'★'.repeat(5)}</div>
                      <div className="text-[10px] text-gray-400 font-medium">({product.reviews} reviews)</div>
                    </div>

                    {/* Product Name */}
                    <h3 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 min-h-[40px] group-hover:text-red-500 transition-colors">
                      {product.name}
                    </h3>

                    {/* Price */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {product.priceRange ? (
                        <span className="text-lg font-bold text-gray-900">
                          ${product.priceRange.min.toFixed(2)} - ${product.priceRange.max.toFixed(2)}
                        </span>
                      ) : product.price !== undefined ? (
                        <>
                          <span className="text-lg font-bold text-red-600">
                            ${product.price.toFixed(2)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs text-gray-400 line-through font-medium">
                              ${product.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </>
                      ) : null}
                    </div>

                    {/* Badges */}
                    {product.badges && product.badges.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {product.badges.map((badge, i) => (
                          <span
                            key={i}
                            className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded uppercase tracking-wide"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Shipping */}
                    {product.shipping && (
                      <div className="text-[10px] font-semibold text-gray-500 bg-gray-50 px-2 py-1 rounded inline-block border border-gray-100">
                        {product.shipping}
                      </div>
                    )}

                    {/* Stock Status */}
                    <div className={`text-[10px] font-bold uppercase tracking-wider pt-1 ${
                      product.stockColor === 'green' ? 'text-green-600' :
                      product.stockColor === 'red' ? 'text-red-600' :
                      product.stockColor === 'blue' ? 'text-blue-600' :
                      'text-gray-600'
                    }`}>
                      {product.stockStatus === 'In stock' && (
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          {product.stockStatus}
                        </div>
                      )}
                      {product.stockStatus === 'Out of stock' && (
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 bg-red-500 rounded-full" />
                          {product.stockStatus}
                        </div>
                      )}
                      {product.stockStatus === 'PRE - ORDER' && (
                        <div>{product.stockStatus}</div>
                      )}
                      {product.stockStatus === 'Contact' && (
                        <div>{product.stockStatus}</div>
                      )}
                    </div>

                    {/* Color Options */}
                    {product.colors && (
                      <div className="flex gap-2 pt-1">
                        {product.colors.map((color, i) => (
                          <div
                            key={i}
                            className="w-5 h-5 rounded-full border border-gray-200 cursor-pointer hover:scale-110 transition-transform shadow-sm"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Top Cellphones & Tablets */}
        <TopCellphonesTablets />

        {/* Best Laptops & Computers */}
        <BestLaptopsComputers />

        {/* Category Sections */}
        <CategorySections />

        {/* Promo Banners & Recent */}
        <PromoBannersAndRecent />
      </div>

      {/* Footer */}
      <Footer />

    
    </div>
  );
}