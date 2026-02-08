'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CreditCard, CheckCircle, Printer } from 'lucide-react';
import Navbar from '../../components/navbar';
import Footer from '../../components/Footer';

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isCartLoaded, setIsCartLoaded] = useState(false);
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Confirmation
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    cardNumber: '',
    expiryDate: '',
    cvc: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [saveAddress, setSaveAddress] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent: number } | null>(null);

  useEffect(() => {
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to parse cart items:', error);
      }
    }

    const savedAddress = localStorage.getItem('shippingAddress');
    if (savedAddress) {
      try {
        const parsedAddress = JSON.parse(savedAddress);
        setFormData(prev => ({ ...prev, ...parsedAddress }));
        setSaveAddress(true);
      } catch (error) {
        console.error('Failed to parse saved address:', error);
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

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getDiscountAmount = () => {
    if (!appliedDiscount) return 0;
    return (getCartTotal() * appliedDiscount.percent) / 100;
  };

  const validateStep1 = () => {
    const newErrors: {[key: string]: string} = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: {[key: string]: string} = {};
    if (!formData.cardNumber.trim()) {
        newErrors.cardNumber = 'Card number is required';
    } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
         newErrors.cardNumber = 'Card number must be 16 digits';
    }
    
    if (!formData.expiryDate.trim()) {
        newErrors.expiryDate = 'Expiry date is required';
    } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiryDate)) {
        newErrors.expiryDate = 'Invalid format (MM/YY)';
    }

    if (!formData.cvc.trim()) {
        newErrors.cvc = 'CVC is required';
    } else if (!/^\d{3,4}$/.test(formData.cvc)) {
        newErrors.cvc = 'Invalid CVC';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
        setErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors[name];
            return newErrors;
        });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && validateStep1()) {
        if (saveAddress) {
            const addressData = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                address: formData.address,
                city: formData.city,
                postalCode: formData.postalCode
            };
            localStorage.setItem('shippingAddress', JSON.stringify(addressData));
        } else {
            localStorage.removeItem('shippingAddress');
        }
        setStep(2);
    } else if (step === 2 && validateStep2()) {
        const newOrder = {
            id: Math.floor(Math.random() * 1000000).toString(),
            date: new Date().toISOString(),
            items: cartItems,
            total: getCartTotal() - getDiscountAmount(),
            status: 'Processing',
            shippingAddress: formData
        };

        const existingOrders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
        localStorage.setItem('orderHistory', JSON.stringify([newOrder, ...existingOrders]));

        setStep(3);
        localStorage.removeItem('cartItems');
        localStorage.removeItem('appliedDiscount');
        setCartItems([]);
    }
  };

  if (!isCartLoaded) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        {/* Progress Bar */}
        <div className="max-w-3xl mx-auto mb-12 print:hidden">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-red-600 transition-all duration-500 ease-out"
                    style={{ width: `${(step / 3) * 100}%` }}
                />
            </div>
            <div className="flex justify-between mt-3 text-sm font-bold text-gray-500">
                <span className={step >= 1 ? 'text-red-600' : ''}>Shipping</span>
                <span className={step >= 2 ? 'text-red-600' : ''}>Payment</span>
                <span className={step >= 3 ? 'text-red-600' : ''}>Confirmation</span>
            </div>
        </div>

        <div className="flex items-center gap-4 mb-8 print:hidden">
            <button 
                onClick={() => step > 1 ? setStep(step - 1) : router.push('/cart')}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
                <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Forms */}
            <div className="lg:col-span-2 space-y-6">
                {step === 1 && (
                    <div className="bg-white rounded-2xl shadow-sm p-8 animate-fade-in-up">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Information</h2>
                        <form id="checkout-form" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">First Name</label>
                                <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-xl border ${errors.firstName ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-red-500 focus:ring-red-200'} outline-none transition-all`} placeholder="John" />
                                {errors.firstName && <p className="text-red-500 text-xs">{errors.firstName}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Last Name</label>
                                <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-xl border ${errors.lastName ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-red-500 focus:ring-red-200'} outline-none transition-all`} placeholder="Doe" />
                                {errors.lastName && <p className="text-red-500 text-xs">{errors.lastName}</p>}
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold text-gray-700">Email Address</label>
                                <input type="email" name="email" value={formData.email} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-red-500 focus:ring-red-200'} outline-none transition-all`} placeholder="john@example.com" />
                                {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold text-gray-700">Street Address</label>
                                <input type="text" name="address" value={formData.address} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-xl border ${errors.address ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-red-500 focus:ring-red-200'} outline-none transition-all`} placeholder="123 Main St" />
                                {errors.address && <p className="text-red-500 text-xs">{errors.address}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">City</label>
                                <input type="text" name="city" value={formData.city} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-xl border ${errors.city ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-red-500 focus:ring-red-200'} outline-none transition-all`} placeholder="New York" />
                                {errors.city && <p className="text-red-500 text-xs">{errors.city}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Postal Code</label>
                                <input type="text" name="postalCode" value={formData.postalCode} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-xl border ${errors.postalCode ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-red-500 focus:ring-red-200'} outline-none transition-all`} placeholder="10001" />
                                {errors.postalCode && <p className="text-red-500 text-xs">{errors.postalCode}</p>}
                            </div>
                            <div className="md:col-span-2 flex items-center gap-2 pt-2">
                                <input 
                                    type="checkbox" 
                                    id="saveAddress" 
                                    checked={saveAddress} 
                                    onChange={(e) => setSaveAddress(e.target.checked)}
                                    className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                                />
                                <label htmlFor="saveAddress" className="text-sm text-gray-700 cursor-pointer select-none">
                                    Save this information for next time
                                </label>
                            </div>
                        </form>
                    </div>
                )}

                {step === 2 && (
                    <div className="bg-white rounded-2xl shadow-sm p-8 animate-fade-in-up">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Method</h2>
                        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
                            <div className="p-4 border-2 border-red-500 bg-red-50 rounded-xl flex items-center gap-4 cursor-pointer">
                                <div className="w-5 h-5 rounded-full border-4 border-red-500 bg-white" />
                                <CreditCard className="w-6 h-6 text-red-600" />
                                <span className="font-bold text-gray-900">Credit / Debit Card</span>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Card Number</label>
                                    <input type="text" name="cardNumber" value={formData.cardNumber} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-xl border ${errors.cardNumber ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-red-500 focus:ring-red-200'} outline-none transition-all`} placeholder="0000 0000 0000 0000" />
                                    {errors.cardNumber && <p className="text-red-500 text-xs">{errors.cardNumber}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Expiry Date</label>
                                    <input type="text" name="expiryDate" value={formData.expiryDate} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-xl border ${errors.expiryDate ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-red-500 focus:ring-red-200'} outline-none transition-all`} placeholder="MM/YY" />
                                    {errors.expiryDate && <p className="text-red-500 text-xs">{errors.expiryDate}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">CVC</label>
                                    <input type="text" name="cvc" value={formData.cvc} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-xl border ${errors.cvc ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-red-500 focus:ring-red-200'} outline-none transition-all`} placeholder="123" />
                                    {errors.cvc && <p className="text-red-500 text-xs">{errors.cvc}</p>}
                                </div>
                            </div>
                        </form>
                    </div>
                )}

                {step === 3 && (
                    <div className="bg-white rounded-2xl shadow-sm p-12 text-center animate-fade-in-up">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-green-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Order Confirmed!</h2>
                        <p className="text-gray-600 mb-8">Thank you for your purchase. Your order has been received and is being processed.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center print:hidden">
                            <button 
                                onClick={() => window.print()}
                                className="inline-flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-900 px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors"
                            >
                                <Printer className="w-5 h-5" />
                                Print Receipt
                            </button>
                            <Link href="/" className="inline-flex items-center justify-center bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                )}
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                    <h2 className="font-bold text-gray-900 text-lg mb-6">Order Summary</h2>
                    
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4">
                                <div className="w-16 h-16 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-semibold text-gray-900 truncate">{item.name}</h4>
                                    <p className="text-sm text-gray-500">{item.quantity} x ${item.price.toFixed(2)}</p>
                                </div>
                                <div className="text-sm font-bold text-gray-900">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-gray-100 pt-4 space-y-3 mb-6">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span className="font-semibold text-gray-900">${getCartTotal().toFixed(2)}</span>
                        </div>
                        {appliedDiscount && (
                            <div className="flex justify-between text-green-600">
                                <span>Discount ({appliedDiscount.code})</span>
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

                    {step < 3 && (
                        <div className="space-y-3">
                            <button 
                                form="checkout-form"
                                type="submit"
                                className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-red-600 transition-all shadow-lg hover:shadow-red-500/30"
                            >
                                {step === 1 ? 'CONTINUE TO PAYMENT' : 'PLACE ORDER'}
                            </button>
                            {step > 1 && (
                                <button 
                                    type="button"
                                    onClick={() => setStep(step - 1)}
                                    className="w-full bg-white border border-gray-200 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-50 hover:text-gray-900 transition-all"
                                >
                                    Back to Shipping
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}