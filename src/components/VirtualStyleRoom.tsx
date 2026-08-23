import React, { useState } from 'react';
import { Sparkles, Layers, Eye, CheckCircle2, ArrowRight, Palette, Sliders } from 'lucide-react';

interface VirtualStyleRoomProps {
  onOpenConsultationWithStyle: (styleName: string) => void;
}

const STYLES_PRESETS = [
  {
    id: 'italian-modern',
    name: 'Italian Contemporary Luxury',
    tagline: 'Bold contrasts, book-matched marble & warm bronze metallic accents',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    primaryMaterial: 'Statuario Italian Marble',
    woodTone: 'Smoked Walnut Veneer',
    metalFinish: 'Brushed Champagne Bronze',
    lightingTone: '2700K Warm Ambient Cove + Magnetic Tracks',
    idealFor: 'Luxury Living Rooms, Master Suites & Penthouses'
  },
  {
    id: 'nordic-minimalist',
    name: 'Warm Scandinavian Minimalist',
    tagline: 'Clean architectural lines, light ash woods & airy daylight optimization',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    primaryMaterial: 'Calacatta White Quartz',
    woodTone: 'Natural Light Ash & White Oak',
    metalFinish: 'Matte Charcoal Steel',
    lightingTone: '3000K Soft Natural Illumination',
    idealFor: 'Modern Duplexes, Modular Kitchens & Urban Flats'
  },
  {
    id: 'neo-classical',
    name: 'Grand Neo-Classical Opulence',
    tagline: 'Timeless wall mouldings, travertine stone & regal chandeliers',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    primaryMaterial: 'Roman Travertine Stone',
    woodTone: 'Dark Mahogany & Teak',
    metalFinish: 'Antique Gold & Brass Leafing',
    lightingTone: 'Dimmable Layered Sconces & Chandeliers',
    idealFor: 'Independent Villas, Grand Dining Halls & Foyers'
  },
  {
    id: 'executive-corporate',
    name: 'Executive Biophilic Modern',
    tagline: 'Acoustic fluted slats, frameless double-glazing & living green walls',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    primaryMaterial: 'Micro-cement & Acoustic Felt',
    woodTone: 'Teak Architectural Louvers',
    metalFinish: 'Anodized Black Aluminum',
    lightingTone: 'Smart DALI Tunable Circadian LED Panels',
    idealFor: 'Boardrooms, Tech Headquarters & Executive Cabins'
  }
];

export const VirtualStyleRoom: React.FC<VirtualStyleRoomProps> = ({ onOpenConsultationWithStyle }) => {
  const [selectedStyleIndex, setSelectedStyleIndex] = useState(0);
  const current = STYLES_PRESETS[selectedStyleIndex];

  return (
    <section className="py-20 lg:py-24 bg-[#0A0A0B] text-white/90 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#111112] border border-white/10 text-[#C5A059] text-xs font-bold uppercase tracking-[0.25em]">
            <Palette className="w-4 h-4" />
            <span>Interactive Design Lab</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Explore Your Aesthetic{' '}
            <span className="font-serif italic font-normal text-[#C5A059]">
              Design Palette
            </span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base">
            Select an archetype to preview our signature material harmonies, lighting temperatures, and bespoke craftsmanship combinations.
          </p>
        </div>

        {/* Style Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {STYLES_PRESETS.map((style, idx) => {
            const isSelected = selectedStyleIndex === idx;
            return (
              <button
                key={style.id}
                onClick={() => setSelectedStyleIndex(idx)}
                className={`p-4 border text-left transition-all ${
                  isSelected
                    ? 'bg-[#111112] border-[#C5A059] shadow-xl text-white'
                    : 'bg-[#0E0E10] border-white/10 text-white/60 hover:text-white'
                }`}
              >
                <span className={`text-[10px] font-bold uppercase tracking-[0.2em] block mb-1 ${isSelected ? 'text-[#C5A059]' : 'text-white/40'}`}>
                  Style 0{idx + 1}
                </span>
                <h4 className="text-xs sm:text-sm font-bold truncate">
                  {style.name}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Visual Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#111112] p-6 sm:p-8 lg:p-10 border border-white/10 shadow-2xl">
          
          {/* Left: High-Res Image Preview with Overlay */}
          <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[450px] overflow-hidden bg-stone-950 border border-white/10 group">
            <img
              src={current.image}
              alt={current.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="px-3 py-1 bg-[#C5A059] text-black text-[10px] font-bold uppercase tracking-widest inline-block">
                3D Visualizer Archetype
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-serif">{current.name}</h3>
              <p className="text-xs sm:text-sm text-white/70">{current.tagline}</p>
            </div>
          </div>

          {/* Right: Material & Lighting Breakdown */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-bold">Material Specification</span>
              <h4 className="text-2xl font-bold text-white mt-1">Signature Finishes & Harmony</h4>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="p-3 bg-white/5 border border-white/10">
                <span className="text-white/40 text-[10px] uppercase tracking-wider block">Primary Stone / Surface</span>
                <strong className="text-white font-semibold">{current.primaryMaterial}</strong>
              </div>

              <div className="p-3 bg-white/5 border border-white/10">
                <span className="text-white/40 text-[10px] uppercase tracking-wider block">Architectural Woodwork</span>
                <strong className="text-white font-semibold">{current.woodTone}</strong>
              </div>

              <div className="p-3 bg-white/5 border border-white/10">
                <span className="text-white/40 text-[10px] uppercase tracking-wider block">Metallic Trims & Hardware</span>
                <strong className="text-white font-semibold">{current.metalFinish}</strong>
              </div>

              <div className="p-3 bg-white/5 border border-white/10">
                <span className="text-white/40 text-[10px] uppercase tracking-wider block">Lighting Mood & CCT</span>
                <strong className="text-white font-semibold">{current.lightingTone}</strong>
              </div>

              <div className="p-3 bg-[#C5A059]/10 border border-[#C5A059]/30">
                <span className="text-[#C5A059] text-[10px] uppercase tracking-wider block font-bold">Recommended Application</span>
                <span className="text-white/90 font-medium">{current.idealFor}</span>
              </div>
            </div>

            <button
              onClick={() => onOpenConsultationWithStyle(current.name)}
              className="w-full py-4 bg-[#C5A059] hover:bg-[#d4af37] text-black font-bold text-xs uppercase tracking-widest shadow-lg shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Design My Space in this Style</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
