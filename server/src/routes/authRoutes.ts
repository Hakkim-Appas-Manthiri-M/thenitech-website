import { Router } from 'express';
import {
  getCurrentAdmin,
  loginAdmin,
  logoutAdmin,
} from '../controllers/authController.js';
import { authenticateAdmin } from '../middleware/authMiddleware.js';
import { authRateLimiter } from '../middleware/rateLimiters.js';

const router = Router();

router.post('/login', authRateLimiter, loginAdmin);
router.post('/logout', logoutAdmin);
router.get('/me', authenticateAdmin, getCurrentAdmin);

export default router;
