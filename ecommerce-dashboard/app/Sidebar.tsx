'use client';

import React from 'react';
import { 
  Laptop, 
  Monitor, 
  Smartphone, 
  Tablet, 
  Camera, 
  Headphones, 
  Gamepad, 
  Watch, 
  Cable, 
  HardDrive, 
  Zap 
} from 'lucide-react';

const categories = [
  { name: 'Laptop', icon: Laptop },
  { name: 'PC & Computers', icon: Monitor },
  { name: 'Cell Phones', icon: Smartphone },
  { name: 'Tablet', icon: Tablet },
  { name: 'Camera', icon: Camera },
  { name: 'Headphone', icon: Headphones },
  { name: 'Gaming & VR', icon: Gamepad },
  { name: 'Gadgets', icon: Watch },
  { name: 'Accessories', icon: Cable },
  { name: 'Storage, USB', icon: HardDrive },
  { name: 'Charging', icon: Zap },
];

const Sidebar = () => {
  return (
    <aside className="w-72 flex-shrink-0">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden sticky top-24">
        <div className="p-3">
          <ul className="space-y-1">
            {categories.map((category) => (
              <li key={category.name}>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300 group">
                  <category.icon className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" />
                  <span className="group-hover:translate-x-1 transition-transform duration-300">{category.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;