import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const parseOrigins = (raw: string | undefined): string[] => {
  if (!raw) return ['http://localhost:3000'];
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT || 5000),
  mongodbUri: process.env.MONGODB_URI || '',
  clientOrigins: parseOrigins(process.env.CLIENT_URL),
  jwtSecret:
    process.env.JWT_SECRET ||
    (process.env.NODE_ENV === 'production'
      ? ''
      : 'dev_only_thenitech_jwt_secret_do_not_use_in_production_2026'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    fromName: process.env.SMTP_FROM_NAME || 'TheniTech IT Services',
    fromEmail: process.env.SMTP_FROM_EMAIL || '',
    companyNotificationEmail: process.env.COMPANY_NOTIFICATION_EMAIL || '',
  },
};

export const isSmtpConfigured = (): boolean => {
  return Boolean(
    env.smtp.host &&
      env.smtp.user &&
      env.smtp.pass &&
      !env.smtp.host.includes('example.com') &&
      !env.smtp.user.includes('example.com')
  );
};
