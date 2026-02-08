'use client';

interface CategoryItem {
  name: string;
  items: string;
  icon: string;
}

interface CategorySection {
  title: string;
  heroTitle: string;
  heroSubtitle?: string;
  heroImage: string;
  heroBackground: string;
  categories: CategoryItem[];
}

export default function CategorySections() {
  const sections: CategorySection[] = [
    {
      title: 'AUDIOS & CAMERAS',
      heroTitle: 'Best Speaker 2026',
      heroImage: 'speaker',
      heroBackground: 'from-blue-900 to-blue-950',
      categories: [
        { name: 'Speaker', items: '12 Items', icon: '/small speaker 323.jpg' },
        { name: 'DSLR Camera', items: '9 Items', icon: '/Camera 324.jpg' },
        { name: 'Earbuds', items: '7 Items', icon: '/earbuds 32.jpg' },
        { name: 'Microphone', items: '12 Items', icon: '/microphone 234.jpg' },
      ]
    },
    {
      title: 'GAMING',
      heroTitle: 'WIRELESS RGB GAMING MOUSE',
      heroImage: 'gaming-mouse',
      heroBackground: 'from-gray-100 to-gray-200',
      categories: [
        { name: 'Monitors', items: '28 Items', icon: '/apple monitor.jpg' },
        { name: 'Chair', items: '12 Items', icon: '/foam chair.jpg' },
        { name: 'Controller', items: '8 Items', icon: '/gamepad.jpg' },
        { name: 'Keyboards', items: '20 Items', icon: '/keyboard 234.jpg' },
      ]
    },
    {
      title: 'OFFICE EQUIPMENTS',
      heroTitle: 'Laser Projector',
      heroSubtitle: 'Home Premium Kit',
      heroImage: 'projector',
      heroBackground: 'from-gray-700 to-gray-900',
      categories: [
        { name: 'Printers', items: '9 Items', icon: '/printer23.jpg' },
        { name: 'Network', items: '150 Items', icon: '/network3.jpg' },
        { name: 'Security', items: '6 Items', icon: '/CCTV23.jpg' },
        { name: 'Projectors', items: '12 Items', icon: '/projector.jpg' },
      ]
    }
  ];

  return (
    <div className="bg-white py-12 px-4">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="space-y-6">
              {/* Section Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">
                  {section.title}
                </h2>
                <button className="text-sm text-gray-600 hover:text-red-500 font-medium transition-colors">
                  View All
                </button>
              </div>

              {/* Hero Card */}
              <div className={`relative bg-gradient-to-br ${section.heroBackground} rounded-2xl p-5 h-40 overflow-hidden group cursor-pointer hover:shadow-xl transition-all`}>
                {sectionIndex === 0 && (
                  <div className="absolute inset-0">
                    <img 
                      src="/speaker 2026.jpg" 
                      alt={section.heroTitle} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
                  </div>
                )}
                {sectionIndex === 1 && (
                  <div className="absolute inset-0">
                    <img 
                      src="/mouse.jpg" 
                      alt={section.heroTitle} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
                  </div>
                )}
                {sectionIndex === 2 && (
                  <div className="absolute inset-0">
                    <img 
                      src="/projector.jpg" 
                      alt={section.heroTitle} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
                  </div>
                )}
                {/* Text Content */}
                <div className="relative z-10">
                  {section.heroSubtitle && (
                    <div className={`text-xs font-semibold mb-1 ${
                      sectionIndex === 2 ? 'text-gray-400' : 'text-gray-900'
                    }`}>
                      {section.heroSubtitle}
                    </div>
                  )}
                  <h3 className={`text-xl font-bold leading-tight ${
                    'text-white'
                  }`}>
                    {section.heroTitle}
                  </h3>
                </div>

                {/* Product Images */}
                <div className="absolute right-0 bottom-0 transform group-hover:scale-110 transition-transform duration-500">
                </div>
              </div>

              {/* Category Grid */}
              <div className="grid grid-cols-2 gap-4">
                {section.categories.map((category, index) => (
                  <div
                    key={index}
                    className="group bg-white border border-gray-200 rounded-2xl p-4 hover:border-red-500 hover:shadow-lg transition-all cursor-pointer text-center"
                  >
                    {/* Icon Circle */}
                    <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full flex items-center justify-center group-hover:from-red-50 group-hover:to-red-100 transition-colors shadow-sm overflow-hidden">
                      {category.icon.includes('/') ? (
                        <img src={category.icon} alt={category.name} className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-110" />
                      ) : (
                        <span className="text-3xl transition-transform duration-500 group-hover:scale-110">{category.icon}</span>
                      )}
                    </div>
                    
                    {/* Category Info */}
                    <div className="text-sm font-bold text-gray-900 mb-1 group-hover:text-red-500 transition-colors">
                      {category.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {category.items}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}