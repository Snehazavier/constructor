import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProjectsGallery } from './components/ProjectsGallery';
import { ProcessSection } from './components/ProcessSection';
import { CostCalculator } from './components/CostCalculator';
import { VirtualStyleRoom } from './components/VirtualStyleRoom';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ServiceModal } from './components/ServiceModal';
import { ProjectModal } from './components/ProjectModal';
import { ConsultationModal } from './components/ConsultationModal';
import { QuickContactFloating } from './components/QuickContactFloating';
import { ServiceItem, ProjectItem } from './types';
import { SERVICES_DATA } from './data/servicesData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [consultationPrefilledService, setConsultationPrefilledService] = useState<string>('');
  const [consultationPrefilledMessage, setConsultationPrefilledMessage] = useState<string>('');
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Scroll spy to update active section in navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'about', 'why-us', 'projects', 'process', 'estimator', 'reviews', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openConsultation = (service?: string, message?: string) => {
    setConsultationPrefilledService(service || '');
    setConsultationPrefilledMessage(message || '');
    setIsConsultationModalOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleSelectServiceByTitle = (title: string) => {
    const match = SERVICES_DATA.find((s) => s.title.toLowerCase() === title.toLowerCase());
    if (match) {
      setSelectedService(match);
    } else {
      scrollToSection('#services');
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0d10] text-[#e8e6e3] font-sans antialiased selection:bg-[#d4af37] selection:text-black">
      
      {/* Header Navigation */}
      <Navbar 
        onOpenQuoteModal={(service) => openConsultation(service)} 
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenConsultation={() => openConsultation()}
          onScrollToProjects={() => scrollToSection('#projects')}
          onScrollToEstimator={() => scrollToSection('#estimator')}
        />

        {/* 2. Services Section (All 15 services) */}
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
          onQuickQuote={(serviceTitle) => openConsultation(serviceTitle, `I would like to request a formal quotation for ${serviceTitle}.`)}
        />

        {/* 3. About Us Section */}
        <AboutSection
          onOpenConsultation={() => openConsultation()}
          onViewProjects={() => scrollToSection('#projects')}
        />

        {/* 4. Why Choose Us Section */}
        <WhyChooseUs
          onOpenConsultation={() => openConsultation()}
        />

        {/* 5. Projects / Gallery Section */}
        <ProjectsGallery
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenConsultation={() => openConsultation()}
        />

        {/* 6. Process Section (6-step workflow) */}
        <ProcessSection
          onOpenConsultation={() => openConsultation()}
        />

        {/* 7. Interactive Instant Cost Estimator */}
        <CostCalculator
          onOpenConsultationWithEstimate={(summary) => openConsultation(undefined, summary)}
        />

        {/* 8. Interactive 3D / Material Style Visualizer */}
        <VirtualStyleRoom
          onOpenConsultationWithStyle={(styleName) => openConsultation(undefined, `I loved the "${styleName}" style in your design lab and want to adapt it for my project.`)}
        />

        {/* 9. Client Testimonials & FAQs */}
        <TestimonialsSection />

        {/* 10. Contact & Booking Form */}
        <ContactSection
          prefilledService={consultationPrefilledService}
          prefilledMessage={consultationPrefilledMessage}
        />
      </main>

      {/* Footer */}
      <Footer
        onSelectServiceTitle={handleSelectServiceByTitle}
        onOpenConsultation={() => openConsultation()}
      />

      {/* Floating Action Triggers (WhatsApp, Call, Back to top) */}
      <QuickContactFloating />

      {/* Modals */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(serviceTitle) => openConsultation(serviceTitle)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onConsultationRequest={(projectTitle) => openConsultation(undefined, `I am interested in building something similar to "${projectTitle}".`)}
      />

      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        initialService={consultationPrefilledService}
        initialMessage={consultationPrefilledMessage}
      />

    </div>
  );
}
