'use client';

import React from 'react';
import { Users, Target, Award, TrendingUp } from 'lucide-react';
import Navbar from '../../components/navbar';
import Footer from '../../components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative bg-gray-900 text-white py-16 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/ascend team.jpg" 
            alt="Ascend Team" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-gray-900/90" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">About Ascend</h1>
          <p className="text-gray-200 max-w-xl mx-auto text-base leading-relaxed">
            We are building the future of e-commerce, one pixel at a time. Our mission is to provide the best technology products with an unparalleled shopping experience.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Our Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Our Story</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed text-sm">
              <p>
                Founded in 2024, Ascend started with a simple idea: technology should be accessible, affordable, and easy to purchase. What began as a small passion project has grown into a premier destination for tech enthusiasts worldwide.
              </p>
              <p>
                We believe that the right tools can elevate your life, whether it&apos;s for work, gaming, or creativity. That&apos;s why we meticulously curate our catalog to ensure every product meets our high standards of quality and performance.
              </p>
              <p>
                Today, Ascend serves thousands of customers, offering everything from the latest smartphones to high-performance gaming rigs, all backed by our commitment to customer satisfaction.
              </p>
            </div>
          </div>
          <div className="relative h-64 rounded-xl overflow-hidden shadow-xl bg-gray-200">
            <img 
              src="/ascend team.jpg" 
              alt="Ascend Team" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { label: 'Active Users', value: '50K+', icon: Users },
            { label: 'Products', value: '10K+', icon: Target },
            { label: 'Awards Won', value: '25+', icon: Award },
            { label: 'Growth', value: '150%', icon: TrendingUp },
          ].map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-600 mx-auto mb-4">
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Why Choose Ascend?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mx-auto text-xl font-bold">
                01
              </div>
              <h3 className="text-lg font-bold text-gray-900">Quality First</h3>
              <p className="text-gray-600 text-sm">We never compromise on quality. Every item is authentic and warrantied.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mx-auto text-xl font-bold">
                02
              </div>
              <h3 className="text-lg font-bold text-gray-900">Fast Delivery</h3>
              <p className="text-gray-600 text-sm">Get your tech when you need it with our expedited shipping options.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 mx-auto text-xl font-bold">
                03
              </div>
              <h3 className="text-lg font-bold text-gray-900">24/7 Support</h3>
              <p className="text-gray-600 text-sm">Our expert team is always available to help you with any questions.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}