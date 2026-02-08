'use client';

import React from 'react';

const SonyCard = () => {
  return (
    <div className="relative rounded-2xl p-6 overflow-hidden flex items-center shadow-lg hover:shadow-xl transition-shadow duration-300 group h-full">
      <div className="absolute inset-0">
        <img 
          src="/pexels-nathanjhilton-10997585.jpg" 
          alt="Sony Playygo 5" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
      </div>
      
      <div className="relative z-10">
        <div className="text-white/80 text-[10px] font-bold tracking-[0.2em] uppercase mb-2">SMALL</div>
        <h3 className="text-white text-2xl font-bold mb-2 leading-tight">Sony Playygo 5</h3>
        <p className="text-gray-300 text-sm font-medium mb-6">Entertainment</p>
        
        <button className="bg-white text-black px-6 py-2.5 rounded-full text-xs font-bold hover:bg-gray-100 transition-all shadow-lg hover:shadow-white/10 hover:-translate-y-0.5">
          DISCOVER NOW
        </button>
      </div>
    </div>
  );
};

export default SonyCard;