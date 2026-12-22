import { Request, Response } from 'express';
import { getDatabaseStatus } from '../config/database.js';
import { ContactInquiry } from '../models/ContactInquiry.js';
import { sendInquiryEmails } from '../services/emailService.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  contactInquirySchema,
  inquiryStatusUpdateSchema,
} from '../utils/validation.js';

export const submitInquiry = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError(
      'Unable to store inquiry right now because the database is not connected.',
      503
    );
  }

  const parsed = contactInquirySchema.parse(req.body);

  // Prevent rapid duplicate submissions (same email + service + message within 3 minutes)
  const threeMinutesAgo = new Date(Date.now() - 3 * 60 * 1000);
  const duplicate = await ContactInquiry.findOne({
    email: parsed.email,
    service: parsed.service,
    message: parsed.message,
    createdAt: { $gte: threeMinutesAgo },
  });

  if (duplicate) {
    throw new AppError(
      'A matching inquiry was already submitted moments ago. Our team has received your request.',
      409
    );
  }

  const inquiry = await ContactInquiry.create({
    name: parsed.name,
    email: parsed.email,
    phone: parsed.phone,
    company: parsed.company,
    service: parsed.service,
    budget: parsed.budget,
    timeline: parsed.timeline,
    message: parsed.message,
    inquiryType: parsed.inquiryType,
    consent: parsed.consent,
    status: 'new',
  });

  const emailDeliveryStatus = await sendInquiryEmails(inquiry);
  inquiry.emailDeliveryStatus = emailDeliveryStatus;
  await inquiry.save();

  res.status(201).json({
    success: true,
    message:
      emailDeliveryStatus === 'sent'
        ? 'Thank you! Your request has been saved and a confirmation email has been sent.'
        : 'Thank you! Your request has been recorded in our system. Our team will review it shortly.',
    data: {
      id: inquiry._id,
      inquiryType: inquiry.inquiryType,
      emailDeliveryStatus,
      createdAt: inquiry.createdAt,
    },
  });
});

export const listInquiries = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }

  const statusFilter = typeof req.query.status === 'string' ? req.query.status : undefined;
  const query = statusFilter && statusFilter !== 'all' ? { status: statusFilter } : {};

  const inquiries = await ContactInquiry.find(query).sort({ createdAt: -1 }).lean();

  res.status(200).json({
    success: true,
    data: inquiries,
  });
});

export const updateInquiryStatus = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }

  const parsed = inquiryStatusUpdateSchema.parse(req.body);
  const updated = await ContactInquiry.findByIdAndUpdate(
    req.params.id,
    {
      status: parsed.status,
      ...(parsed.adminNotes !== undefined ? { adminNotes: parsed.adminNotes } : {}),
    },
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw new AppError('Inquiry not found.', 404);
  }

  res.status(200).json({
    success: true,
    message: 'Inquiry updated.',
    data: updated,
  });
});

export const deleteInquiry = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }

  const deleted = await ContactInquiry.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new AppError('Inquiry not found.', 404);
  }

  res.status(200).json({
    success: true,
    message: 'Inquiry removed.',
  });
});
