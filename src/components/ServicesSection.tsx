import React, { useState } from 'react';
import { 
  Building2, 
  Home, 
  Compass, 
  UtensilsCrossed, 
  BedDouble, 
  Sofa, 
  Briefcase, 
  Layers, 
  Zap, 
  Wrench, 
  Paintbrush, 
  Grid, 
  Hammer, 
  Armchair, 
  Key,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Search,
  ChevronRight,
  Clock,
  DollarSign
} from 'lucide-react';
import { ServiceItem } from '../types';
import { SERVICES_DATA } from '../data/servicesData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onQuickQuote: (serviceTitle: string) => void;
}

// Icon mapping helper
const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'Home': return Home;
    case 'Building2': return Building2;
    case 'Compass': return Compass;
    case 'UtensilsCrossed': return UtensilsCrossed;
    case 'BedDouble': return BedDouble;
    case 'Sofa': return Sofa;
    case 'Briefcase': return Briefcase;
    case 'Layers': return Layers;
    case 'Zap': return Zap;
    case 'Wrench': return Wrench;
    case 'Paintbrush': return Paintbrush;
    case 'Grid': return Grid;
    case 'Hammer': return Hammer;
    case 'Armchair': return Armchair;
    case 'Key': return Key;
    default: return Building2;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService, onQuickQuote }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Services (15)' },
    { id: 'construction', label: 'Construction' },
    { id: 'interior', label: 'Interior & Modular' },
    { id: 'mep', label: 'Electrical & Plumbing' },
    { id: 'turnkey', label: 'Turnkey & Remodeling' }
  ];

  const filteredServices = SERVICES_DATA.filter((service) => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#0A0A0B] text-white/90 relative border-t border-white/10">
      
      {/* Background Accent */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#111112] border border-white/10 text-[#C5A059] text-xs font-bold uppercase tracking-[0.25em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Spectrum Solutions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Comprehensive Construction &{' '}
              <span className="font-serif italic font-normal text-[#C5A059]">
                Interior Services
              </span>
            </h2>
            <p className="text-white/60 text-sm sm:text-base">
              From heavy civil foundations to fine Italian marble polishing, our in-house master teams handle every aspect of your project with perfection.
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search 15+ services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#111112] border border-white/10 focus:border-[#C5A059] text-white pl-10 pr-4 py-3 text-xs sm:text-sm focus:outline-none transition-all placeholder:text-white/40"
            />
          </div>
        </div>

        {/* Category Tabs Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#C5A059] text-black shadow-md shadow-[#C5A059]/20'
                  : 'bg-[#111112] text-white/60 hover:text-white hover:bg-white/5 border border-white/10'
              }`}
              id={`service-tab-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => {
            const IconComponent = getServiceIcon(service.iconName);
            return (
              <div
                key={service.id}
                className="group flex flex-col bg-[#111112] border border-white/10 hover:border-[#C5A059]/60 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#C5A059]/10 transition-all duration-300"
                id={`service-card-${service.id}`}
              >
                {/* Card Image Header */}
                <div className="relative h-56 overflow-hidden bg-stone-950">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111112] via-[#111112]/30 to-transparent" />
                  
                  {/* Floating Icon Badge */}
                  <div className="absolute top-4 left-4 p-2.5 bg-[#0A0A0B]/90 backdrop-blur-md border border-white/10 text-[#C5A059] shadow-lg">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Category Pill */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 text-[9px] uppercase font-bold tracking-widest text-[#C5A059]">
                    {service.category}
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#C5A059] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-white/60 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  {/* Key Features Preview */}
                  <div className="space-y-1.5 pt-2 border-t border-white/10">
                    {service.features.slice(0, 2).map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-white/80">
                        <CheckCircle className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Footer Meta & Action Triggers */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <button
                      onClick={() => onSelectService(service)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5A059] hover:text-white transition-colors"
                      id={`service-details-btn-${service.id}`}
                    >
                      <span>View Specifications</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onQuickQuote(service.title)}
                      className="px-4 py-2 bg-white/5 hover:bg-[#C5A059] text-white hover:text-black border border-white/10 font-bold text-xs uppercase tracking-wider transition-all"
                      id={`service-quote-btn-${service.id}`}
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-16 bg-[#111112] border border-white/10">
            <p className="text-white/60 text-sm">No services found matching "{searchQuery}".</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="mt-3 px-5 py-2.5 bg-[#C5A059] text-black font-bold text-xs uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
