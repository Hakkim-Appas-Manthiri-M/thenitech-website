import { z } from 'zod';

/**
 * Strips potentially dangerous HTML/script control characters from plain text inputs
 * while preserving readable punctuation.
 */
export const sanitizePlainText = (value: string): string => {
  return value
    .replace(/[<>]/g, '')
    .replace(/\u0000/g, '')
    .trim();
};

const safeString = (min: number, max: number, label: string) =>
  z
    .string()
    .transform(sanitizePlainText)
    .refine((val) => val.length >= min, {
      message: `${label} must be at least ${min} characters.`,
    })
    .refine((val) => val.length <= max, {
      message: `${label} must be at most ${max} characters.`,
    });

export const contactInquirySchema = z.object({
  name: safeString(2, 120, 'Full name'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .max(180),
  phone: safeString(6, 40, 'Phone number'),
  company: z
    .string()
    .optional()
    .default('')
    .transform((v) => sanitizePlainText(v)),
  service: safeString(2, 120, 'Service selection'),
  budget: z
    .string()
    .optional()
    .default('')
    .transform((v) => sanitizePlainText(v)),
  timeline: z
    .string()
    .optional()
    .default('')
    .transform((v) => sanitizePlainText(v)),
  message: safeString(10, 4000, 'Project message'),
  inquiryType: z.enum(['contact', 'consultation']).optional().default('contact'),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Please accept the privacy consent to continue.' }),
  }),
  // Honeypot anti-spam field — must remain empty
  website: z.string().max(0, 'Spam submission rejected.').optional().default(''),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Valid email required.'),
  password: z.string().min(6, 'Password is required.').max(200),
});

export const inquiryStatusUpdateSchema = z.object({
  status: z.enum(['new', 'in_review', 'contacted', 'archived']),
  adminNotes: z
    .string()
    .max(2000)
    .optional()
    .transform((v) => (v !== undefined ? sanitizePlainText(v) : undefined)),
});

export const serviceSchema = z.object({
  title: safeString(2, 140, 'Service title'),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.'),
  tagline: z.string().max(220).optional().default('').transform(sanitizePlainText),
  description: safeString(10, 600, 'Short description'),
  overview: z.string().max(2500).optional().default('').transform(sanitizePlainText),
  features: z.array(z.string().transform(sanitizePlainText)).default([]),
  deliverables: z.array(z.string().transform(sanitizePlainText)).default([]),
  technologies: z.array(z.string().transform(sanitizePlainText)).default([]),
  icon: z.string().trim().min(1).max(60).default('Code2'),
  order: z.number().int().min(0).max(999).default(0),
  active: z.boolean().default(true),
});

export const projectSchema = z.object({
  title: safeString(2, 160, 'Project title'),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.'),
  category: safeString(2, 100, 'Category'),
  description: safeString(10, 600, 'Short description'),
  challenge: safeString(10, 2000, 'Challenge'),
  solution: safeString(10, 2000, 'Solution'),
  features: z.array(z.string().transform(sanitizePlainText)).default([]),
  technologies: z.array(z.string().transform(sanitizePlainText)).default([]),
  thumbnail: z.string().trim().min(1),
  gallery: z.array(z.string().trim()).default([]),
  results: z.array(z.string().transform(sanitizePlainText)).default([]),
  isSample: z.boolean().default(true),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  order: z.number().int().min(0).max(999).default(0),
});

export const faqSchema = z.object({
  question: safeString(5, 300, 'Question'),
  answer: safeString(10, 2000, 'Answer'),
  category: safeString(2, 80, 'Category').default('General'),
  order: z.number().int().min(0).max(999).default(0),
  active: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  clientName: safeString(2, 120, 'Client name'),
  designation: safeString(2, 120, 'Designation'),
  company: safeString(2, 120, 'Company'),
  review: safeString(10, 1200, 'Review'),
  approved: z.boolean().default(false),
  isSample: z.boolean().default(true),
  order: z.number().int().min(0).max(999).default(0),
});

export const siteContentSchema = z.object({
  heroBadge: safeString(2, 120, 'Hero badge'),
  heroHeading: safeString(5, 220, 'Hero heading'),
  heroDescription: safeString(10, 600, 'Hero description'),
  aboutHeading: safeString(5, 220, 'About heading'),
  aboutDescription: safeString(10, 1200, 'About description'),
  ctaHeading: safeString(5, 220, 'CTA heading'),
  ctaDescription: safeString(10, 600, 'CTA description'),
  contactEmail: z.string().trim().email('Valid contact email required.'),
  contactPhone: safeString(4, 60, 'Contact phone'),
  contactAddress: safeString(4, 240, 'Contact address'),
  socialLinks: z.object({
    linkedin: z.string().trim().max(300).default(''),
    github: z.string().trim().max(300).default(''),
    x: z.string().trim().max(300).default(''),
    instagram: z.string().trim().max(300).default(''),
  }),
});
