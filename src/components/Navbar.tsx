import React, { useState, useEffect } from 'react';
import { 
  Building, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight,
  Shield,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface NavbarProps {
  onOpenQuoteModal: (service?: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'About Us', href: '#about' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Projects', href: '#projects' },
    { label: 'Process', href: '#process' },
    { label: 'Cost Estimator', href: '#estimator' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0A0A0B]/95 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl' 
          : 'bg-gradient-to-b from-[#0A0A0B]/95 via-[#0A0A0B]/70 to-transparent py-5'
      }`}
    >
      {/* Top micro bar for phone & announcement */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 hidden lg:flex items-center justify-between text-xs text-white/60 border-b border-white/10 pb-2">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5 text-white/80">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Accepting Priority Site Consultations
          </span>
          <span className="text-white/20">|</span>
          <span className="flex items-center gap-1.5 text-white/70">
            <Shield className="w-3.5 h-3.5 text-[#C5A059]" />
            10-Year Structural & Hardware Warranty
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a 
            href={`tel:${COMPANY_INFO.phone}`} 
            className="flex items-center gap-1.5 text-white/70 hover:text-[#C5A059] transition-colors"
            id="nav-top-phone"
          >
            <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Direct Line: <strong className="text-white font-medium">{COMPANY_INFO.phoneDisplay}</strong></span>
          </a>
          <a 
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            id="nav-top-whatsapp"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Direct</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a 
            href="#hero" 
            onClick={(e) => handleNavClick(e, '#hero')}
            className="group flex items-center gap-3.5"
            id="brand-logo-link"
          >
            <div className="w-10 h-10 bg-[#C5A059] flex items-center justify-center font-serif font-bold text-black text-xl shrink-0 shadow-lg shadow-[#C5A059]/20 group-hover:bg-[#d4af37] transition-all">
              DJ
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-white group-hover:text-[#C5A059] transition-colors leading-tight">
                DJ CONSTRUCTION
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-[#C5A059] font-semibold uppercase">
                & INTERIORS
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-1.5 text-xs xl:text-sm uppercase tracking-wider font-medium transition-all relative ${
                    isActive 
                      ? 'text-[#C5A059] font-semibold' 
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                  id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#C5A059]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 border border-emerald-500/30 bg-emerald-950/20 text-emerald-400 hover:bg-emerald-950/50 hover:border-emerald-500/60 transition-all"
              title="Chat on WhatsApp"
              id="nav-quick-whatsapp-btn"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              onClick={() => onOpenQuoteModal()}
              className="group inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black bg-[#C5A059] hover:bg-[#d4af37] shadow-lg shadow-[#C5A059]/20 hover:shadow-[#C5A059]/40 transition-all active:scale-[0.98]"
              id="nav-free-quote-btn"
            >
              <Sparkles className="w-3.5 h-3.5 text-black" />
              <span>Free Consultation</span>
              <ChevronRight className="w-3.5 h-3.5 text-black group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => onOpenQuoteModal()}
              className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black bg-[#C5A059]"
              id="nav-mobile-quick-quote"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-[#111112] border border-white/10 text-white/80 hover:text-white"
              aria-label="Toggle Navigation Menu"
              id="nav-mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          id="mobile-drawer"
          className="lg:hidden bg-[#0A0A0B] border-b border-white/10 px-4 pt-4 pb-6 mt-3 shadow-2xl animate-in slide-in-from-top duration-200"
        >
          <div className="space-y-1 mb-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center justify-between px-3 py-2.5 text-xs uppercase tracking-wider font-medium text-white/80 hover:bg-white/5 hover:text-[#C5A059] transition-all"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-white/40" />
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#111112] border border-white/10 text-xs font-semibold text-white/90"
              >
                <Phone className="w-4 h-4 text-[#C5A059]" />
                <span>Call Now</span>
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-3 bg-emerald-950/40 border border-emerald-500/40 text-xs font-semibold text-emerald-400"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#C5A059] hover:bg-[#d4af37] text-black font-bold text-xs uppercase tracking-widest shadow-lg"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book Free Site Consultation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
