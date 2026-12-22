import bcrypt from 'bcryptjs';
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { getDatabaseStatus } from '../config/database.js';
import { env } from '../config/env.js';
import {
  ADMIN_COOKIE_NAME,
  AuthenticatedRequest,
} from '../middleware/authMiddleware.js';
import { AdminUser } from '../models/AdminUser.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { adminLoginSchema } from '../utils/validation.js';

export const loginAdmin = asyncHandler(async (req: Request, res: Response) => {
  if (getDatabaseStatus() !== 'connected') {
    throw new AppError(
      'Database is currently unavailable. Configure MONGODB_URI and run the seed script first.',
      503
    );
  }

  const parsed = adminLoginSchema.parse(req.body);
  const admin = await AdminUser.findOne({ email: parsed.email });

  if (!admin) {
    throw new AppError('Invalid email or password.', 401);
  }

  const passwordValid = await bcrypt.compare(parsed.password, admin.passwordHash);
  if (!passwordValid) {
    throw new AppError('Invalid email or password.', 401);
  }

  if (!env.jwtSecret) {
    throw new AppError('JWT_SECRET is not configured on the server.', 500);
  }

  const token = jwt.sign(
    {
      userId: String(admin._id),
      email: admin.email,
      role: admin.role,
      name: admin.name,
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'] }
  );

  res.cookie(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: env.isProduction ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });

  res.status(200).json({
    success: true,
    message: 'Signed in successfully.',
    token,
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
});

export const logoutAdmin = asyncHandler(async (_req: Request, res: Response) => {
  res.clearCookie(ADMIN_COOKIE_NAME, {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: env.isProduction ? 'none' : 'lax',
    path: '/',
  });

  res.status(200).json({
    success: true,
    message: 'Signed out successfully.',
  });
});

export const getCurrentAdmin = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    res.status(200).json({
      success: true,
      admin: req.admin,
    });
  }
);
