'use client';

import React from 'react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/40 backdrop-blur-3xl overflow-hidden">
      <style>{`
        @keyframes cinematic-scale {
          0% { transform: scale(0.8); opacity: 0; filter: blur(10px); }
          100% { transform: scale(1); opacity: 1; filter: blur(0); }
        }
        @keyframes text-reveal {
          0% { transform: translateY(20px); opacity: 0; letter-spacing: 0.2em; }
          100% { transform: translateY(0); opacity: 1; letter-spacing: 0.5em; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
      
      <div className="absolute inset-0 bg-gradient-to-tr from-red-500/5 via-transparent to-blue-500/5" />
      
      <div className="flex flex-col items-center gap-8 relative z-10">
        <div className="relative" style={{ animation: 'float 6s ease-in-out infinite' }}>
          <div className="absolute inset-0 bg-red-500/20 blur-[80px] rounded-full animate-pulse" />
          <img 
            src="/Logo_ASCEND-removebg-preview.png" 
            alt="Ascend Logo" 
            className="h-40 w-auto drop-shadow-2xl relative z-10"
            style={{ animation: 'cinematic-scale 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
          />
        </div>
        
        <h1 
          className="text-6xl font-black text-gray-900 uppercase drop-shadow-sm"
          style={{ 
            animation: 'text-reveal 1.5s cubic-bezier(0.22, 1, 0.36, 1) 0.3s forwards',
            opacity: 0 
          }}
        >
          Ascend
        </h1>
      </div>
    </div>
  );
};

export default LoadingScreen;