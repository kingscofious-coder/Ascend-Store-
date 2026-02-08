'use client';

import { Search, ChevronDown } from 'lucide-react';

const SearchBar = () => {
  return (
    <div className="bg-gradient-to-r from-red-500 via-red-600 to-red-500 pb-12 pt-6 rounded-b-[3rem] shadow-2xl">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="relative max-w-3xl mx-auto">
          <button className="absolute left-0 top-0 bottom-0 px-6 bg-white rounded-l-full flex items-center gap-2 text-sm font-medium text-gray-700 border-r border-gray-200 hover:bg-gray-50 transition-colors z-10">
            All Categories <ChevronDown className="w-4 h-4" />
          </button>
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            className="w-full pl-52 pr-16 py-4 rounded-full text-sm focus:outline-none focus:ring-4 focus:ring-red-300/70 transition-shadow shadow-md"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 flex items-center justify-center text-white bg-red-500 rounded-full hover:bg-red-600 transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;