import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const QuickContactFloating: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="pointer-events-auto p-3 bg-[#111112] border border-white/10 text-white/70 hover:text-[#C5A059] hover:border-[#C5A059] shadow-xl backdrop-blur-md transition-all active:scale-95"
          title="Scroll to Top"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Floating Call Button */}
      <a
        href={`tel:${COMPANY_INFO.phone}`}
        className="pointer-events-auto p-3.5 bg-[#C5A059] hover:bg-[#d4af37] text-black shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center border border-[#C5A059]"
        title="Call DJ Construction & Interiors"
        aria-label="Call Now"
      >
        <Phone className="w-5 h-5 fill-current text-black" />
      </a>

      {/* Floating WhatsApp Button with Notification Pulse */}
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto relative p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center border border-emerald-400/40 group"
        title="Chat on WhatsApp"
        aria-label="WhatsApp Chat"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#C5A059] rounded-full border-2 border-[#0A0A0B] animate-ping" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#C5A059] rounded-full border-2 border-[#0A0A0B]" />
        <MessageCircle className="w-5 h-5 fill-current" />
      </a>

    </div>
  );
};
