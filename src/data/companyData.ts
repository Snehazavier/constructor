import { ProcessStep, Testimonial, FAQItem } from '../types';

export const COMPANY_INFO = {
  name: 'DJ Construction & Interiors',
  shortName: 'DJ Construction',
  tagline: 'Building Your Dreams. Designing Your Spaces.',
  subtitle: 'Complete construction and interior solutions for homes, offices and commercial spaces.',
  phone: '+91 98765 43210',
  phoneDisplay: '+91 (987) 654-3210',
  whatsappNumber: '919876543210',
  whatsappMessage: 'Hello DJ Construction & Interiors! I would like to schedule a free consultation for my project.',
  email: 'contact@djconstructioninteriors.com',
  address: 'Suite 402, Signature Pinnacle Tower, Central Boulevard, Metropolis - 400053',
  hours: 'Mon – Sat: 9:00 AM – 8:00 PM | Sun: By Appointment',
  experienceYears: '16+',
  projectsCompleted: '650+',
  satisfactionRate: '99.4%',
  skilledCraftsmen: '120+'
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Consultation',
    subtitle: 'Free Initial Discussion & Requirement Mapping',
    description: 'We meet in-person or virtually to discuss your lifestyle, vision, architectural preferences, timeline expectations, and budget parameters.',
    deliverables: ['Design aspiration questionnaire', 'Budget feasibility review', 'Project scope alignment sheet'],
    icon: 'MessageSquare',
    duration: 'Day 1 – 2'
  },
  {
    stepNumber: 2,
    title: 'Site Visit',
    subtitle: 'Laser Measurement & Structural Assessment',
    description: 'Our senior civil engineers and interior architects visit your site for 3D laser measurements, soil/structure inspection, sunlight analysis, and MEP checks.',
    deliverables: ['Detailed as-built laser survey', 'Structural assessment notes', 'Site condition & leveling report'],
    icon: 'MapPin',
    duration: 'Day 3 – 4'
  },
  {
    stepNumber: 3,
    title: 'Design & Planning',
    subtitle: 'Photorealistic 3D Renders & Technical Blueprints',
    description: 'We generate comprehensive 2D floor plans, 3D photorealistic renderings, material mood boards, lighting designs, and MEP schematics.',
    deliverables: ['Photorealistic 3D room renders', '2D architectural CAD drawings', 'Material tactile sample palette', 'Lighting & electrical layouts'],
    icon: 'Compass',
    duration: 'Week 1 – 2'
  },
  {
    stepNumber: 4,
    title: 'Cost Estimation',
    subtitle: 'Transparent Itemized Bill of Quantities (BOQ)',
    description: 'No hidden costs, ever. We provide a transparent, item-by-item BOQ specifying material brands, grade certificates, labor charges, and payment milestones.',
    deliverables: ['Granular itemized BOQ document', 'Material brand guarantee lock', 'Milestone-based payment schedule', 'Contract agreement sign-off'],
    icon: 'Calculator',
    duration: 'Week 2 – 3'
  },
  {
    stepNumber: 5,
    title: 'Construction / Interior Work',
    subtitle: 'Precision Execution with Daily Tracking',
    description: 'Our master craftsmen and certified civil contractors execute with strict quality control. You get dedicated on-site project management and regular visual updates.',
    deliverables: ['Dedicated site manager on-site', 'Weekly milestone checklist audit', 'Multi-stage quality checks', 'Real-time photo/video updates'],
    icon: 'HardHat',
    duration: 'As per Project Timeline'
  },
  {
    stepNumber: 6,
    title: 'Final Handover',
    subtitle: 'Thorough Snag-List Inspection & Deep Cleaning',
    description: 'We conduct a 150-point quality audit, complete deep cleaning, hand over all warranty certifications, maintenance manuals, and official keys to your new space.',
    deliverables: ['150-Point snag-free handover dossier', 'Warranty cards for all materials & fittings', 'Deep sanitized cleaning', 'Official keys & welcome hamper'],
    icon: 'KeyRound',
    duration: 'Handover Day'
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 'quality-materials',
    title: 'Quality Materials',
    subtitle: '100% Certified Genuine Brands',
    description: 'We strictly source A-grade ISI certified structural steel, BWP marine plywood, Saint-Gobain glass, and imported hardware with transparent manufacturer warranties.',
    icon: 'ShieldCheck',
    badge: 'Tier-1 Certified'
  },
  {
    id: 'experienced-professionals',
    title: 'Experienced Professionals',
    subtitle: 'COA Registered Architects & Civil Engineers',
    description: 'Backed by a dedicated in-house team of licensed civil engineers, 3D interior designers, MEP experts, and master carpentry artisans with 16+ years in the industry.',
    icon: 'Award',
    badge: '16+ Years Experience'
  },
  {
    id: 'on-time-completion',
    title: 'On-Time Completion',
    subtitle: 'Guaranteed Handover with Penalty Clause',
    description: 'We respect your time. Every project operates on strict Critical Path Method (CPM) scheduling with automated milestones and financial delay penalty commitments.',
    icon: 'Clock',
    badge: 'Strict Schedule'
  },
  {
    id: 'affordable-pricing',
    title: 'Affordable Pricing',
    subtitle: 'Direct Factory Sourcing & Zero Hidden Costs',
    description: 'Save 15-20% through our direct bulk millwork manufacturing and material vendor partnerships. Transparent itemized BOQ locks your price before work starts.',
    icon: 'Coins',
    badge: '100% Price Lock'
  },
  {
    id: 'customized-designs',
    title: 'Customized Designs',
    subtitle: 'Tailored Exactly to Your Lifestyle & Taste',
    description: 'No cookie-cutter templates. Every layout, wardrobe organizer, color harmony, and lighting mood is custom-crafted to mirror your family’s routine and aesthetic desires.',
    icon: 'Palette',
    badge: 'Bespoke 3D VR'
  },
  {
    id: 'end-to-end-service',
    title: 'End-to-End Service',
    subtitle: 'Single Point of Contact for All Trades',
    description: 'From municipal approvals and structural construction to bespoke furniture, electricals, plumbing, and final deep sanitization—we take complete ownership.',
    icon: 'Sparkles',
    badge: '100% Turnkey'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Vikram & Radhika Sharma',
    role: 'Homeowners',
    projectType: '4,500 sq.ft Independent Villa Construction',
    location: 'Emerald Hills',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    content: 'DJ Construction & Interiors managed our entire villa project from bare ground to the final curtain rod. The structural quality, marble flooring, and modular kitchen finished beyond our highest expectations. Truly turnkey!',
    verified: true
  },
  {
    id: 't2',
    name: 'Sandeep Singhal',
    role: 'Managing Director, Apex Labs',
    projectType: '9,000 sq.ft Commercial Office Interior',
    location: 'Cyber District',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    content: 'Our corporate office renovation had a strict 7-week window. The DJ team delivered 4 days ahead of schedule without a single snag. The acoustic meeting pods and boardroom finishes are executive grade.',
    verified: true
  },
  {
    id: 't3',
    name: 'Dr. Tanya Mukherjee',
    role: 'Cardiologist & Penthouse Owner',
    projectType: 'Luxury 3BHK Penthouse Interior Makeover',
    location: 'Parkview Towers',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    content: 'The custom fluted wall panels and backlit marble TV unit have made our living hall the talk of all our family gatherings. Transparent billing and polite on-site supervisors made the journey totally stress-free.',
    verified: true
  },
  {
    id: 't4',
    name: 'Gaurav Kulkarni',
    role: 'Restaurant & Café Owner',
    projectType: 'Commercial Turnkey Fit-out',
    location: 'Downtown Boulevard',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    content: 'From commercial kitchen ventilation and plumbing to high-traffic flooring and ambient mood lighting, DJ Construction is by far the most reliable contractor team I have partnered with.',
    verified: true
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'How do you ensure zero cost escalation during construction or interior work?',
    answer: 'We provide a comprehensive, itemized Bill of Quantities (BOQ) with locked material brand specifications and unit rates before breaking ground. Any scope alteration is quoted and approved via formal change-orders, guaranteeing no unexpected bills.',
    category: 'pricing'
  },
  {
    question: 'Can you handle both architectural construction and interior design under one contract?',
    answer: 'Yes! That is our primary core strength. We are a unified turnkey firm providing architectural structural engineering, MEP (plumbing & electrical), custom interior millwork, modular kitchens, and styling under one dedicated project manager.',
    category: 'services'
  },
  {
    question: 'What warranties and quality assurances do you provide?',
    answer: 'We provide a 10-Year warranty on structural civil works and modular kitchen hardware, a 5-Year anti-leakage guarantee on plumbing systems, and pass through all 100% genuine manufacturer warranties on appliances, tiles, and paints.',
    category: 'warranty'
  },
  {
    question: 'How do I monitor project progress if I am living in another city or busy at work?',
    answer: 'Every client receives a weekly milestone report with high-resolution photographic and video logs, on-site live CCTV access for construction sites, and direct WhatsApp updates from their assigned Project Manager.',
    category: 'process'
  },
  {
    question: 'What is the standard payment structure for a project?',
    answer: 'We link payments strictly to tangible project completion milestones (e.g., Foundation, Structure Frame, Brickwork & Plaster, Woodwork & MEP, Final Paint & Handover). You only pay for inspected, approved stages.',
    category: 'pricing'
  }
];
