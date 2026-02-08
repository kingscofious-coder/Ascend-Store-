'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Package, Calendar, ChevronRight, ArrowLeft, Truck, RotateCcw, X, CheckCircle, Search, ChevronLeft, Star } from 'lucide-react';
import Navbar from '../../components/navbar';
import Footer from '../../components/Footer';

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [trackingOrder, setTrackingOrder] = useState<any>(null);
  const [sortBy, setSortBy] = useState('date-desc');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderToCancel, setOrderToCancel] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [reviewItem, setReviewItem] = useState<any>(null);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  useEffect(() => {
    const savedOrders = localStorage.getItem('orderHistory');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (error) {
        console.error('Failed to parse orders:', error);
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, sortBy]);

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;
  }

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleReorder = (items: any[]) => {
    const savedCart = localStorage.getItem('cartItems');
    let currentCart: any[] = savedCart ? JSON.parse(savedCart) : [];

    items.forEach((item) => {
      const existingItemIndex = currentCart.findIndex((cartItem) => cartItem.id === item.id);
      if (existingItemIndex >= 0) {
        currentCart[existingItemIndex].quantity += item.quantity;
      } else {
        currentCart.push(item);
      }
    });

    localStorage.setItem('cartItems', JSON.stringify(currentCart));
    showNotification('Items added to cart successfully!', 'success');
    setTimeout(() => router.push('/cart'), 1000);
  };

  const handleCancelOrder = (orderId: string) => {
    setOrderToCancel(orderId);
  };

  const handleMarkAsDelivered = (orderId: string) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: 'Delivered' } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));
    showNotification('Order marked as delivered', 'success');
  };

  const confirmCancelOrder = () => {
    if (!orderToCancel) return;
    const updatedOrders = orders.map(order => 
      order.id === orderToCancel ? { ...order, status: 'Cancelled' } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));
    setOrderToCancel(null);
    showNotification('Order cancelled successfully', 'success');
  };

  const handleWriteReview = (item: any) => {
    setReviewItem(item);
    setRating(5);
    setReviewText('');
  };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    showNotification('Review submitted successfully!', 'success');
    setReviewItem(null);
  };

  const filteredOrders = orders.filter(order => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    const matchesId = order.id.toString().toLowerCase().includes(query);
    const matchesProduct = order.items.some((item: any) => item.name.toLowerCase().includes(query));
    return matchesId || matchesProduct;
  });

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    if (sortBy === 'date-asc') return new Date(a.date).getTime() - new Date(b.date).getTime();
    if (sortBy === 'status') return a.status.localeCompare(b.status);
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const totalPages = Math.ceil(sortedOrders.length / itemsPerPage);
  const currentOrders = sortedOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Notification Toast */}
      {notification && (
        <div className={`fixed top-24 right-6 z-50 px-6 py-4 rounded-xl shadow-lg border flex items-center gap-3 animate-fade-in-up ${
          notification.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
        }`}>
          {notification.type === 'success' ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <X className="w-5 h-5" />
          )}
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <ArrowLeft className="w-6 h-6 text-gray-600" />
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search ID or Product..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 px-4 py-2 pl-10 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-red-500 transition-colors"
              />
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-600 whitespace-nowrap">Sort by:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-red-500 transition-colors cursor-pointer w-full md:w-auto"
              >
                <option value="date-desc">Date: Newest</option>
                <option value="date-asc">Date: Oldest</option>
                <option value="status">Status</option>
              </select>
            </div>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">No orders yet</h2>
            <p className="text-gray-500 mb-8">You haven't placed any orders yet.</p>
            <Link href="/" className="inline-flex items-center gap-2 bg-red-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-600 transition-colors">
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-6">
            {currentOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex flex-wrap gap-6 justify-between items-center">
                  <div className="flex gap-6">
                    <div>
                      <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Order Placed</div>
                      <div className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {new Date(order.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Total</div>
                      <div className="text-sm font-semibold text-gray-900">${order.total.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Ship To</div>
                      <div className="text-sm font-semibold text-gray-900 flex items-center gap-2 group relative cursor-help">
                        {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                        <ChevronRight className="w-3 h-3 text-gray-400" />
                        
                        {/* Tooltip */}
                        <div className="absolute top-full left-0 mt-2 w-64 bg-gray-900 text-white text-xs p-3 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                            <p>{order.shippingAddress.address}</p>
                            <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <div className="text-right">
                      <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Order # {order.id}</div>
                      <div className={`text-sm font-bold px-3 py-1 rounded-full inline-block ${
                        order.status === 'Cancelled' ? 'text-red-600 bg-red-50' : 'text-green-600 bg-green-50'
                      }`}>
                          {order.status}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {order.status === 'Processing' && (
                        <button 
                          onClick={() => handleCancelOrder(order.id)}
                          className="text-xs font-bold text-red-600 bg-white border border-red-200 px-4 py-2 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all flex items-center gap-2 shadow-sm"
                        >
                          <X className="w-3 h-3" />
                          Cancel Order
                        </button>
                      )}
                      {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                        <button 
                          onClick={() => handleMarkAsDelivered(order.id)}
                          className="text-xs font-bold text-blue-600 bg-white border border-blue-200 px-4 py-2 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all flex items-center gap-2 shadow-sm"
                        >
                          <CheckCircle className="w-3 h-3" />
                          Mark Delivered
                        </button>
                      )}
                      <button onClick={() => handleReorder(order.items)} className="text-xs font-bold text-white bg-gray-900 border border-gray-900 px-4 py-2 rounded-lg hover:bg-gray-800 transition-all flex items-center gap-2 shadow-sm">
                          <RotateCcw className="w-3 h-3" />
                          Reorder
                      </button>
                      <button onClick={() => setTrackingOrder(order)} className="text-xs font-bold text-gray-900 bg-white border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center gap-2 shadow-sm">
                          <Truck className="w-3 h-3" />
                          Track Order
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                    <div className="space-y-6">
                        {order.items.map((item: any) => (
                            <div key={item.id} className="flex gap-4 items-center">
                                <div className="w-20 h-20 bg-gray-50 rounded-lg overflow-hidden border border-gray-100 flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-gray-900 mb-1">{item.name}</h4>
                                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-gray-900">${item.price.toFixed(2)}</div>
                                    {order.status === 'Delivered' && (
                                      <button 
                                        onClick={() => handleWriteReview(item)}
                                        className="text-xs font-bold text-red-500 hover:text-red-600 flex items-center gap-1 mt-2 ml-auto transition-colors"
                                      >
                                        <Star className="w-3 h-3" />
                                        Write Review
                                      </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
              </div>
            ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-8">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <span className="text-sm font-medium text-gray-600">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
      
      {/* Tracking Modal */}
      {trackingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-fade-in-up">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-900">Tracking Details</h3>
              <button onClick={() => setTrackingOrder(null)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Order ID</div>
                  <div className="font-bold text-gray-900">#{trackingOrder.id}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500 mb-1">Estimated Delivery</div>
                  <div className="font-bold text-green-600">
                    {new Date(new Date(trackingOrder.date).getTime() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="relative pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                {[
                  { status: 'Order Placed', date: trackingOrder.date, completed: true },
                  { status: 'Processing', date: new Date(new Date(trackingOrder.date).getTime() + 1 * 24 * 60 * 60 * 1000).toISOString(), completed: true },
                  { status: 'Shipped', date: new Date(new Date(trackingOrder.date).getTime() + 2 * 24 * 60 * 60 * 1000).toISOString(), completed: false },
                  { status: 'Out for Delivery', date: null, completed: false },
                  { status: 'Delivered', date: null, completed: false },
                ].map((step, index) => (
                  <div key={index} className="relative">
                    <div className={`absolute -left-[29px] w-6 h-6 rounded-full border-2 flex items-center justify-center bg-white z-10 ${step.completed ? 'border-green-500 text-green-500' : 'border-gray-200 text-gray-300'}`}>
                      {step.completed ? <CheckCircle className="w-3 h-3" /> : <div className="w-2 h-2 rounded-full bg-gray-200" />}
                    </div>
                    <div>
                      <div className={`font-bold text-sm ${step.completed ? 'text-gray-900' : 'text-gray-400'}`}>{step.status}</div>
                      {step.date && <div className="text-xs text-gray-500 mt-1">{new Date(step.date).toLocaleString()}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {reviewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-fade-in-up">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900">Write a Review</h3>
              <button onClick={() => setReviewItem(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gray-50 rounded-lg overflow-hidden border border-gray-100 flex-shrink-0">
                <img src={reviewItem.image} alt={reviewItem.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 line-clamp-1">{reviewItem.name}</h4>
                <p className="text-sm text-gray-500">Rate this product</p>
              </div>
            </div>

            <form onSubmit={submitReview}>
              <div className="flex gap-2 mb-6 justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`transition-colors ${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                  >
                    <Star className="w-8 h-8 fill-current" />
                  </button>
                ))}
              </div>

              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-2">Your Review</label>
                <textarea
                  required
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all min-h-[120px] resize-none"
                  placeholder="Tell us what you liked or didn't like..."
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {orderToCancel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-fade-in-up">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Cancel Order?</h3>
            <p className="text-gray-600 mb-6">Are you sure you want to cancel this order? This action cannot be undone.</p>
            <div className="flex gap-3">
              <button 
                onClick={() => setOrderToCancel(null)}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                No, Keep Order
              </button>
              <button 
                onClick={confirmCancelOrder}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-colors"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}