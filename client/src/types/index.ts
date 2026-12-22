export interface ServiceItem {
  _id?: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  overview: string;
  features: string[];
  deliverables: string[];
  technologies: string[];
  icon: string;
  order: number;
  active: boolean;
}

export interface ProjectItem {
  _id?: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  challenge: string;
  solution: string;
  features: string[];
  technologies: string[];
  thumbnail: string;
  gallery: string[];
  results: string[];
  isSample: boolean;
  featured: boolean;
  published: boolean;
  order: number;
}

export interface FaqItem {
  _id?: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  active: boolean;
}

export interface TestimonialItem {
  _id?: string;
  clientName: string;
  designation: string;
  company: string;
  review: string;
  approved: boolean;
  isSample: boolean;
  order: number;
}

export interface SiteContentData {
  heroBadge: string;
  heroHeading: string;
  heroDescription: string;
  aboutHeading: string;
  aboutDescription: string;
  ctaHeading: string;
  ctaDescription: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  socialLinks: {
    linkedin: string;
    github: string;
    x: string;
    instagram: string;
  };
}

export type InquiryStatus = 'new' | 'in_review' | 'contacted' | 'archived';

export interface ContactInquiryItem {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
  inquiryType: 'contact' | 'consultation';
  consent: boolean;
  status: InquiryStatus;
  emailDeliveryStatus: 'sent' | 'skipped_not_configured' | 'failed';
  adminNotes?: string;
  createdAt: string;
}

export interface AdminUserProfile {
  id?: string;
  userId?: string;
  name: string;
  email: string;
  role: 'admin' | 'superadmin';
}
