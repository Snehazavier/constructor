import React from 'react';
import { 
  X, 
  CheckCircle, 
  Clock, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  ArrowRight,
  MessageCircle
} from 'lucide-react';
import { ServiceItem } from '../types';
import { COMPANY_INFO } from '../data/companyData';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onBookService }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-[#111112] border border-white/10 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header with Image */}
        <div className="relative h-60 sm:h-72 shrink-0 bg-black overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111112] via-[#111112]/50 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 bg-black/70 border border-white/10 text-white/80 hover:text-white hover:bg-black transition-all"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <span className="px-3 py-1 bg-[#C5A059] text-black text-[10px] uppercase font-bold tracking-wider mb-2 inline-block">
              {service.category} Solution
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-white/80 text-xs sm:text-sm leading-relaxed">
          
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C5A059] font-bold mb-2">
              Overview & Methodology
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
              {service.fullDesc}
            </p>
          </div>

          {/* Key Inclusions */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C5A059] font-bold">
              Key Inclusions & Specifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 bg-[#0E0E10] border border-white/10">
                  <CheckCircle className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <span className="text-white/80">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables & Warranty */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-[#0E0E10] border border-white/10 space-y-2">
              <span className="text-[11px] font-bold text-white/50 uppercase tracking-wider block">
                Deliverables & Handover
              </span>
              <ul className="space-y-1.5 text-xs text-white/70">
                {service.deliverables.map((del, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#C5A059]/5 border border-[#C5A059]/30 space-y-2">
              <span className="text-[11px] font-bold text-[#C5A059] uppercase tracking-wider block">
                Timeline & Assurance
              </span>
              <p className="text-xs text-white/70">
                Typical Turnaround: <strong className="text-white">{service.duration}</strong>
              </p>
              <p className="text-xs text-white/70">
                Structural / Hardware Warranty: <strong className="text-white">10-Year Backed</strong>
              </p>
              {service.startingPrice && (
                <p className="text-xs text-white/70 pt-1">
                  Indicative Base: <strong className="text-[#C5A059]">{service.startingPrice}</strong>
                </p>
              )}
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-5 sm:p-6 bg-[#0E0E10] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(`Hello DJ Construction! I am interested in ${service.title}. Please provide more details.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 font-semibold text-xs hover:bg-emerald-900/40 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat about {service.title}</span>
          </a>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-5 py-3 bg-white/5 border border-white/10 text-white/70 text-xs font-semibold hover:text-white"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onBookService(service.title);
              }}
              className="w-1/2 sm:w-auto px-6 py-3 bg-[#C5A059] hover:bg-[#d4af37] text-black font-bold text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Book Site Visit</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
