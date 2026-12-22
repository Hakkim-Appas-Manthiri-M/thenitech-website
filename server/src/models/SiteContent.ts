import mongoose, { Document, Schema } from 'mongoose';

export interface ISiteContent extends Document {
  key: string;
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
  updatedAt: Date;
}

const SiteContentSchema = new Schema<ISiteContent>(
  {
    key: { type: String, required: true, unique: true, default: 'homepage' },
    heroBadge: {
      type: String,
      default: 'IT SERVICES & DIGITAL CONSULTANCY',
    },
    heroHeading: {
      type: String,
      default: 'We Transform Ideas Into Powerful Digital Solutions.',
    },
    heroDescription: {
      type: String,
      default:
        "From innovative software development to intelligent IT solutions, we help businesses move forward with technology built for what's next.",
    },
    aboutHeading: {
      type: String,
      default: 'Technology With Purpose. Innovation Without Limits.',
    },
    aboutDescription: {
      type: String,
      default:
        'TheniTech is a technology-focused IT services and consultancy partner dedicated to helping organizations solve real operational challenges through thoughtfully engineered software, resilient cloud architectures, and human-centered digital products.',
    },
    ctaHeading: {
      type: String,
      default: "Let's Build Something Extraordinary.",
    },
    ctaDescription: {
      type: String,
      default:
        "Have an idea, a business challenge, or a digital project in mind? Let's explore what's possible together.",
    },
    contactEmail: { type: String, default: 'hello@thenitech.example.com' },
    contactPhone: { type: String, default: '+1 (000) 000-0000' },
    contactAddress: {
      type: String,
      default: 'Tech Innovation Hub — Address Configurable in Admin',
    },
    socialLinks: {
      linkedin: { type: String, default: 'https://linkedin.com' },
      github: { type: String, default: 'https://github.com' },
      x: { type: String, default: 'https://x.com' },
      instagram: { type: String, default: 'https://instagram.com' },
    },
  },
  { timestamps: true }
);

export const SiteContent = mongoose.model<ISiteContent>('SiteContent', SiteContentSchema);
