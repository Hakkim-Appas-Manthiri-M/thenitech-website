import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    category: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, required: true, trim: true, maxlength: 600 },
    challenge: { type: String, required: true, trim: true, maxlength: 2000 },
    solution: { type: String, required: true, trim: true, maxlength: 2000 },
    features: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    thumbnail: { type: String, required: true, trim: true },
    gallery: { type: [String], default: [] },
    results: { type: [String], default: [] },
    isSample: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProjectSchema.index({ published: 1, featured: -1, order: 1 });

export const Project = mongoose.model<IProject>('Project', ProjectSchema);
