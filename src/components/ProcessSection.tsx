import React, { useState } from 'react';
import { 
  MessageSquare, 
  MapPin, 
  Compass, 
  Calculator, 
  HardHat, 
  KeyRound, 
  Sparkles, 
  CheckCircle, 
  ArrowRight,
  Clock,
  ShieldAlert
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/companyData';
import { ProcessStep } from '../types';

interface ProcessSectionProps {
  onOpenConsultation: () => void;
}

const getStepIcon = (iconName: string) => {
  switch (iconName) {
    case 'MessageSquare': return MessageSquare;
    case 'MapPin': return MapPin;
    case 'Compass': return Compass;
    case 'Calculator': return Calculator;
    case 'HardHat': return HardHat;
    case 'KeyRound': return KeyRound;
    default: return HardHat;
  }
};

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenConsultation }) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const activeStep = PROCESS_STEPS[activeStepIndex];
  const ActiveIcon = getStepIcon(activeStep.icon);

  return (
    <section id="process" className="py-20 lg:py-28 bg-[#0A0A0B] text-white/90 relative overflow-hidden border-t border-white/10">
      
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#111112] border border-white/10 text-[#C5A059] text-xs font-bold uppercase tracking-[0.25em]">
            <Sparkles className="w-4 h-4" />
            <span>Structured Turnkey Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Our 6-Step Proven{' '}
            <span className="font-serif italic font-normal text-[#C5A059]">
              Execution Process
            </span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            From your first dream sketch to the day we hand over the keys, experience absolute transparency, milestone-linked payments, and zero surprises.
          </p>
        </div>

        {/* 6 Process Navigation Buttons on Top */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {PROCESS_STEPS.map((step, idx) => {
            const StepIcon = getStepIcon(step.icon);
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={step.stepNumber}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-4 border text-left transition-all duration-300 relative ${
                  isActive
                    ? 'bg-[#111112] border-[#C5A059] shadow-xl shadow-[#C5A059]/15'
                    : 'bg-[#0E0E10] border-white/10 hover:border-white/20 text-white/50 hover:text-white'
                }`}
                id={`process-step-tab-${step.stepNumber}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-bold font-serif ${isActive ? 'text-[#C5A059]' : 'text-white/40'}`}>
                    0{step.stepNumber}
                  </span>
                  <div className={`p-1.5 ${isActive ? 'bg-[#C5A059] text-black' : 'bg-white/5 text-white/50'}`}>
                    <StepIcon className="w-4 h-4" />
                  </div>
                </div>
                <h4 className={`text-xs sm:text-sm font-bold tracking-tight line-clamp-1 ${isActive ? 'text-white' : 'text-white/70'}`}>
                  {step.title}
                </h4>
                <span className="text-[10px] text-white/40 block mt-0.5">
                  {step.duration}
                </span>

                {isActive && (
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-2 bg-[#C5A059] [clip-path:polygon(50%_100%,0_0,100%_0)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Showcase Panel */}
        <div className="p-8 sm:p-12 bg-[#111112] border border-white/10 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#C5A059] text-black font-serif font-bold text-xl flex items-center justify-center shadow-lg">
                  0{activeStep.stepNumber}
                </div>
                <div>
                  <span className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-bold">
                    Stage {activeStep.stepNumber} of 6
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {activeStep.title}
                  </h3>
                </div>
              </div>

              <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                {activeStep.description}
              </p>

              {/* Deliverables List */}
              <div className="space-y-3 pt-2">
                <h5 className="text-xs uppercase tracking-[0.2em] text-white/50 font-bold">
                  Key Stage Deliverables & Assurances:
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeStep.deliverables.map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 p-3 bg-white/5 border border-white/10 text-xs text-white/90">
                      <CheckCircle className="w-4 h-4 text-[#C5A059] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step Navigation Controls */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  onClick={() => setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : PROCESS_STEPS.length - 1))}
                  className="px-4 py-3 bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white"
                >
                  ← Previous
                </button>
                <button
                  onClick={() => setActiveStepIndex((prev) => (prev < PROCESS_STEPS.length - 1 ? prev + 1 : 0))}
                  className="px-4 py-3 bg-white/10 hover:bg-[#C5A059] text-white hover:text-black text-xs font-bold uppercase tracking-wider transition-all"
                >
                  Next Stage →
                </button>
                <button
                  onClick={onOpenConsultation}
                  className="ml-auto px-6 py-3 bg-[#C5A059] text-black font-bold text-xs uppercase tracking-widest shadow-md hover:bg-[#d4af37] transition-all hidden sm:inline-flex items-center gap-2"
                >
                  <span>Start at Step 1</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

            {/* Right Visual Assurance Card */}
            <div className="lg:col-span-5 bg-[#0E0E10] p-6 sm:p-8 border border-white/10 space-y-6">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs text-white/50 uppercase tracking-[0.2em] font-semibold">Typical Duration</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C5A059] px-3 py-1 bg-[#C5A059]/10 border border-[#C5A059]/30">
                  <Clock className="w-3.5 h-3.5" />
                  {activeStep.duration}
                </span>
              </div>

              <div className="space-y-4 text-xs text-white/70">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </div>
                  <p>
                    <strong className="text-white block font-semibold">100% Quality Checkpoint</strong>
                    Each milestone is inspected and signed off before advancing to the subsequent stage.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </div>
                  <p>
                    <strong className="text-white block font-semibold">Real-Time Mobile Updates</strong>
                    Receive digital photo logs and milestone progress sheets on your private WhatsApp channel.
                  </p>
                </div>
              </div>

              <button
                onClick={onOpenConsultation}
                className="w-full py-4 bg-[#C5A059] hover:bg-[#d4af37] text-black font-bold text-xs uppercase tracking-widest shadow-lg shadow-[#C5A059]/20 transition-all text-center"
              >
                Schedule Site Visit for Step 1
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
