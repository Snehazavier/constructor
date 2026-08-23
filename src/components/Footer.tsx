import React from 'react';
import { 
  Building, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  ShieldCheck, 
  Award, 
  ChevronRight,
  ArrowUp,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Twitter
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SERVICES_DATA } from '../data/servicesData';

interface FooterProps {
  onSelectServiceTitle: (title: string) => void;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectServiceTitle, onOpenConsultation }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About Us', href: '#about' },
    { label: 'All Services', href: '#services' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Featured Projects', href: '#projects' },
    { label: 'Working Process', href: '#process' },
    { label: 'Cost Estimator', href: '#estimator' },
    { label: 'Client Reviews', href: '#reviews' },
    { label: 'Contact & Booking', href: '#contact' }
  ];

  return (
    <footer className="bg-[#070708] text-white/70 border-t border-white/10 relative pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#C5A059] flex items-center justify-center shadow-md">
                <span className="font-serif font-bold text-base text-black">DJ</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg text-white leading-tight">
                  DJ CONSTRUCTION
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#C5A059] font-bold uppercase">
                  & INTERIORS
                </span>
              </div>
            </div>

            {/* Required Tagline */}
            <p className="text-[#C5A059] text-xs font-bold uppercase tracking-wider">
              Construction | Interior Design | Renovation | Turnkey Projects
            </p>

            <p className="text-xs text-white/50 leading-relaxed">
              Complete turnkey construction and bespoke interior architecture firm committed to structural integrity, transparent cost forecasting, and luxury finishes.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Instagram, href: 'https://instagram.com' },
                { icon: Facebook, href: 'https://facebook.com' },
                { icon: Linkedin, href: 'https://linkedin.com' },
                { icon: Youtube, href: 'https://youtube.com' }
              ].map((soc, i) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={i}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#C5A059] hover:border-[#C5A059] transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#C5A059] transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3 h-3 text-[#C5A059]" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services (Selected List) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Our Core Services
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES_DATA.slice(0, 8).map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => onSelectServiceTitle(srv.title)}
                    className="text-white/60 hover:text-[#C5A059] transition-colors text-left flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 bg-[#C5A059]/70" />
                    <span>{srv.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Contact & Experience Center
            </h4>
            <div className="space-y-3 text-xs text-white/60">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="text-white hover:text-[#C5A059]">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-white hover:text-[#C5A059]">
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.hours}</span>
              </p>
            </div>

            <button
              onClick={onOpenConsultation}
              className="mt-2 w-full py-3 px-4 bg-[#111112] hover:bg-[#C5A059] border border-white/10 hover:border-[#C5A059] text-[#C5A059] hover:text-black font-bold text-xs uppercase tracking-widest transition-all"
            >
              Book Site Consultation
            </button>
          </div>

        </div>

        {/* Bottom Micro Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights Reserved.</p>
          
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-white/50">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              ISO 9001:2015 & Structural Safety Certified
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-white/5 border border-white/10 text-white/70 hover:text-[#C5A059] transition-all"
              title="Scroll to Top"
              id="footer-scroll-to-top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
