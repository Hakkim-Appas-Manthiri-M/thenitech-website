import { Request, Response } from 'express';
import { getDatabaseStatus } from '../config/database.js';
import { ContactInquiry } from '../models/ContactInquiry.js';
import { FAQ } from '../models/FAQ.js';
import { Project } from '../models/Project.js';
import { Service } from '../models/Service.js';
import { SiteContent } from '../models/SiteContent.js';
import { Testimonial } from '../models/Testimonial.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  defaultFaqs,
  defaultSiteContent,
  defaultTestimonials,
} from '../utils/defaultData.js';
import {
  faqSchema,
  siteContentSchema,
  testimonialSchema,
} from '../utils/validation.js';

// --- FAQs ---
export const getPublicFaqs = asyncHandler(async (_req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    res.status(200).json({
      success: true,
      source: 'fallback',
      data: defaultFaqs.filter((f) => f.active),
    });
    return;
  }
  const faqs = await FAQ.find({ active: true }).sort({ order: 1, createdAt: 1 }).lean();
  res.status(200).json({ success: true, source: 'database', data: faqs });
});

export const listAllFaqsAdmin = asyncHandler(async (_req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const faqs = await FAQ.find().sort({ order: 1, createdAt: 1 }).lean();
  res.status(200).json({ success: true, data: faqs });
});

export const createFaq = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const parsed = faqSchema.parse(req.body);
  const created = await FAQ.create(parsed);
  res.status(201).json({ success: true, message: 'FAQ created.', data: created });
});

export const updateFaq = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const parsed = faqSchema.partial().parse(req.body);
  const updated = await FAQ.findByIdAndUpdate(req.params.id, parsed, {
    new: true,
    runValidators: true,
  });
  if (!updated) throw new AppError('FAQ not found.', 404);
  res.status(200).json({ success: true, message: 'FAQ updated.', data: updated });
});

export const deleteFaq = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const deleted = await FAQ.findByIdAndDelete(req.params.id);
  if (!deleted) throw new AppError('FAQ not found.', 404);
  res.status(200).json({ success: true, message: 'FAQ deleted.' });
});

// --- Testimonials ---
export const getPublicTestimonials = asyncHandler(
  async (_req: Request, res: Response) => {
    if (getDatabaseStatus() !== 'connected') {
      res.status(200).json({
        success: true,
        source: 'fallback',
        data: defaultTestimonials.filter((t) => t.approved),
      });
      return;
    }
    const items = await Testimonial.find({ approved: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    res.status(200).json({ success: true, source: 'database', data: items });
  }
);

export const listAllTestimonialsAdmin = asyncHandler(
  async (_req: Request, res: Response) => {
    if (getDatabaseStatus() !== 'connected') {
      throw new AppError('Database connection unavailable.', 503);
    }
    const items = await Testimonial.find().sort({ order: 1, createdAt: -1 }).lean();
    res.status(200).json({ success: true, data: items });
  }
);

export const createTestimonial = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const parsed = testimonialSchema.parse(req.body);
  const created = await Testimonial.create(parsed);
  res
    .status(201)
    .json({ success: true, message: 'Testimonial created.', data: created });
});

export const updateTestimonial = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const parsed = testimonialSchema.partial().parse(req.body);
  const updated = await Testimonial.findByIdAndUpdate(req.params.id, parsed, {
    new: true,
    runValidators: true,
  });
  if (!updated) throw new AppError('Testimonial not found.', 404);
  res
    .status(200)
    .json({ success: true, message: 'Testimonial updated.', data: updated });
});

export const deleteTestimonial = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const deleted = await Testimonial.findByIdAndDelete(req.params.id);
  if (!deleted) throw new AppError('Testimonial not found.', 404);
  res.status(200).json({ success: true, message: 'Testimonial deleted.' });
});

// --- Site Content ---
export const getPublicSiteContent = asyncHandler(
  async (_req: Request, res: Response) => {
    if (getDatabaseStatus() !== 'connected') {
      res.status(200).json({
        success: true,
        source: 'fallback',
        data: defaultSiteContent,
      });
      return;
    }

    const content = await SiteContent.findOne({ key: 'homepage' }).lean();
    res.status(200).json({
      success: true,
      source: content ? 'database' : 'fallback',
      data: content || defaultSiteContent,
    });
  }
);

export const updateSiteContent = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const parsed = siteContentSchema.parse(req.body);
  const updated = await SiteContent.findOneAndUpdate(
    { key: 'homepage' },
    { ...parsed, key: 'homepage' },
    { new: true, upsert: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    message: 'Homepage & site content updated.',
    data: updated,
  });
});

// --- Admin Overview Counts (Real DB Counts Only) ---
export const getAdminOverview = asyncHandler(async (_req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }

  const [
    totalInquiries,
    newInquiries,
    activeServices,
    totalServices,
    publishedProjects,
    totalProjects,
    approvedTestimonials,
    activeFaqs,
    recentInquiries,
  ] = await Promise.all([
    ContactInquiry.countDocuments(),
    ContactInquiry.countDocuments({ status: 'new' }),
    Service.countDocuments({ active: true }),
    Service.countDocuments(),
    Project.countDocuments({ published: true }),
    Project.countDocuments(),
    Testimonial.countDocuments({ approved: true }),
    FAQ.countDocuments({ active: true }),
    ContactInquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  res.status(200).json({
    success: true,
    data: {
      counts: {
        totalInquiries,
        newInquiries,
        activeServices,
        totalServices,
        publishedProjects,
        totalProjects,
        approvedTestimonials,
        activeFaqs,
      },
      recentInquiries,
    },
  });
});
