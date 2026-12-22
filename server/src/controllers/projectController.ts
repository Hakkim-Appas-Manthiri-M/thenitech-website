import { Request, Response } from 'express';
import { getDatabaseStatus } from '../config/database.js';
import { Project } from '../models/Project.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { defaultProjects } from '../utils/defaultData.js';
import { projectSchema } from '../utils/validation.js';

export const getPublicProjects = asyncHandler(async (req: Request, res: Response) => {
  const featuredOnly = req.query.featured === 'true';

  if (getDatabaseStatus() !== 'connected') {
    const items = defaultProjects.filter(
      (p) => p.published && (!featuredOnly || p.featured)
    );
    res.status(200).json({ success: true, source: 'fallback', data: items });
    return;
  }

  const filter: Record<string, unknown> = { published: true };
  if (featuredOnly) filter.featured = true;

  const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 }).lean();
  res.status(200).json({ success: true, source: 'database', data: projects });
});

export const getPublicProjectBySlug = asyncHandler(async (req: Request, res: Response) => {
  const { slug } = req.params;

  if (getDatabaseStatus() !== 'connected') {
    const match = defaultProjects.find((p) => p.slug === slug && p.published);
    if (!match) throw new AppError('Project not found.', 404);
    const related = defaultProjects
      .filter((p) => p.slug !== slug && p.published)
      .slice(0, 3);
    res.status(200).json({
      success: true,
      source: 'fallback',
      data: match,
      related,
    });
    return;
  }

  const project = await Project.findOne({ slug, published: true }).lean();
  if (!project) {
    throw new AppError('Project not found.', 404);
  }

  const related = await Project.find({
    published: true,
    slug: { $ne: slug },
  })
    .sort({ featured: -1, order: 1 })
    .limit(3)
    .lean();

  res.status(200).json({
    success: true,
    source: 'database',
    data: project,
    related,
  });
});

export const listAllProjectsAdmin = asyncHandler(async (_req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
  res.status(200).json({ success: true, data: projects });
});

export const createProject = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const parsed = projectSchema.parse(req.body);
  const created = await Project.create(parsed);
  res.status(201).json({
    success: true,
    message: 'Project created.',
    data: created,
  });
});

export const updateProject = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const parsed = projectSchema.partial().parse(req.body);
  const updated = await Project.findByIdAndUpdate(req.params.id, parsed, {
    new: true,
    runValidators: true,
  });
  if (!updated) {
    throw new AppError('Project not found.', 404);
  }
  res.status(200).json({
    success: true,
    message: 'Project updated.',
    data: updated,
  });
});

export const deleteProject = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const deleted = await Project.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new AppError('Project not found.', 404);
  }
  res.status(200).json({
    success: true,
    message: 'Project deleted.',
  });
});
