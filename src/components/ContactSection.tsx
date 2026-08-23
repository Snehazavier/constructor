import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Send, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck,
  Building,
  PhoneCall
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '../data/companyData';
import { SERVICES_DATA } from '../data/servicesData';
import { ContactFormData } from '../types';

interface ContactSectionProps {
  prefilledService?: string;
  prefilledMessage?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledService, prefilledMessage }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    service: prefilledService || 'Residential Construction',
    projectType: 'Independent Villa / Home',
    location: '',
    budgetRange: '₹20 Lakhs – ₹50 Lakhs',
    message: prefilledMessage || '',
    preferredTime: 'Morning (10:00 AM – 1:00 PM)'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, service: prefilledService }));
    }
    if (prefilledMessage) {
      setFormData((prev) => ({ ...prev, message: prefilledMessage }));
    }
  }, [prefilledService, prefilledMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate reliable form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#d4af37', '#e5c07b', '#ffffff', '#c59358']
        });
      } catch (err) {
        // Fallback gracefully
      }
    }, 900);
  };

  const handleWhatsAppDirect = () => {
    const text = `Hello DJ Construction & Interiors! My name is ${formData.name || 'Client'}. I am looking for *${formData.service}* in *${formData.location || 'my area'}*. Please arrange a free consultation call.`;
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#0A0A0B] text-white/90 relative overflow-hidden border-t border-white/10">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-[#C5A059]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#111112] border border-white/10 text-[#C5A059] text-xs font-bold uppercase tracking-[0.25em]">
            <Sparkles className="w-4 h-4" />
            <span>Connect with Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Schedule Your Free On-Site{' '}
            <span className="font-serif italic font-normal text-[#C5A059]">
              Consultation
            </span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            Speak directly with our senior civil architects and interior stylists. Get a 3D floor plan review and itemized budget estimate within 24 hours.
          </p>
        </div>

        {/* Quick Contact Buttons Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
          
          {/* Button 1: Call Now */}
          <a
            href={`tel:${COMPANY_INFO.phone}`}
            className="flex items-center justify-center gap-3 p-4 bg-[#111112] border border-white/10 hover:border-[#C5A059] text-white hover:text-[#C5A059] shadow-lg transition-all group"
            id="contact-call-now-btn"
          >
            <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-[10px] text-white/50 uppercase font-bold tracking-wider block">Instant Helpline</span>
              <strong className="text-sm font-semibold text-white group-hover:text-[#C5A059]">Call Now</strong>
            </div>
          </a>

          {/* Button 2: WhatsApp */}
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 p-4 bg-emerald-950/30 border border-emerald-500/40 hover:border-emerald-400 text-emerald-400 hover:bg-emerald-950/50 shadow-lg transition-all group"
            id="contact-whatsapp-btn"
          >
            <div className="w-10 h-10 bg-emerald-900/50 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-[10px] text-emerald-300/80 uppercase font-bold tracking-wider block">Chat on Mobile</span>
              <strong className="text-sm font-semibold text-emerald-300">WhatsApp</strong>
            </div>
          </a>

          {/* Button 3: Get a Free Quote */}
          <button
            onClick={() => {
              const formElement = document.getElementById('inquiry-form');
              formElement?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center justify-center gap-3 p-4 bg-[#C5A059] hover:bg-[#d4af37] text-black shadow-xl hover:shadow-[#C5A059]/30 transition-all"
            id="contact-get-quote-fast-btn"
          >
            <div className="w-10 h-10 bg-black/10 flex items-center justify-center text-black">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-[10px] text-black/70 uppercase font-bold tracking-wider block">Instant Booking</span>
              <strong className="text-sm font-bold uppercase tracking-wider">Get a Free Quote</strong>
            </div>
          </button>

        </div>

        {/* 2-Column Form & Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-[#111112] p-6 sm:p-10 border border-white/10 shadow-2xl relative" id="inquiry-form">
            
            {isSubmitted ? (
              <div className="text-center py-12 space-y-5">
                <div className="w-16 h-16 bg-emerald-950 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto shadow-xl">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Consultation Request Received!</h3>
                <p className="text-white/70 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Our senior project architect has been notified and will call you at <strong>{formData.phone}</strong> within 2 hours.
                </p>
                <div className="p-4 bg-white/5 border border-white/10 max-w-sm mx-auto text-xs text-white/60">
                  <span>Selected Service:</span> <strong className="text-[#C5A059]">{formData.service}</strong>
                </div>
                <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-3 bg-white/10 text-white hover:bg-white/20 text-xs font-bold uppercase tracking-wider"
                  >
                    Submit Another Inquiry
                  </button>
                  <button
                    onClick={handleWhatsAppDirect}
                    className="px-5 py-3 bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open in WhatsApp</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-white/10 pb-4 mb-2">
                  <h3 className="text-xl font-bold text-white">Project Consultation Form</h3>
                  <p className="text-xs text-white/50">Fill in your details for a complimentary 3D site consultation & itemized quote.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-[0.15em] block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajiv Malhotra"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-3 text-xs sm:text-sm focus:outline-none transition-all placeholder:text-white/30"
                      id="contact-form-name"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-[0.15em] block">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-3 text-xs sm:text-sm focus:outline-none transition-all placeholder:text-white/30"
                      id="contact-form-phone"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-[0.15em] block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rajiv@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-3 text-xs sm:text-sm focus:outline-none transition-all placeholder:text-white/30"
                      id="contact-form-email"
                    />
                  </div>

                  {/* Service Required */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-[0.15em] block">
                      Service Required *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-3 text-xs sm:text-sm focus:outline-none transition-all"
                      id="contact-form-service"
                    >
                      {SERVICES_DATA.map((srv) => (
                        <option key={srv.id} value={srv.title} className="bg-stone-900 text-white">
                          {srv.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* City / Location */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-[0.15em] block">
                      Project Location / City
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Sector 62 / Central Metropolis"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-3 text-xs sm:text-sm focus:outline-none transition-all placeholder:text-white/30"
                    />
                  </div>

                  {/* Preferred Time */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-[0.15em] block">
                      Preferred Call Time
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-3 text-xs sm:text-sm focus:outline-none transition-all"
                    >
                      <option value="Morning (10:00 AM – 1:00 PM)">Morning (10:00 AM – 1:00 PM)</option>
                      <option value="Afternoon (2:00 PM – 5:00 PM)">Afternoon (2:00 PM – 5:00 PM)</option>
                      <option value="Evening (5:00 PM – 8:00 PM)">Evening (5:00 PM – 8:00 PM)</option>
                      <option value="Immediate / ASAP">Immediate / ASAP</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-white/70 uppercase tracking-[0.15em] block">
                    Message / Project Details
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your plot size, carpet area, expected timeline, or specific interior preferences..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#0E0E10] border border-white/10 focus:border-[#C5A059] text-white px-4 py-3 text-xs sm:text-sm focus:outline-none transition-all placeholder:text-white/30"
                    id="contact-form-message"
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#C5A059] hover:bg-[#d4af37] text-black font-bold text-xs sm:text-sm uppercase tracking-widest shadow-xl shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  id="contact-form-submit-btn"
                >
                  {isSubmitting ? (
                    <span>Submitting Request...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-black" />
                      <span>Get a Free Quote & Site Visit</span>
                    </>
                  )}
                </button>

                <p className="text-center text-[11px] text-white/40">
                  🔒 We respect your privacy. No spam. 100% confidential consultation.
                </p>
              </form>
            )}

          </div>

          {/* Right Column: Office Info & Assurances */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-7 bg-[#111112] border border-white/10 space-y-6 shadow-xl">
              <h3 className="text-xl font-bold text-white">Office Headquarters</h3>
              
              <div className="space-y-4 text-xs sm:text-sm text-white/80">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 bg-[#0E0E10] border border-white/10 flex items-center justify-center text-[#C5A059] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block font-semibold">Corporate Experience Center</strong>
                    <p className="text-white/50 mt-0.5">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 bg-[#0E0E10] border border-white/10 flex items-center justify-center text-[#C5A059] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block font-semibold">Direct Enquiries</strong>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-[#C5A059] hover:underline">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 bg-[#0E0E10] border border-white/10 flex items-center justify-center text-[#C5A059] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block font-semibold">Email Specifications</strong>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-white/50 hover:text-white">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 bg-[#0E0E10] border border-white/10 flex items-center justify-center text-[#C5A059] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block font-semibold">Working Hours</strong>
                    <p className="text-white/50 mt-0.5">{COMPANY_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Areas Card */}
            <div className="p-6 bg-[#0E0E10] border border-white/10 space-y-3">
              <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#C5A059]">
                Areas We Actively Serve
              </span>
              <p className="text-xs text-white/70 leading-relaxed">
                Currently executing projects across Metropolitan Districts, Premium Suburbs, IT Corridors, Gated Villa Communities, and Commercial Hubs.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Residential Villas', 'Commercial Towers', 'Penthouse Makeovers', 'Turnkey 3BHK/4BHK', 'Retail Showrooms', 'Corporate Offices'].map((tag) => (
                  <span key={tag} className="text-[10px] font-medium bg-white/5 text-white/80 px-2.5 py-1 border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
