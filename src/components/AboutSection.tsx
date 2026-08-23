import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  Users, 
  CheckCircle, 
  Sparkles, 
  Layers, 
  Hammer, 
  ArrowRight,
  HardHat,
  DraftingCompass
} from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../data/companyData';

interface AboutSectionProps {
  onOpenConsultation: () => void;
  onViewProjects: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenConsultation, onViewProjects }) => {
  const pillars = [
    {
      title: 'Reliable Construction',
      desc: 'Ground-up civil engineering adhering to seismic structural codes, soil density analysis, and multi-stage waterproofing.',
      icon: HardHat
    },
    {
      title: 'Complete Interior Solutions',
      desc: 'End-to-end bespoke interior architecture, customized modular cabinetry, false ceilings, and designer lighting systems.',
      icon: DraftingCompass
    },
    {
      title: 'Certified Quality Materials',
      desc: 'Direct factory partnerships with top-tier brands like UltraTech, Tata Steel, Blum, Saint-Gobain, and Asian Paints Royale.',
      icon: ShieldCheck
    },
    {
      title: 'Professional Workmanship',
      desc: 'COA certified architects, licensed structural engineers, and master carpentry artisans working under strict on-site supervision.',
      icon: Award
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#0E0E10] text-white/90 relative overflow-hidden border-t border-white/10">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#111112] border border-white/10 text-[#C5A059] text-xs font-bold uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Our Firm</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Crafting Enduring Spaces with{' '}
            <span className="font-serif italic font-normal text-[#C5A059]">
              Uncompromising Integrity
            </span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            At <strong>{COMPANY_INFO.name}</strong>, we bridge visionary architectural design with robust civil execution. We believe every space should reflect the personality of its owners while standing strong against the test of time.
          </p>
        </div>

        {/* 2-Column Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Visual Collage with Experience Badge */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden border border-white/10 shadow-2xl group">
                  <img 
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" 
                    alt="Luxury architectural construction" 
                    className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden border border-white/10 shadow-2xl group">
                  <img 
                    src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80" 
                    alt="Modular Kitchen Design" 
                    className="w-full h-44 sm:h-52 object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="overflow-hidden border border-white/10 shadow-2xl group">
                  <img 
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80" 
                    alt="Interior Living Room Luxury" 
                    className="w-full h-44 sm:h-52 object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden border border-white/10 shadow-2xl group">
                  <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" 
                    alt="Commercial Office Interiors" 
                    className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Centered Floating Experience Seal */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-5 bg-[#0A0A0B] border-2 border-[#C5A059] shadow-2xl backdrop-blur-xl text-center max-w-[210px]">
              <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#C5A059]">
                {COMPANY_INFO.experienceYears}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white block mt-0.5">
                Years of Excellence
              </span>
              <span className="text-[10px] text-white/50 block mt-1">
                Trusted by 650+ families & businesses
              </span>
            </div>
          </div>

          {/* Right Column: Core Narrative & Value Proposition */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-bold">
                Customer-Focused Turnkey Delivery
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                One Firm. One Contract.{' '}
                <span className="text-[#C5A059]">Zero Friction.</span>
              </h3>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                Traditional construction often leads to endless coordination headaches between civil contractors, interior carpenters, electricians, and plumbers. <strong>DJ Construction & Interiors</strong> solves this by taking 100% turnkey responsibility.
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                From initial architectural blueprints and soil testing to custom millwork, modular kitchens, and the final coat of paint, our integrated methodology eliminates cost overruns and ensures flawless on-time delivery.
              </p>
            </div>

            {/* Checklist Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90">
                <CheckCircle className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>100% Genuine Brand Materials</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90">
                <CheckCircle className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Zero Cost Overrun Guarantee</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90">
                <CheckCircle className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Photorealistic 3D VR Previews</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90">
                <CheckCircle className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>10-Year Structural Assurance</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C5A059] hover:bg-[#d4af37] text-black font-bold text-xs uppercase tracking-widest shadow-lg shadow-[#C5A059]/20 transition-all"
                id="about-consultation-btn"
              >
                <span>Book Free Site Visit</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onViewProjects}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#C5A059] text-white text-xs font-bold uppercase tracking-widest transition-all"
                id="about-explore-work-btn"
              >
                <span>Explore Our Portfolio</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={pillar.title}
                className="p-7 bg-[#111112] border border-white/10 hover:border-[#C5A059]/60 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-black transition-colors mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white group-hover:text-[#C5A059] transition-colors mb-2">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
