import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  Clock, 
  Coins, 
  Palette, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  BadgeCheck
} from 'lucide-react';
import { WHY_CHOOSE_US, COMPANY_INFO } from '../data/companyData';

interface WhyChooseUsProps {
  onOpenConsultation: () => void;
}

const getWhyIcon = (iconName: string) => {
  switch (iconName) {
    case 'ShieldCheck': return ShieldCheck;
    case 'Award': return Award;
    case 'Clock': return Clock;
    case 'Coins': return Coins;
    case 'Palette': return Palette;
    case 'Sparkles': return Sparkles;
    default: return BadgeCheck;
  }
};

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenConsultation }) => {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-[#0A0A0B] text-white/90 relative overflow-hidden border-t border-white/10">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#111112] border border-white/10 text-[#C5A059] text-xs font-bold uppercase tracking-[0.25em]">
            <BadgeCheck className="w-4 h-4" />
            <span>The DJ Construction Edge</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Why Discerning Clients{' '}
            <span className="font-serif italic font-normal text-[#C5A059]">
              Choose Our Firm
            </span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            We eliminate the standard stress of construction and interior renovations with ironclad guarantees, certified genuine materials, and single-point turnkey accountability.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = getWhyIcon(item.icon);
            return (
              <div
                key={item.id}
                className="relative p-8 bg-[#111112] border border-white/10 hover:border-[#C5A059]/60 transition-all duration-300 group flex flex-col justify-between"
                id={`why-card-${item.id}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-black transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 bg-white/5 border border-white/10 text-[10px] font-bold text-[#C5A059] tracking-widest uppercase">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-[#C5A059] transition-colors mb-1">
                    {item.title}
                  </h3>
                  <span className="block text-xs text-[#C5A059] font-medium mb-3">
                    {item.subtitle}
                  </span>
                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-white/10 flex items-center gap-2 text-xs font-semibold text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                  <span>Guaranteed Standards</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Big Assurance Callout Box */}
        <div className="p-8 sm:p-10 bg-[#111112] border border-[#C5A059]/30 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-8 space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-bold">
                100% Quality & Price Guarantee
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Ready to Experience Stress-Free Construction & Interiors?
              </h3>
              <p className="text-white/60 text-sm max-w-2xl">
                Get an itemized Bill of Quantities (BOQ), verified 3D layouts, and a dedicated project manager assigned to your site.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <button
                onClick={onOpenConsultation}
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C5A059] hover:bg-[#d4af37] text-black font-bold text-xs sm:text-sm uppercase tracking-widest shadow-xl shadow-[#C5A059]/20 transition-all"
                id="why-us-cta-consultation"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>Claim Free Consultation</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
