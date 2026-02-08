'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ShoppingCart, Package, User, LogOut } from 'lucide-react';



const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    
    const checkLogin = () => {
      const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
      setIsLoggedIn(loggedIn);
      if (loggedIn) {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        setUserName(user.name || 'User');
      }
    };

    checkLogin();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('user-updated', checkLogin);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('user-updated', checkLogin);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUserName('');
    window.location.href = '/';
  };

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-md py-2'
          : 'bg-white border-b border-gray-100 py-4'
      } print:hidden`}
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 group">
            <img src="/Logo_ASCEND-removebg-preview.png" alt="Ascend Logo" className="h-16 w-auto group-hover:scale-105 transition-transform duration-300" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Products', 'Categories', 'About', 'Contact'].map((item) => (
              <Link
                key={item}
                href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-600 hover:text-red-500 transition-colors relative group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-4">
            <Link href="/orders" className="relative p-2 text-gray-600 hover:text-red-500 transition-colors" title="My Orders">
              <Package className="w-6 h-6" />
            </Link>

            <Link href="/cart" className="relative p-2 text-gray-600 hover:text-red-500 transition-colors">
              <ShoppingCart className="w-6 h-6" />
            </Link>

            {isLoggedIn ? (
              <div className="hidden md:flex items-center gap-4">
                <Link href="/profile" className="flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-red-600 transition-colors">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                    <User className="w-4 h-4" />
                  </div>
                  <span>{userName}</span>
                </Link>
              </div>
            ) : (
              <>
                <Link href="/Signin" className="hidden md:block px-4 py-2.5 text-sm font-bold text-gray-600 hover:text-red-500 transition-colors">
                  Sign In
                </Link>
                <Link href="/Signup" className="hidden md:block px-6 py-2.5 text-sm font-bold text-white bg-red-500 rounded-full hover:bg-red-600 transition-all shadow-lg shadow-red-500/30 hover:-translate-y-0.5">
                  Sign Up
                </Link>
              </>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-gray-600 hover:text-red-500 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="p-6 space-y-4">
          {['Home', 'Products', 'Categories', 'About', 'Contact'].map((item) => (
            <Link
              key={item}
              href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className="block text-base font-medium text-gray-600 hover:text-red-500 hover:bg-red-50 px-4 py-3 rounded-xl transition-all duration-200"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-100 flex gap-4 justify-center">
             {isLoggedIn ? (
               <div className="flex flex-col gap-2 w-full">
                 <Link 
                   href="/profile"
                   className="flex-1 py-3 text-sm font-bold text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors text-center flex items-center justify-center gap-2"
                   onClick={() => setIsMobileMenuOpen(false)}
                 >
                   <User className="w-4 h-4" />
                   My Profile ({userName})
                 </Link>
                 <button 
                   onClick={handleLogout}
                   className="flex-1 py-3 text-sm font-bold text-white bg-gray-900 rounded-xl hover:bg-gray-800 transition-colors shadow-lg text-center flex items-center justify-center gap-2"
                 >
                   <LogOut className="w-4 h-4" />
                   Logout
                 </button>
               </div>
             ) : (
               <>
                 <Link href="/Signin" className="flex-1 py-3 text-sm font-bold text-white bg-red-500 rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30 text-center">
                   Sign In
                 </Link>

                 <Link href="/Signup" className="flex-1 py-3 text-sm font-bold text-white bg-red-500 rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30 text-center">
                   Sign Up
                 </Link>
               </>
             )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
