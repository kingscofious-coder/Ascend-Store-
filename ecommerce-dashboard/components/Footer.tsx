'use client';

import { useState, FormEvent } from 'react';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail, ChevronUp } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    topCategories: [
      'Laptops',
      'PC & Computers',
      'Cell Phones',
      'Tablets',
      'Gaming & VR',
      'Accessories',
      'Cameras',
      'Security',
      'Office'
    ],
    company: [
      'About Ascend',
      'Contact',
    ],
    helpCenter: [
      'Customer Service',
      'Policy',
      'Terms & Conditions',
      'Track Order',
      'FAQs',
      'My Account'
    ],
    partner: [
      'Become Host',
      'Advertise',
      'Partnership'
    ]
  };

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <footer className="bg-gray-100 pt-16 pb-8 mt-12 border-t border-gray-200 print:hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Top Section - About Text */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            ASCEND - #1 Online Marketplace for technology
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Giles toque ipsum dolor sit amet, consectetur adipiscing elit. Morbi faucibus et. Vivamus lacus dignissim scelerisque. Morbi consectetur sagittis leo vitae tincidunt. Nullam blandit, sem non mollis semper, quam urna accumsan odio, sit amet tristique lectus ligula eget sem Donec tincidunt risus in leo elementum finibus. Proin ornare pellentesque vestibulum. In sodales orci tincidunt mauris posuere sagittis.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Curabitur euis leo vitae, varius quam consectetur blandit. Cras sed nulla id rutrum. Nam pulvinar massa. Integer commodo turpis et justo elementum condimentum. Phasellus porta pretium elit non sodales. Nunc a lacinia elit, cursque ligula. Duis mollis leo id est faucibus, quis auctor velit velit ac non consequat magna. Praesent cursus urna. Morbi elementum neque eget diam facilisis. Fusce ornare nulla sit amet urna facilisis. Nam pulvinar mauris at ultrices sollicitudin. Cras molestie nulla justo sed. praesent autem magna.
          </p>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12 pb-12 border-b border-gray-300">
          
          {/* Company Info */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              ASCEND – ONLINE MARKET
            </h3>
            
            {/* Contact Info */}
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3 text-sm text-gray-700">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-500" />
                <span>
                  202 Helga Springs Rd, Crawford, TN 38554
                </span>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Phone className="w-4 h-4 flex-shrink-0 text-gray-500" />
                <a href="tel:+170992" className="hover:text-red-500 transition-colors">
                  +1 70992
                </a>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Mail className="w-4 h-4 flex-shrink-0 text-gray-500" />
                <a href="mailto:info@ascendshop@gmail.com" className="hover:text-red-500 transition-colors">
                  info@ascendshop@gmail.com
                </a>
              </div>
            </div>

            {/* Phone Number Highlight */}
            <div className="mb-6">
              <a href="tel:+23408143817467" className="text-red-500 text-xl font-bold hover:text-red-600 transition-colors">
                +234 08143817467
              </a>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all group"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Top Categories */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase">
              Top Categories
            </h3>
            <ul className="space-y-3">
              {footerLinks.topCategories.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-sm text-gray-700 hover:text-red-500 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-sm text-gray-700 hover:text-red-500 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Center */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase">
              Help Center
            </h3>
            <ul className="space-y-3">
              {footerLinks.helpCenter.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-sm text-gray-700 hover:text-red-500 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Partner */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase">
              Partner
            </h3>
            <ul className="space-y-3">
              {footerLinks.partner.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-sm text-gray-700 hover:text-red-500 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mb-12 pb-12 border-b border-gray-300">
          <div className="max-w-md mx-auto text-center">
            <p className="text-sm text-gray-600 mb-4">
              Enter your email address
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:opacity-60 disabled:bg-gray-50"
                required
                disabled={status === 'loading' || status === 'success'}
              />
              <button 
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="bg-red-500 text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-red-600 transition-colors whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed min-w-[120px]"
              >
                {status === 'loading' ? 'SENDING...' : status === 'success' ? 'SUBSCRIBED' : 'SUBSCRIBE'}
              </button>
            </form>
            <p className="text-xs text-gray-500 mt-3">
              By subscribing, you're accepting to receive promotions.{' '}
              <a href="#" className="underline hover:text-red-500">
                Desc
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-600 text-center md:text-left">
            © 2024{' '}
            <a href="#" className="font-semibold text-gray-900 hover:text-red-500 transition-colors">
              ASCEND
            </a>
            . All Rights Reserved.
          </div>

          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-red-500 transition-colors group"
          >
            <span>Back to Top</span>
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-all">
              <ChevronUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}