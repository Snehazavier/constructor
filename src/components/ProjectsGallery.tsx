import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Maximize2, 
  Sparkles, 
  Calendar, 
  Layers, 
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Star
} from 'lucide-react';
import { ProjectItem, ProjectCategory } from '../types';
import { PROJECTS_DATA } from '../data/projectsData';

interface ProjectsGalleryProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenConsultation: () => void;
}

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({ onSelectProject, onOpenConsultation }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'Residential', label: 'Residential' },
    { id: 'Commercial', label: 'Commercial' },
    { id: 'Interior', label: 'Interior' },
    { id: 'Kitchen', label: 'Kitchen' },
    { id: 'Bedroom', label: 'Bedroom' },
    { id: 'Living Room', label: 'Living Room' },
    { id: 'Office', label: 'Office' }
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 lg:py-28 bg-[#0A0A0B] text-white/90 relative border-t border-white/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#111112] border border-white/10 text-[#C5A059] text-xs font-bold uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Our Architectural &{' '}
            <span className="font-serif italic font-normal text-[#C5A059]">
              Interior Projects
            </span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            Explore our curated showcase of completed residential estates, corporate headquarters, luxury modular kitchens, and signature master suites.
          </p>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#C5A059] text-black shadow-lg shadow-[#C5A059]/20'
                  : 'bg-[#111112] text-white/60 hover:text-white hover:bg-white/5 border border-white/10'
              }`}
              id={`project-filter-${cat.id.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-[#111112] border border-white/10 hover:border-[#C5A059]/60 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#C5A059]/10 transition-all duration-300 flex flex-col justify-between cursor-pointer"
              onClick={() => onSelectProject(project)}
              id={`project-card-${project.id}`}
            >
              {/* Image Container with Zoom & Overlay */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-stone-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111112] via-[#111112]/20 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-bold text-[#C5A059] uppercase tracking-widest">
                  {project.category}
                </div>

                {/* Quick Expand Icon */}
                <div className="absolute top-4 right-4 w-9 h-9 bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 group-hover:text-[#C5A059] group-hover:scale-110 transition-all">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Area & Duration Tag */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] text-white/80 bg-black/70 backdrop-blur-md px-3 py-1.5 border border-white/10">
                  <span className="font-semibold">{project.area}</span>
                  <span className="text-white/30">•</span>
                  <span>{project.duration} Execution</span>
                  <span className="text-white/30">•</span>
                  <span className="text-[#C5A059] font-medium">{project.year}</span>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-white/50 text-xs mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>{project.location}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-[#C5A059] transition-colors line-clamp-1">
                    {project.title}
                  </h3>

                  <p className="text-white/60 text-xs sm:text-sm line-clamp-2 mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Project Specs Preview */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#C5A059] group-hover:underline inline-flex items-center gap-1">
                    <span>View Case Study & Photos</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                  
                  {project.clientReview && (
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current text-[#C5A059]" />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Portfolio Action Banner */}
        <div className="text-center bg-[#111112] p-8 border border-white/10 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="text-left space-y-1">
            <h4 className="text-lg sm:text-xl font-bold text-white">Have a specific architectural drawing or design idea in mind?</h4>
            <p className="text-xs sm:text-sm text-white/60">Upload your floor plan or schedule an architect review for free.</p>
          </div>
          <button
            onClick={onOpenConsultation}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 bg-[#C5A059] hover:bg-[#d4af37] text-black font-bold text-xs uppercase tracking-widest transition-all"
          >
            <span>Discuss Your Space</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
