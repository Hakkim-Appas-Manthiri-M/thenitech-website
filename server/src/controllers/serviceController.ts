import { Request, Response } from 'express';
import { getDatabaseStatus } from '../config/database.js';
import { Service } from '../models/Service.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { defaultServices } from '../utils/defaultData.js';
import { serviceSchema } from '../utils/validation.js';

export const getPublicServices = asyncHandler(async (_req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    res.status(200).json({
      success: true,
      source: 'fallback',
      data: defaultServices.filter((s) => s.active),
    });
    return;
  }

  const services = await Service.find({ active: true }).sort({ order: 1, createdAt: 1 }).lean();
  res.status(200).json({
    success: true,
    source: 'database',
    data: services,
  });
});

export const getPublicServiceBySlug = asyncHandler(async (req: Request, res: Response) => {
  const { slug } = req.params;

  if (getDatabaseStatus() !== 'connected') {
    const match = defaultServices.find((s) => s.slug === slug && s.active);
    if (!match) throw new AppError('Service not found.', 404);
    res.status(200).json({ success: true, source: 'fallback', data: match });
    return;
  }

  const service = await Service.findOne({ slug, active: true }).lean();
  if (!service) {
    throw new AppError('Service not found.', 404);
  }

  res.status(200).json({
    success: true,
    source: 'database',
    data: service,
  });
});

export const listAllServicesAdmin = asyncHandler(async (_req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const services = await Service.find().sort({ order: 1, createdAt: 1 }).lean();
  res.status(200).json({ success: true, data: services });
});

export const createService = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const parsed = serviceSchema.parse(req.body);
  const created = await Service.create(parsed);
  res.status(201).json({
    success: true,
    message: 'Service created.',
    data: created,
  });
});

export const updateService = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const parsed = serviceSchema.partial().parse(req.body);
  const updated = await Service.findByIdAndUpdate(req.params.id, parsed, {
    new: true,
    runValidators: true,
  });
  if (!updated) {
    throw new AppError('Service not found.', 404);
  }
  res.status(200).json({
    success: true,
    message: 'Service updated.',
    data: updated,
  });
});

export const deleteService = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError('Database connection unavailable.', 503);
  }
  const deleted = await Service.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new AppError('Service not found.', 404);
  }
  res.status(200).json({
    success: true,
    message: 'Service deleted.',
  });
});
