'use client';

import { useState, Suspense, useEffect } from 'react';
import { Heart, ShoppingCart, Plus, Minus, X, Bell, Share2 } from 'lucide-react';
import Navbar from '../../components/navbar';
import SearchBar from '../../components/SearchBar';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

function SingleProductContent() {
  // Mock cart functionality since CartContext is removed
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isCartLoaded, setIsCartLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to parse cart items:', error);
      }
    }
    setIsCartLoaded(true);
  }, []);

  useEffect(() => {
    if (isCartLoaded) {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
  }, [cartItems, isCartLoaded]);

  const contextAddToCart = (product: any, quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const getCartTotal = () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const [quantity, setQuantity] = useState(1);
  const [showCartNotification, setShowCartNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [hasPurchased, setHasPurchased] = useState(false);
  const searchParams = useSearchParams();
  const productId = searchParams.get('id');

  useEffect(() => {
    setSelectedImage(null);

    const savedOrders = localStorage.getItem('orderHistory');
    if (savedOrders && productId) {
      try {
        const orders = JSON.parse(savedOrders);
        const purchased = orders.some((order: any) => 
          order.items.some((item: any) => item.id.toString() === productId)
        );
        setHasPurchased(purchased);
      } catch (error) {
        console.error('Failed to parse orders:', error);
      }
    } else {
      setHasPurchased(false);
    }
  }, [productId]);

  const allProducts = [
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
      colors: ['#000000'],
      specs: [
        'Intel LGA 1700 Socket: Supports 13th & 12th Gen Intel Core',
        'DDR5 Compatible: 4*SMD DIMMs with XMP 3.0 Memory',
        'Commanding Power Design: Twin 16+1+2 Phases Digital VRM'
      ]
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
      colors: ['#000000', '#3b82f6'],
      specs: [
        'Always-On Retina display',
        'GPS + Cellular model',
        'Crack-resistant front crystal',
        'IP6X dust resistant',
        'Water resistant 50 meters'
      ]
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
      colors: ['#ffffff'],
      specs: [
        'Fast charging capability',
        'Universal compatibility',
        'Compact and portable design'
      ]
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
      colors: ['#1e40af', '#06b6d4', '#10b981'],
      specs: [
        'Liquid Retina XDR display',
        'M1 chip for next-level performance',
        'TrueDepth camera system with Ultra Wide'
      ]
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
      colors: ['#000000', '#ffffff'],
      specs: [
        'Super Retina XDR display',
        'Advanced dual-camera system',
        'A15 Bionic chip'
      ]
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
      colors: ['#3b82f6'],
      specs: [
        '12.9-inch Liquid Retina XDR display',
        'ProMotion technology',
        'Support for Apple Pencil (2nd gen)'
      ]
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
      colors: ['#000000'],
      specs: [
        'Dynamic AMOLED 2X display',
        'Snapdragon 8 Gen 2 processor',
        '200MP wide-angle camera'
      ]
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
      colors: ['#10b981', '#000000'],
      specs: [
        'AMOLED DotDisplay',
        'High-performance processor',
        'Long-lasting battery life'
      ]
    },
  ];

  const selectedProduct = allProducts.find(p => p.id.toString() === productId);

  const product = selectedProduct ? {
    ...selectedProduct,
    specs: selectedProduct.specs || [
      'High quality materials',
      'Durable design',
      'Warranty included'
    ],
    shipsFrom: 'United States',
    originalPrice: selectedProduct.originalPrice || selectedProduct.price * 1.2,
    images: [
      selectedProduct.image,
      '/pexels-regeci-29730990.jpg',
      '/accessories.jpg',
      '/ipad 2029.jpg'
    ]
  } : {
    id: 1,
    name: 'Pineapple Macbook Pro 2022 M1 / 512GB Dark Grey',
    price: 579.00,
    originalPrice: 659.00,
    reviews: 152,
    badge: 'NEW',
    specs: [
      'Intel LGA 1700 Socket: Supports 13th & 12th Gen Intel Core',
      'DDR5 Compatible: 4*SMD DIMMs with XMP 3.0 Memory',
      'Commanding Power Design: Twin 16+1+2 Phases Digital VRM'
    ],
    shipping: 'FREE SHIPPING',
    stock: 'In stock',
    shipsFrom: 'United States',
    image: '/macbook m2.jpg',
    images: [
      '/macbook m2.jpg',
      '/pexels-regeci-29730990.jpg',
      '/accessories.jpg',
      '/ipad 2029.jpg'
    ]
  };

  const relatedProducts = [
    {
      id: 5,
      name: 'iPhone 16 Pro Max 256GB, Natural Titanium',
      price: 579.00,
      originalPrice: 659.00,
      rating: 4,
      reviews: 152,
      shipping: 'FREE SHIPPING',
      stock: 'In stock',
      image: '/iphone 16 1tb.jpg'
    },
    {
      id: 6,
      name: 'Apple iPad Pro 12.9 inch 2023 LTE + Wifi, GPS Cellular',
      price: 979.00,
      priceMax: 1259.00,
      shipping: '$2.99 SHIPPING',
      stock: 'In stock',
      badge: 'NEW',
      image: '/Iphone IPAD.jpg'
    },
    {
      id: 4,
      name: 'Apple iPad Pro 12.9 inch M1 2023, 64GB + Wifi, GPS',
      price: 659.00,
      shipping: 'FREE SHIPPING',
      badge: 'SAVE $199.00',
      stock: 'In stock',
      image: '/ipad 2029.jpg'
    },
    {
      id: 8,
      name: 'Xiaomi Redmi Note 6, 64GB',
      price: 1239.00,
      originalPrice: 2419.00,
      discount: 599.00,
      shipping: 'FREE SHIPPING',
      image: '/xiaomi lite 25.jpg'
    },
    {
      id: 1,
      name: 'NZXT H9 Elite Gaming PC',
      price: 1729.00,
      shipping: 'FREE SHIPPING',
      image: '/PC case.jpg'
    }
  ];

  const addToCart = () => {
    contextAddToCart(product, quantity);

    setNotificationMessage(`"${product.name}" has been added to your cart.`);
    setShowCartNotification(true);
    setTimeout(() => setShowCartNotification(false), 3000);
  };

  const handleNotifyMe = () => {
    setNotificationMessage(`You will be notified when "${product.name}" is back in stock.`);
    setShowCartNotification(true);
    setTimeout(() => setShowCartNotification(false), 3000);
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} on ASCEND`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setNotificationMessage('Link copied to clipboard!');
        setShowCartNotification(true);
        setTimeout(() => setShowCartNotification(false), 3000);
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };


  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <SearchBar />

      {showCartNotification && (
        <div className="bg-green-50 border border-green-200 p-4">
          <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-green-800">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>{notificationMessage}</span>
            </div>
            <button onClick={() => setShowCartNotification(false)}>
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>
      )}

      <div className="max-w-[1400px] mx-auto px-6 py-4">
        <div className="text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-red-500">Home</Link> / 
          <Link href="/products" className="hover:text-red-500"> Shop</Link> / 
          <span className="text-gray-900"> {product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Product Image */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-8 sticky top-4">
              <div className="absolute top-4 left-4 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold z-10">
                {product.badge}
              </div>
              <div className="aspect-square flex items-center justify-center overflow-hidden rounded-xl mb-4 bg-gray-50">
                <img 
                  src={selectedImage || product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
                />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img: string, idx: number) => (
                  <button 
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      (selectedImage || product.image) === img 
                        ? 'border-red-500 ring-2 ring-red-500/20' 
                        : 'border-transparent hover:border-gray-200 bg-gray-50'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-1 bg-white rounded-2xl p-8">
            {hasPurchased && (
              <div className="mb-4 bg-green-50 border border-green-100 text-green-700 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 w-fit">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                Buy Again - You purchased this before
              </div>
            )}
            <div className="text-sm text-gray-500 mb-2">({product.reviews} reviews)</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-red-600">${product.price.toFixed(2)}</span>
              <span className="text-xl text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
            </div>

            <ul className="space-y-3 mb-6">
              {product.specs.map((spec, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2" />
                  {spec}
                </li>
              ))}
            </ul>

            <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg inline-block text-sm font-bold mb-4">
              {product.shipping}
            </div>

            <div className={`flex items-center gap-2 text-sm font-semibold mb-6 ${product.stock === 'Out of stock' ? 'text-red-600' : 'text-green-600'}`}>
              <div className={`w-2 h-2 rounded-full ${product.stock === 'Out of stock' ? 'bg-red-500' : 'bg-green-500'}`} />
              {product.stock}
            </div>

            <div className="flex items-center gap-4 mb-6">
              {product.stock === 'Out of stock' ? (
                <button
                  onClick={handleNotifyMe}
                  className="flex-1 bg-gray-900 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 uppercase tracking-wider text-sm whitespace-nowrap"
                >
                  <Bell className="w-5 h-5" />
                  NOTIFY ME WHEN AVAILABLE
                </button>
              ) : (
                <>
                  <div className="flex items-center bg-gray-100 rounded-xl p-1">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-lg transition-all shadow-sm hover:shadow text-gray-600">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-bold text-gray-900">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-lg transition-all shadow-sm hover:shadow text-gray-600">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    onClick={addToCart}
                    className="flex-1 bg-gray-900 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-red-600 transition-all shadow-lg hover:shadow-red-500/30 hover:-translate-y-0.5 flex items-center justify-center gap-2 uppercase tracking-wider text-sm whitespace-nowrap"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    ADD TO CART
                  </button>
                </>
              )}
              <button className="w-12 h-12 flex items-center justify-center border border-gray-200 bg-white rounded-xl hover:border-red-500 hover:text-red-500 transition-all shadow-sm hover:shadow-md">
                <Heart className="w-5 h-5" />
              </button>
              <button onClick={handleShare} className="w-12 h-12 flex items-center justify-center border border-gray-200 bg-white rounded-xl hover:border-blue-500 hover:text-blue-500 transition-all shadow-sm hover:shadow-md">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            <div className="border-t pt-6">
              <div className="text-sm text-gray-600 mb-4">Guaranteed Safe Checkout</div>
              <div className="flex gap-2 flex-wrap">
                <div className="h-6 w-10 bg-gray-200 rounded"></div>
                <div className="h-6 w-10 bg-gray-200 rounded"></div>
                <div className="h-6 w-10 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>

          {/* Cart Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 sticky top-4">
              <h3 className="font-bold text-lg mb-4">Your Cart</h3>
              {cartItems.length === 0 ? (
                <p className="text-gray-500 text-sm">Your cart is empty</p>
              ) : (
                <>
                  {cartItems.map(item => (
                    <div key={item.id} className="flex gap-3 mb-4 pb-4 border-b">
                      <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-gray-900 truncate">{item.name}</h4>
                        <p className="text-sm text-gray-600">{item.quantity} x ${item.price.toFixed(2)}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  
                  <div className="border-t pt-4 space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Sub Total:</span>
                      <span className="font-bold">${getCartTotal().toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Link href="/cart" className="block w-full bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors text-center">
                      VIEW CART
                    </Link>
                    <button className="w-full bg-yellow-400 text-gray-900 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors">
                      CHECKOUT
                    </button>
                  </div>
                </>
              )}
              
              <div className="mt-6 pt-6 border-t">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                  </svg>
                  Ships from <span className="font-semibold text-gray-900">{product.shipsFrom}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="bg-white rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6">RELATED PRODUCTS</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {relatedProducts.map(p => (
              <Link href={`/single-product?id=${p.id}`} key={p.id} className="block">
              <div className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all cursor-pointer h-full">
                <div className="relative">
                  {p.discount && (
                    <div className="absolute top-3 left-3 z-10 bg-yellow-400 text-gray-900 px-2 py-1 rounded-lg text-xs font-bold">
                      SAVE ${p.discount.toFixed(2)}
                    </div>
                  )}
                  {p.badge && !p.discount && (
                    <div className="absolute top-3 left-3 z-10 bg-gray-900 text-white px-2 py-1 rounded-lg text-xs font-bold">
                      {p.badge}
                    </div>
                  )}
                  <div className="relative bg-gray-50 aspect-square p-6 flex items-center justify-center overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  {p.reviews && <div className="text-xs text-gray-500">({p.reviews})</div>}
                  <h3 className="text-sm font-semibold line-clamp-2 min-h-[40px] group-hover:text-red-500 transition-colors">{p.name}</h3>
                  <div className="flex items-baseline gap-2">
                    {p.priceMax ? (
                      <span className="text-sm font-bold">${p.price.toFixed(2)} - ${p.priceMax.toFixed(2)}</span>
                    ) : (
                      <>
                        <span className="text-sm font-bold text-red-600">${p.price?.toFixed(2)}</span>
                        {p.originalPrice && (
                          <span className="text-xs text-gray-400 line-through">${p.originalPrice.toFixed(2)}</span>
                        )}
                      </>
                    )}
                  </div>
                  {p.shipping && (
                    <div className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded inline-block">
                      {p.shipping}
                    </div>
                  )}
                  {p.stock && (
                    <div className="text-xs font-semibold text-green-600 flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      {p.stock}
                    </div>
                  )}
                </div>
              </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function SingleProductPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <SingleProductContent />
    </Suspense>
  );
}