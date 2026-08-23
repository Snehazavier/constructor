import React, { useState } from 'react';
import { 
  Calculator, 
  Sparkles, 
  CheckCircle, 
  MessageCircle, 
  DollarSign, 
  Building, 
  Home, 
  Layers, 
  Briefcase, 
  ArrowRight,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface CostCalculatorProps {
  onOpenConsultationWithEstimate: (estimateSummary: string) => void;
}

export const CostCalculator: React.FC<CostCalculatorProps> = ({ onOpenConsultationWithEstimate }) => {
  const [projectType, setProjectType] = useState<'residential' | 'commercial' | 'interior' | 'renovation'>('residential');
  const [areaSqFt, setAreaSqFt] = useState<number>(1800);
  const [qualityTier, setQualityTier] = useState<'standard' | 'premium' | 'luxury'>('premium');
  
  // Add-ons
  const [includeKitchen, setIncludeKitchen] = useState<boolean>(true);
  const [includeFalseCeiling, setIncludeFalseCeiling] = useState<boolean>(true);
  const [includeFurniture, setIncludeFurniture] = useState<boolean>(true);
  const [includeAutomation, setIncludeAutomation] = useState<boolean>(false);
  const [includePaintingFlooring, setIncludePaintingFlooring] = useState<boolean>(true);

  // Base rates per sq.ft based on project type & quality tier
  const baseRates = {
    residential: { standard: 1750, premium: 2350, luxury: 3200 },
    commercial: { standard: 1550, premium: 2100, luxury: 2900 },
    interior: { standard: 1100, premium: 1750, luxury: 2600 },
    renovation: { standard: 950, premium: 1450, luxury: 2200 }
  };

  const currentBaseRate = baseRates[projectType][qualityTier];
  let calculatedCost = areaSqFt * currentBaseRate;

  // Addon computations
  let addonCost = 0;
  if (includeKitchen) addonCost += (qualityTier === 'luxury' ? 350000 : qualityTier === 'premium' ? 240000 : 160000);
  if (includeFalseCeiling) addonCost += areaSqFt * (qualityTier === 'luxury' ? 140 : qualityTier === 'premium' ? 110 : 85);
  if (includeFurniture) addonCost += areaSqFt * (qualityTier === 'luxury' ? 450 : qualityTier === 'premium' ? 300 : 200);
  if (includeAutomation) addonCost += (qualityTier === 'luxury' ? 250000 : 150000);
  if (includePaintingFlooring) addonCost += areaSqFt * (qualityTier === 'luxury' ? 220 : qualityTier === 'premium' ? 160 : 110);

  const totalCost = calculatedCost + addonCost;
  const lowerBracket = Math.round(totalCost * 0.95);
  const upperBracket = Math.round(totalCost * 1.08);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const projectLabels = {
    residential: 'Residential Villa / Home Construction',
    commercial: 'Commercial Office / Retail Space',
    interior: 'Luxury Interior Design & Fit-Out',
    renovation: 'Complete Turnkey Renovation'
  };

  const tierLabels = {
    standard: 'Classic Premium (Tier-1 Materials)',
    premium: 'Luxury Signature (Italian Marble & German Hardware)',
    luxury: 'Ultra Luxe Bespoke (Designer Masterpieces)'
  };

  const estimateSummaryText = `Estimated Project Budget for ${projectLabels[projectType]} (${areaSqFt} sq.ft, ${tierLabels[qualityTier]}): approx. ${formatCurrency(lowerBracket)} – ${formatCurrency(upperBracket)}`;

  const handleWhatsAppShare = () => {
    const message = `Hello DJ Construction & Interiors! I used your online estimator:\n- Project: ${projectLabels[projectType]}\n- Area: ${areaSqFt} sq.ft\n- Tier: ${tierLabels[qualityTier]}\n- Estimated Budget: ${formatCurrency(lowerBracket)} - ${formatCurrency(upperBracket)}\n\nI would like to book a site visit to discuss exact BOQ.`;
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="estimator" className="py-20 lg:py-28 bg-[#0A0A0B] text-white/90 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#111112] border border-white/10 text-[#C5A059] text-xs font-bold uppercase tracking-[0.25em]">
            <Calculator className="w-4 h-4" />
            <span>Transparent Budgeting</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Instant Project Cost{' '}
            <span className="font-serif italic font-normal text-[#C5A059]">
              Estimator
            </span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            Get an instant realistic budget bracket for your construction or interior project based on live market material and workmanship rates.
          </p>
        </div>

        {/* Main Calculator Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-[#111112] p-6 sm:p-8 border border-white/10 space-y-8 shadow-2xl">
            
            {/* 1. Project Type */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-[0.2em] text-white/70 block">
                1. Select Project Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'residential', label: 'Residential', icon: Home },
                  { id: 'interior', label: 'Interiors', icon: Layers },
                  { id: 'commercial', label: 'Commercial', icon: Briefcase },
                  { id: 'renovation', label: 'Renovation', icon: RotateCcw }
                ].map((type) => {
                  const Icon = type.icon;
                  const isSelected = projectType === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setProjectType(type.id as any)}
                      className={`p-3.5 border text-center transition-all flex flex-col items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#C5A059] text-black font-bold border-[#C5A059] shadow-md shadow-[#C5A059]/15'
                          : 'bg-[#0E0E10] text-white/70 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Carpet / Built-up Area Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                  2. Project Area (Sq.Ft)
                </label>
                <span className="text-base font-serif font-bold text-[#C5A059] bg-[#0E0E10] px-3.5 py-1 border border-white/10">
                  {areaSqFt.toLocaleString()} sq.ft
                </span>
              </div>
              
              <input
                type="range"
                min="500"
                max="10000"
                step="50"
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-none appearance-none cursor-pointer accent-[#C5A059]"
              />

              <div className="flex justify-between text-[11px] text-white/40 font-medium">
                <span>500 sq.ft (Studio/1BHK)</span>
                <span>2,500 sq.ft (3BHK/Villa)</span>
                <span>10,000+ sq.ft (Estate/Commercial)</span>
              </div>
            </div>

            {/* 3. Finishing Quality Tier */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-[0.2em] text-white/70 block">
                3. Material & Finishing Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    id: 'standard',
                    title: 'Classic',
                    desc: 'A-grade ISI steel, vitrified tiles, acrylic modular units'
                  },
                  {
                    id: 'premium',
                    title: 'Luxury Signature',
                    desc: 'Italian marble touches, German hardware, veneer panels'
                  },
                  {
                    id: 'luxury',
                    title: 'Ultra Luxe',
                    desc: 'Statuario marble, custom teak millwork, smart automation'
                  }
                ].map((tier) => {
                  const isSelected = qualityTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      onClick={() => setQualityTier(tier.id as any)}
                      className={`p-3.5 border text-left transition-all ${
                        isSelected
                          ? 'bg-white/10 border-[#C5A059] shadow-lg text-white'
                          : 'bg-[#0E0E10] border-white/10 text-white/60 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-xs font-bold ${isSelected ? 'text-[#C5A059]' : 'text-white/80'}`}>
                          {tier.title}
                        </span>
                        {isSelected && <CheckCircle className="w-3.5 h-3.5 text-[#C5A059]" />}
                      </div>
                      <p className="text-[11px] text-white/50 leading-tight">
                        {tier.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Optional Add-ons */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-[0.2em] text-white/70 block">
                4. Select Scope Inclusions & Add-ons
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {[
                  { state: includeKitchen, setter: setIncludeKitchen, label: 'Modular Kitchen with Hardware' },
                  { state: includeFalseCeiling, setter: setIncludeFalseCeiling, label: 'Designer False Ceiling & Lights' },
                  { state: includeFurniture, setter: setIncludeFurniture, label: 'Custom Wardrobes & Millwork' },
                  { state: includePaintingFlooring, setter: setIncludePaintingFlooring, label: 'Luxury Marble/Tile & Paint' },
                  { state: includeAutomation, setter: setIncludeAutomation, label: 'Smart Home Automation Package' }
                ].map((addon, i) => (
                  <label
                    key={i}
                    className={`flex items-center gap-3 p-3 border cursor-pointer transition-all ${
                      addon.state
                        ? 'bg-white/5 border-[#C5A059]/60 text-white'
                        : 'bg-[#0E0E10] border-white/10 text-white/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={addon.state}
                      onChange={(e) => addon.setter(e.target.checked)}
                      className="w-4 h-4 text-[#C5A059] focus:ring-0 bg-stone-900 border-white/20 accent-[#C5A059]"
                    />
                    <span>{addon.label}</span>
                  </label>
                ))}
              </div>
            </div>

          </div>

          {/* Real-Time Estimated Summary Panel */}
          <div className="lg:col-span-5 bg-[#111112] p-6 sm:p-8 border-2 border-[#C5A059]/60 shadow-2xl space-y-6 lg:sticky lg:top-28">
            
            <div className="border-b border-white/10 pb-5">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A059] block">
                Live Cost Estimation Bracket
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-2">
                {formatCurrency(lowerBracket)} – {formatCurrency(upperBracket)}
              </h3>
              <span className="text-xs text-white/50 block mt-1">
                Estimated rate: ~₹{Math.round(totalCost / areaSqFt)} / sq.ft all-inclusive
              </span>
            </div>

            {/* Breakdown Items */}
            <div className="space-y-3 text-xs text-white/80">
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-white/50">Selected Scope:</span>
                <span className="font-semibold text-white">{projectLabels[projectType]}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-white/50">Total Area:</span>
                <span className="font-semibold text-white">{areaSqFt.toLocaleString()} sq.ft</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-white/50">Quality Standard:</span>
                <span className="font-semibold text-[#C5A059]">{qualityTier.toUpperCase()}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-white/50">Warranty Coverage:</span>
                <span className="font-semibold text-emerald-400">10-Year Structural & Hardware</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => onOpenConsultationWithEstimate(estimateSummaryText)}
                className="w-full py-4 bg-[#C5A059] hover:bg-[#d4af37] text-black font-bold text-xs uppercase tracking-widest shadow-xl shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-2"
                id="estimator-submit-quote-btn"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>Lock This Quote & Book Site Visit</span>
              </button>

              <button
                onClick={handleWhatsAppShare}
                className="w-full py-3.5 bg-emerald-950/40 hover:bg-emerald-950/70 border border-emerald-500/50 text-emerald-400 font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                id="estimator-whatsapp-share-btn"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Estimate to WhatsApp</span>
              </button>
            </div>

            <div className="pt-2 flex items-center gap-2 text-[11px] text-white/50">
              <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span>Exact pricing is confirmed via formal itemized BOQ during on-site laser survey.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
