export type ServiceCategory = 'all' | 'construction' | 'interior' | 'mep' | 'turnkey';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  features: string[];
  duration: string;
  deliverables: string[];
  startingPrice?: string;
}

export type ProjectCategory = 'all' | 'Residential' | 'Commercial' | 'Interior' | 'Kitchen' | 'Bedroom' | 'Living Room' | 'Office';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  area: string;
  duration: string;
  year: string;
  image: string;
  galleryImages: string[];
  description: string;
  scope: string[];
  highlight: string;
  clientReview?: {
    quote: string;
    author: string;
    rating: number;
  };
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: string;
  duration: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  projectType: string;
  location: string;
  avatar: string;
  rating: number;
  content: string;
  verified: boolean;
  projectImage?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface EstimateOptions {
  projectType: 'residential' | 'commercial' | 'interior' | 'renovation';
  areaSqFt: number;
  qualityTier: 'standard' | 'premium' | 'luxury';
  includeKitchen: boolean;
  includeFalseCeiling: boolean;
  includeFurniture: boolean;
  includeElectricalPlumbing: boolean;
  includePaintingFlooring: boolean;
  includeSmartAutomation: boolean;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  projectType: string;
  location: string;
  budgetRange: string;
  message: string;
  preferredTime: string;
}
