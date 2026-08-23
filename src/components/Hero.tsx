import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Sparkles, 
  ArrowRight, 
  PhoneCall, 
  MessageCircle, 
  ShieldCheck, 
  Award, 
  Clock, 
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Home,
  Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COMPANY_INFO } from '../data/companyData';

interface HeroProps {
  onOpenConsultation: () => void;
  onScrollToProjects: () => void;
  onScrollToEstimator: () => void;
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',
    title: 'Luxury Villa Construction',
    subtitle: 'Architectural Elegance & Turnkey Structural Mastery',
    badge: 'Residential Excellence'
  },
  {
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85',
    title: 'Bespoke Luxury Interiors',
    subtitle: 'Italian Marble, Custom Millwork & Ambient Lighting',
    badge: 'Interior Artistry'
  },
  {
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=2000&q=85',
    title: 'Precision Modular Kitchens',
    subtitle: 'German Hardware & Anti-Scratch Quartz Surfaces',
    badge: 'Culinary Spaces'
  },
  {
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=85',
    title: 'Commercial Workplaces',
    subtitle: 'High-Impact Corporate Offices & Retail Fit-Outs',
    badge: 'Commercial Architecture'
  }
];

export const Hero: React.FC<HeroProps> = ({ 
  onOpenConsultation, 
  onScrollToProjects,
  onScrollToEstimator
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-[#0A0A0B]"
    >
      {/* Background Image Carousel with Smooth Fade and Slow Ken Burns Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_SLIDES[currentSlide].image})` }}
          />
        </AnimatePresence>
        
        {/* Layered Luxury Gradient Overlays for High Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/98 via-[#0A0A0B]/85 to-[#0A0A0B]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-[#0A0A0B]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:28px_28px] opacity-10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-8 text-left space-y-6">
            
            {/* Top Quality Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#111112]/90 border border-white/10 shadow-xl backdrop-blur-md"
            >
              <div className="w-2 h-2 bg-[#C5A059] animate-ping" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                {COMPANY_INFO.name}
              </span>
              <span className="text-white/30">|</span>
              <span className="text-[11px] text-white/70 tracking-wider uppercase hidden sm:inline">
                Turnkey Builders & Interior Designers
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
                Building Your Dreams.{' '}
                <span className="block mt-1 sm:mt-2 font-serif font-normal italic text-[#C5A059]">
                  Designing Your Spaces.
                </span>
              </h1>
              
              {/* Short Description */}
              <p className="text-base sm:text-lg text-white/70 max-w-2xl font-light leading-relaxed">
                Complete construction and interior solutions for homes, offices and commercial spaces. Engineered with superior materials, transparent costing, and unmatched turnkey craftsmanship.
              </p>
            </motion.div>

            {/* Required Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              {/* Button 1: Get Free Consultation */}
              <button
                onClick={onOpenConsultation}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-widest text-black bg-[#C5A059] hover:bg-[#d4af37] shadow-xl shadow-[#C5A059]/20 hover:shadow-[#C5A059]/40 transition-all transform active:scale-[0.98]"
                id="hero-get-free-consultation-btn"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Button 2: View Our Projects */}
              <button
                onClick={onScrollToProjects}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-widest text-white bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#C5A059] shadow-lg transition-all"
                id="hero-view-projects-btn"
              >
                <span>View Our Projects</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Instant WhatsApp Quick CTA */}
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/30 hover:bg-emerald-950/60 border border-emerald-500/40 transition-all sm:w-auto"
                id="hero-whatsapp-btn"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span className="hidden md:inline">Instant Chat</span>
                <span className="md:hidden">WhatsApp</span>
              </a>
            </motion.div>

            {/* Slide Navigation Controls & Tags */}
            <div className="flex flex-wrap items-center gap-3 pt-4 text-xs text-white/50">
              <span className="text-white/40 uppercase tracking-[0.2em] text-[10px] font-semibold">Featured Focus:</span>
              <div className="flex items-center gap-1.5 bg-[#111112] border border-white/10 p-1">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.title}
                    onClick={() => setCurrentSlide(idx)}
                    className={`px-3 py-1 text-[11px] uppercase tracking-wider font-semibold transition-all ${
                      currentSlide === idx 
                        ? 'bg-[#C5A059] text-black shadow-sm' 
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {slide.badge}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Floating Trust Highlights Card */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-[#111112]/95 backdrop-blur-xl border border-white/10 p-6 sm:p-7 shadow-2xl space-y-6 relative overflow-hidden"
            >
              {/* Corner accent glow */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#C5A059]/15 rounded-full blur-2xl" />

              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-bold">Why Clients Trust Us</span>
                <h3 className="text-xl font-bold text-white mt-1">
                  100% Turnkey Assurance
                </h3>
                <p className="text-xs text-white/60 mt-1">
                  Single point of ownership from 3D blueprints to handover.
                </p>
              </div>

              {/* Key Trust Pillars */}
              <div className="space-y-3.5 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-xs sm:text-sm font-semibold">100% Quality Materials</strong>
                    <span className="text-white/60 text-xs">ISI certified steel, marine plywood & genuine branded fittings.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-xs sm:text-sm font-semibold">On-Time Handover Guarantee</strong>
                    <span className="text-white/60 text-xs">Strict CPM milestone tracking with delay penalty clause.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] shrink-0 mt-0.5">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-xs sm:text-sm font-semibold">16+ Years & 650+ Projects</strong>
                    <span className="text-white/60 text-xs">Proven execution across luxury villas, apartments & offices.</span>
                  </div>
                </div>
              </div>

              {/* Quick Estimator CTA Card */}
              <div className="pt-2">
                <button
                  onClick={onScrollToEstimator}
                  className="w-full flex items-center justify-between p-3.5 bg-white/5 border border-white/10 hover:border-[#C5A059] text-left transition-all group"
                  id="hero-quick-estimator-card"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#C5A059]/10 border border-[#C5A059]/20 flex items-center justify-center text-[#C5A059]">
                      <Compass className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block group-hover:text-[#C5A059] transition-colors">
                        Calculate Project Cost
                      </span>
                      <span className="text-[11px] text-white/50">Instant sq.ft budget estimation</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Bottom Floating Stats Strip */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-[#070708]/95 border-t border-white/10 backdrop-blur-md hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center divide-x divide-white/10">
            <div className="px-3">
              <span className="block text-xl md:text-2xl font-serif font-bold text-[#C5A059]">{COMPANY_INFO.experienceYears}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">Years of Craftsmanship</span>
            </div>
            <div className="px-3">
              <span className="block text-xl md:text-2xl font-serif font-bold text-white">{COMPANY_INFO.projectsCompleted}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">Projects Delivered</span>
            </div>
            <div className="px-3">
              <span className="block text-xl md:text-2xl font-serif font-bold text-[#C5A059]">{COMPANY_INFO.satisfactionRate}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">Client Satisfaction</span>
            </div>
            <div className="px-3">
              <span className="block text-xl md:text-2xl font-serif font-bold text-white">10-Year</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">Structural Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
