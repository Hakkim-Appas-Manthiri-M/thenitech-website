import mongoose, { Document, Schema } from 'mongoose';

export type InquiryStatus = 'new' | 'in_review' | 'contacted' | 'archived';
export type InquiryType = 'contact' | 'consultation';
export type EmailDeliveryStatus = 'sent' | 'skipped_not_configured' | 'failed';

export interface IContactInquiry extends Document {
  name: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
  inquiryType: InquiryType;
  consent: boolean;
  status: InquiryStatus;
  emailDeliveryStatus: EmailDeliveryStatus;
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactInquirySchema = new Schema<IContactInquiry>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 180 },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    company: { type: String, trim: true, maxlength: 150, default: '' },
    service: { type: String, required: true, trim: true, maxlength: 120 },
    budget: { type: String, trim: true, maxlength: 80, default: '' },
    timeline: { type: String, trim: true, maxlength: 80, default: '' },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
    inquiryType: {
      type: String,
      enum: ['contact', 'consultation'],
      default: 'contact',
    },
    consent: { type: Boolean, required: true },
    status: {
      type: String,
      enum: ['new', 'in_review', 'contacted', 'archived'],
      default: 'new',
    },
    emailDeliveryStatus: {
      type: String,
      enum: ['sent', 'skipped_not_configured', 'failed'],
      default: 'skipped_not_configured',
    },
    adminNotes: { type: String, trim: true, maxlength: 2000, default: '' },
  },
  { timestamps: true }
);

ContactInquirySchema.index({ createdAt: -1 });
ContactInquirySchema.index({ status: 1 });

export const ContactInquiry = mongoose.model<IContactInquiry>(
  'ContactInquiry',
  ContactInquirySchema
);
