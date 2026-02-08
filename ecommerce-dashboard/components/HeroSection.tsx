'use client';

import React from 'react';

const HeroSection = () => {
  return (
    <div className="w-full">
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
      `}</style>
      <div className="relative rounded-2xl p-10 overflow-hidden group shadow-lg hover:shadow-xl transition-shadow duration-300">
        <div className="absolute top-6 right-6 bg-red-500 text-white text-xs px-4 py-1.5 rounded-full font-bold shadow-lg uppercase tracking-wider z-10">
          New Arrival
        </div>
        <div className="absolute inset-0">
          <img 
            src="/pexels-danielbalarezo-11199906.jpg" 
            alt="Bose Headphones" 
            className="w-full h-full object-cover scale-[1.75] transition-transform duration-700 group-hover:scale-[1.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-200/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-[80%]">
          <h2 className="text-4xl font-bold text-gray-900 mb-3 leading-tight drop-shadow-sm">
            Noise Cancelling<br />Headphone
          </h2>
          <p className="text-base text-gray-700 mb-10 leading-relaxed">
            Bose Quite 35 Headphone II<br />
            Wireless Bluetooth Over Ear<br />
            Headphone with Mic....
          </p>
          <button className="bg-gray-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-all hover:shadow-lg hover:scale-105">
            BUY NOW
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;