import mongoose, { Document, Schema } from 'mongoose';

export interface IService extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    tagline: { type: String, trim: true, maxlength: 220, default: '' },
    description: { type: String, required: true, trim: true, maxlength: 600 },
    overview: { type: String, trim: true, maxlength: 2500, default: '' },
    features: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    icon: { type: String, required: true, trim: true, default: 'Code2' },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

ServiceSchema.index({ active: 1, order: 1 });

export const Service = mongoose.model<IService>('Service', ServiceSchema);
