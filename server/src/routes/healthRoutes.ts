import { Router } from 'express';
import { getDatabaseStatus } from '../config/database.js';
import { isSmtpConfigured } from '../config/env.js';

const router = Router();

router.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'thenitech-api',
    database: getDatabaseStatus(),
    smtpConfigured: isSmtpConfigured(),
    timestamp: new Date().toISOString(),
  });
});

export default router;
