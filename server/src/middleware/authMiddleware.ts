import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

export interface AuthPayload {
  userId: string;
  email: string;
  role: 'admin' | 'superadmin';
  name: string;
}

export interface AuthenticatedRequest extends Request {
  admin?: AuthPayload;
}

export const ADMIN_COOKIE_NAME = 'thenitech_admin_token';

export const authenticateAdmin = (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void => {
  const cookieToken = req.cookies?.[ADMIN_COOKIE_NAME] as string | undefined;
  const authHeader = req.headers.authorization;
  const bearerToken =
    authHeader && authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : undefined;

  const token = cookieToken || bearerToken;

  if (!token) {
    next(new AppError('Authentication required. Please sign in as an administrator.', 401));
    return;
  }

  if (!env.jwtSecret) {
    next(new AppError('Server authentication configuration error.', 500));
    return;
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret) as AuthPayload;
    req.admin = decoded;
    next();
  } catch {
    next(new AppError('Invalid or expired authentication session.', 401));
  }
};
