import React, { useState } from 'react';
import { 
  Star, 
  Sparkles, 
  Quote, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  ShieldCheck,
  Building
} from 'lucide-react';
import { TESTIMONIALS, FAQS, COMPANY_INFO } from '../data/companyData';

export const TestimonialsSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-[#0A0A0B] text-white/90 relative border-t border-white/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#111112] border border-white/10 text-[#C5A059] text-xs font-bold uppercase tracking-[0.25em]">
            <Sparkles className="w-4 h-4" />
            <span>Client Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Trusted by 650+ Proud{' '}
            <span className="font-serif italic font-normal text-[#C5A059]">
              Homeowners & Enterprises
            </span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            Read authentic feedback from families and business leaders who trusted us with their construction, architectural builds, and interior spaces.
          </p>
        </div>

        {/* Testimonials 4-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-20">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="p-8 bg-[#111112] border border-white/10 hover:border-[#C5A059]/50 transition-all duration-300 relative flex flex-col justify-between shadow-xl"
            >
              <div className="space-y-4">
                {/* Top Rating & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-[#C5A059]" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#C5A059]/20" />
                </div>

                <p className="text-white/80 text-sm sm:text-base leading-relaxed italic">
                  "{review.content}"
                </p>
              </div>

              {/* Author & Project Meta */}
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#C5A059]/50"
                  loading="lazy"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white truncate">
                      {review.name}
                    </h4>
                    {review.verified && (
                      <span className="flex items-center gap-1 text-[10px] text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 border border-[#C5A059]/30 shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified Client
                      </span>
                    )}
                  </div>
                  <span className="block text-xs text-white/50 truncate">
                    {review.role} • {review.location}
                  </span>
                  <span className="block text-[11px] text-[#C5A059] font-medium truncate mt-0.5">
                    {review.projectType}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQs Accordion Section */}
        <div className="max-w-4xl mx-auto pt-8 border-t border-white/10">
          <div className="text-center space-y-3 mb-10">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C5A059] font-bold">
              <HelpCircle className="w-4 h-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Everything You Need to Know Before Starting
            </h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-[#111112] border border-white/10 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 text-white/90 hover:text-white transition-colors"
                  >
                    <span className="font-semibold text-sm sm:text-base">
                      {faq.question}
                    </span>
                    <div className={`p-1.5 bg-white/5 text-[#C5A059] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-white/60 leading-relaxed border-t border-white/10 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
