import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  Send, 
  Phone, 
  MessageCircle, 
  ShieldCheck 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '../data/companyData';
import { SERVICES_DATA } from '../data/servicesData';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  initialMessage?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ 
  isOpen, 
  onClose, 
  initialService, 
  initialMessage 
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(initialService || 'Residential Construction');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState(initialMessage || '');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.5 },
          colors: ['#d4af37', '#e5c07b', '#ffffff']
        });
      } catch (e) {}
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-[#111112] border border-white/10 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-[#0E0E10] border border-white/10 text-white/70 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 bg-emerald-950 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Consultation Booked!</h3>
            <p className="text-white/70 text-xs sm:text-sm max-w-sm mx-auto">
              Our lead architect has received your details. We will contact you at <strong>{phone}</strong> to confirm the site visit time.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-3 bg-[#C5A059] text-black font-bold text-xs uppercase tracking-widest"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Complimentary On-Site Survey</span>
              </div>
              <h3 className="text-2xl font-bold text-white">Book Free Consultation</h3>
              <p className="text-xs text-white/50">Get floor plan advice, 3D render ideas & estimated BOQ.</p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="text-xs font-bold text-white/70 block mb-1 uppercase tracking-wider">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-2.5 text-xs sm:text-sm focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-white/70 block mb-1 uppercase tracking-wider">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-2.5 text-xs sm:text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-white/70 block mb-1 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-2.5 text-xs sm:text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-white/70 block mb-1 uppercase tracking-wider">Service Required</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-2.5 text-xs focus:outline-none"
                  >
                    {SERVICES_DATA.map((s) => (
                      <option key={s.id} value={s.title} className="bg-stone-900 text-white">{s.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-white/70 block mb-1 uppercase tracking-wider">Project City / Area</label>
                  <input
                    type="text"
                    placeholder="City or Neighborhood"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-2.5 text-xs sm:text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-white/70 block mb-1 uppercase tracking-wider">Notes / Preferences</label>
                <textarea
                  rows={2}
                  placeholder="Plot size, carpet area, approximate move-in date..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-2 text-xs sm:text-sm focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#C5A059] hover:bg-[#d4af37] text-black font-bold text-xs uppercase tracking-widest shadow-xl shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? <span>Processing...</span> : (
                <>
                  <Send className="w-4 h-4 text-black" />
                  <span>Confirm Free Site Visit</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
