import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Sparkles, 
  Star, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
  Maximize2
} from 'lucide-react';
import { ProjectItem } from '../types';
import { COMPANY_INFO } from '../data/companyData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onConsultationRequest: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onConsultationRequest }) => {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  if (!project) return null;

  const images = project.galleryImages && project.galleryImages.length > 0
    ? project.galleryImages
    : [project.image];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-[#111112] border border-white/10 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="p-4 sm:px-6 bg-[#0E0E10] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-[#C5A059] text-black text-[11px] font-bold uppercase tracking-wider">
              {project.category}
            </span>
            <div className="flex items-center gap-1.5 text-white/60 text-xs">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{project.location}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-white/5 border border-white/10 text-white/70 hover:text-white transition-all"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-white/80">
          
          {/* Main Photo Gallery Hero */}
          <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden bg-black border border-white/10">
            <img
              src={images[activePhotoIdx]}
              alt={project.title}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            
            {/* Gallery Navigation Controls */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/70 border border-white/10 text-white hover:bg-black"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActivePhotoIdx((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/70 border border-white/10 text-white hover:bg-black"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span className="bg-black/70 border border-white/10 px-3 py-1">
                Photo {activePhotoIdx + 1} of {images.length}
              </span>
              <span className="bg-[#C5A059] text-black font-bold px-3 py-1">
                Delivered {project.year}
              </span>
            </div>
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`w-20 h-14 overflow-hidden shrink-0 border-2 transition-all ${
                    activePhotoIdx === idx ? 'border-[#C5A059] scale-105 shadow-md' : 'border-white/10 opacity-60'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Project Title & Narrative */}
          <div className="space-y-3">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              {project.title}
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Specs & Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 bg-[#0E0E10] border border-white/10">
              <span className="text-[11px] text-white/50 uppercase font-bold tracking-wider block">Total Area</span>
              <strong className="text-sm text-white font-medium">{project.area}</strong>
            </div>
            <div className="p-3.5 bg-[#0E0E10] border border-white/10">
              <span className="text-[11px] text-white/50 uppercase font-bold tracking-wider block">Execution Window</span>
              <strong className="text-sm text-white font-medium">{project.duration}</strong>
            </div>
            <div className="p-3.5 bg-[#0E0E10] border border-white/10">
              <span className="text-[11px] text-white/50 uppercase font-bold tracking-wider block">Location</span>
              <strong className="text-sm text-white font-medium truncate block">{project.location}</strong>
            </div>
            <div className="p-3.5 bg-[#0E0E10] border border-white/10">
              <span className="text-[11px] text-white/50 uppercase font-bold tracking-wider block">Project Status</span>
              <strong className="text-sm text-emerald-400 font-medium">100% Completed</strong>
            </div>
          </div>

          {/* Execution Scope List */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C5A059] font-bold">
              Scope of Turnkey Execution
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.scope.map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 p-3 bg-[#0E0E10] border border-white/10 text-xs text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Project Highlight Seal */}
          <div className="p-4 bg-[#C5A059]/10 border border-[#C5A059]/30 text-xs sm:text-sm text-[#C5A059]">
            <strong className="font-bold">Project Highlight:</strong> {project.highlight}
          </div>

          {/* Client Testimonial if available */}
          {project.clientReview && (
            <div className="p-5 bg-[#0E0E10] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-white/50">
                  Client Verdict
                </span>
                <div className="flex items-center gap-0.5 text-[#C5A059]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs sm:text-sm italic text-white/80">
                "{project.clientReview.quote}"
              </p>
              <span className="block text-xs font-bold text-white">
                — {project.clientReview.author}
              </span>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-5 sm:p-6 bg-[#0E0E10] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-white/50 hidden sm:inline">
            Love this aesthetic? We can customize this layout for your space.
          </span>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-5 py-3 bg-white/5 border border-white/10 text-white/70 text-xs font-semibold hover:text-white"
            >
              Back to Gallery
            </button>
            <button
              onClick={() => {
                onClose();
                onConsultationRequest(project.title);
              }}
              className="w-1/2 sm:w-auto px-6 py-3 bg-[#C5A059] hover:bg-[#d4af37] text-black font-bold text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Get Similar Quote</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
