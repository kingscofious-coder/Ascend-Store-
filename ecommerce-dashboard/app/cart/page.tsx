'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, X } from 'lucide-react';
import Navbar from '../../components/navbar';
import Footer from '../../components/Footer';

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isCartLoaded, setIsCartLoaded] = useState(false);
  const [isClearCartModalOpen, setIsClearCartModalOpen] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent: number } | null>(null);
  const [discountError, setDiscountError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to parse cart items:', error);
      }
    }
    const savedDiscount = localStorage.getItem('appliedDiscount');
    if (savedDiscount) {
      try {
        setAppliedDiscount(JSON.parse(savedDiscount));
      } catch (error) {
        console.error('Failed to parse discount:', error);
      }
    }
    setIsCartLoaded(true);
  }, []);

  useEffect(() => {
    if (isCartLoaded) {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
      if (appliedDiscount) {
        localStorage.setItem('appliedDiscount', JSON.stringify(appliedDiscount));
      } else {
        localStorage.removeItem('appliedDiscount');
      }
    }
  }, [cartItems, isCartLoaded, appliedDiscount]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    setIsClearCartModalOpen(false);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const applyDiscount = () => {
    setDiscountError('');
    const code = discountCode.trim().toUpperCase();
    
    if (!code) return;

    // Mock discount codes
    const discounts: { [key: string]: number } = {
      'SAVE10': 10,
      'SAVE20': 20,
      'SUMMER30': 30
    };

    if (discounts[code]) {
      setAppliedDiscount({ code, percent: discounts[code] });
      setDiscountCode('');
    } else {
      setDiscountError('Invalid discount code');
      setAppliedDiscount(null);
    }
  };

  const getDiscountAmount = () => {
    if (!appliedDiscount) return 0;
    return (getCartTotal() * appliedDiscount.percent) / 100;
  };

  if (!isCartLoaded) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
            <Link href="/" className="inline-flex items-center gap-2 bg-red-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-600 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <h2 className="font-bold text-gray-900">Cart Items ({cartItems.length})</h2>
                  <button 
                    onClick={() => setIsClearCartModalOpen(true)}
                    className="text-sm text-red-500 hover:text-red-600 font-semibold flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear Cart
                  </button>
                </div>
                
                <div className="divide-y divide-gray-100">
                  {cartItems.map((item) => (
                    <div key={item.id} className="p-6 flex gap-6 items-center">
                      <div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-gray-900 text-lg truncate pr-4">{item.name}</h3>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        
                        <div className="flex items-end justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center border border-gray-200 rounded-lg">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-2 hover:bg-gray-50 text-gray-600 transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="w-10 text-center font-semibold text-gray-900">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-2 hover:bg-gray-50 text-gray-600 transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-xl font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</div>
                            {item.quantity > 1 && (
                              <div className="text-xs text-gray-500">${item.price.toFixed(2)} each</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                <h2 className="font-bold text-gray-900 text-lg mb-6">Order Summary</h2>
                
                <div className="mb-6">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      placeholder="Discount code" 
                      className={`flex-1 px-4 py-2.5 border ${discountError ? 'border-red-500' : 'border-gray-200'} rounded-xl focus:outline-none focus:border-red-500 transition-colors`}
                    />
                    <button 
                      onClick={applyDiscount}
                      className="px-6 py-2.5 bg-gray-100 text-gray-900 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {discountError && <p className="text-red-500 text-xs mt-2">{discountError}</p>}
                  {appliedDiscount && (
                    <div className="mt-2 flex justify-between items-center bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm">
                      <span>Code <b>{appliedDiscount.code}</b> applied ({appliedDiscount.percent}% off)</span>
                      <button onClick={() => setAppliedDiscount(null)} className="hover:text-green-900"><X className="w-4 h-4" /></button>
                    </div>
                  )}
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-900">${getCartTotal().toFixed(2)}</span>
                  </div>
                  {appliedDiscount && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span className="font-semibold">-${getDiscountAmount().toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax</span>
                    <span className="font-semibold text-gray-900">$0.00</span>
                  </div>
                  <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                    <span className="font-bold text-gray-900 text-lg">Total</span>
                    <span className="font-bold text-red-600 text-2xl">${(getCartTotal() - getDiscountAmount()).toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  onClick={() => router.push('/checkout')}
                  className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-red-600 transition-all shadow-lg hover:shadow-red-500/30 mb-4"
                >
                  PROCEED TO CHECKOUT
                </button>
                
                <Link href="/" className="block text-center text-sm text-gray-500 hover:text-gray-900 font-medium">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Clear Cart Confirmation Modal */}
      {isClearCartModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-fade-in-up">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Clear Shopping Cart?</h3>
            <p className="text-gray-600 mb-6">Are you sure you want to remove all items from your cart? This action cannot be undone.</p>
            <div className="flex gap-3">
              <button 
                onClick={() => setIsClearCartModalOpen(false)}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={clearCart}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}