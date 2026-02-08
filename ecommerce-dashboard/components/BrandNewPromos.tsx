'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BrandNewPromos() {
  return (
    <div className="bg-gray-50 py-12 px-4">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            BRAND NEW FOR YOU
          </h2>
          
          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-gray-400 hover:bg-white transition-all group">
              <ChevronLeft className="w-5 h-5 text-gray-600 group-hover:text-gray-900" />
            </button>
            <button className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-gray-400 hover:bg-white transition-all group">
              <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-gray-900" />
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1 - Zumac Computer Case */}
          <div className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer bg-white border border-gray-100 hover:scale-[1.02]">
            <div className="relative h-32 overflow-hidden">
              <img 
                src="/hd zumac.jpg" 
                alt="Zumac Steel Computer Case" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="p-4 flex flex-col justify-between">
              {/* Logo and Brand */}
              <div>
                <div className="text-gray-900 text-lg font-black tracking-[0.25em] mb-1">
                  ZIJMAX
                </div>
                <div className="text-gray-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                  GREEN STEEL MID TOWER<br />COMPUTER CASE
                </div>
              </div>

              {/* Bottom Content */}
              <div className="space-y-3 mt-3">
                <h3 className="text-gray-900 text-base font-bold leading-tight">
                  Zumac Steel Computer Case
                </h3>
                <p className="text-gray-500 text-xs font-medium">
                  And an option to upgrade every three years
                </p>
                <button className="bg-gray-900 text-white px-4 py-2 rounded-full font-bold text-xs hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg w-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                  SHOP NOW
                </button>
              </div>
            </div>
          </div>

          {/* Card 2 - Gaming Monitor */}
          <div className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer bg-white border border-gray-100 hover:scale-[1.02]">
            <div className="relative h-32 overflow-hidden">
              <img 
                src="/pexels-xexusdesigner-777001.jpg" 
                alt="Gaming Monitor" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="p-4 flex flex-col justify-between">
              {/* Logo and Brand */}
              <div>
                <div className="text-gray-900 text-lg font-black tracking-[0.25em] mb-1">
                  200Hz Curved
                </div>
                <div className="text-gray-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                  Gaming Monitor
                </div>
              </div>

              {/* Bottom Content */}
              <div className="space-y-3 mt-3">
                <h3 className="text-gray-900 text-base font-bold leading-tight">
                  Summer Sale with Sale up to 50% OFF for Pcurved Gaming Chair.
                </h3>
                <p className="text-gray-500 text-xs font-medium">
                  Limited time offer. Hurry up
                </p>
                <button className="bg-gray-900 text-white px-4 py-2 rounded-full font-bold text-xs hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg w-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                  SHOP NOW
                </button>
              </div>
            </div>
          </div>

          {/* Card 3 - Gaming Chair */}
          <div className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer bg-white border border-gray-100 hover:scale-[1.02]">
            <div className="relative h-32 overflow-hidden">
              <img 
                src="/foam chair.jpg" 
                alt="Foam Gaming Chair" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="p-4 flex flex-col justify-between">
              {/* Logo and Brand */}
              <div>
                <div className="text-gray-900 text-lg font-black tracking-[0.25em] mb-1">
                  FANTASIX
                </div>
                <div className="text-gray-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                  CHAIR
                </div>
              </div>

              {/* Bottom Content */}
              <div className="space-y-3 mt-3">
                <h3 className="text-gray-900 text-base font-bold leading-tight">
                  Summer Sale with Sale up to 50% OFF for Foam Gaming Chair.
                </h3>
                <p className="text-gray-500 text-xs font-medium">
                  Limited time offer. Hurry up
                </p>
                <button className="bg-gray-900 text-white px-4 py-2 rounded-full font-bold text-xs hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg w-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                  SHOP NOW
                </button>
              </div>
            </div>
          </div>

          {/* Card 4 - iPad Pro */}
          <div className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer bg-white border border-gray-100 hover:scale-[1.02]">
            <div className="absolute top-3 right-3 z-10">
              <div className="bg-red-500 text-white text-[10px] px-2.5 py-1 rounded-full font-bold shadow-md uppercase tracking-wide">
                New
              </div>
            </div>
            <div className="relative h-32 overflow-hidden">
              <img 
                src="/ipad 2029.jpg" 
                alt="iPad Pro" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="p-4 flex flex-col justify-between">
              {/* Logo and Brand */}
              <div>
                <div className="text-gray-900 text-lg font-black tracking-[0.25em] mb-1">
                  APPLE
                </div>
                <div className="text-gray-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                  IPAD PRO
                </div>
              </div>

              {/* Bottom Content */}
              <div className="space-y-3 mt-3">
                <h3 className="text-gray-900 text-base font-bold leading-tight">
                  iPad Pro Mini 6 - Powerful I in hand
                </h3>
                <p className="text-gray-500 text-xs font-medium">
                  From $19.99/month for 36 months. $280.35 final payment due in month 37
                </p>
                <button className="bg-gray-900 text-white px-4 py-2 rounded-full font-bold text-xs hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg w-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                  SHOP NOW
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}