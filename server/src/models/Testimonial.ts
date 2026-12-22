import mongoose, { Document, Schema } from 'mongoose';

export interface ITestimonial extends Document {
  clientName: string;
  designation: string;
  company: string;
  review: string;
  approved: boolean;
  isSample: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    clientName: { type: String, required: true, trim: true, maxlength: 120 },
    designation: { type: String, required: true, trim: true, maxlength: 120 },
    company: { type: String, required: true, trim: true, maxlength: 120 },
    review: { type: String, required: true, trim: true, maxlength: 1200 },
    approved: { type: Boolean, default: false },
    isSample: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

TestimonialSchema.index({ approved: 1, order: 1 });

export const Testimonial = mongoose.model<ITestimonial>('Testimonial', TestimonialSchema);
