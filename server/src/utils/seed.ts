import bcrypt from 'bcryptjs';
import { connectDatabase, disconnectDatabase } from '../config/database.js';
import '../config/env.js';
import { AdminUser } from '../models/AdminUser.js';
import { FAQ } from '../models/FAQ.js';
import { Project } from '../models/Project.js';
import { Service } from '../models/Service.js';
import { SiteContent } from '../models/SiteContent.js';
import { Testimonial } from '../models/Testimonial.js';
import {
  defaultFaqs,
  defaultProjects,
  defaultServices,
  defaultSiteContent,
  defaultTestimonials,
} from './defaultData.js';

const runSeed = async () => {
  const connected = await connectDatabase();
  if (!connected) {
    console.error(
      '[Seed] Cannot seed database because MONGODB_URI is missing or connection failed.'
    );
    process.exit(1);
  }

  try {
    const adminEmail = (
      process.env.ADMIN_EMAIL || 'admin@thenitech.example.com'
    ).toLowerCase();
    const adminName = process.env.ADMIN_NAME || 'TheniTech Admin';
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminPassword || adminPassword.includes('ChangeMe')) {
      console.warn(
        '[Seed] Warning: Using ADMIN_PASSWORD from .env or placeholder. Update ADMIN_PASSWORD in production!'
      );
    }

    const existingAdmin = await AdminUser.findOne({ email: adminEmail });
    if (!existingAdmin && adminPassword) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await AdminUser.create({
        name: adminName,
        email: adminEmail,
        passwordHash,
        role: 'superadmin',
      });
      console.log(`[Seed] Created admin user: ${adminEmail}`);
    } else if (!existingAdmin) {
      console.log(
        '[Seed] Skipped admin creation (set ADMIN_PASSWORD in server/.env to create initial admin).'
      );
    } else {
      console.log(`[Seed] Admin user already exists: ${adminEmail}`);
    }

    if ((await Service.countDocuments()) === 0) {
      await Service.insertMany(defaultServices);
      console.log(`[Seed] Inserted ${defaultServices.length} proposed services.`);
    }

    if ((await Project.countDocuments()) === 0) {
      await Project.insertMany(defaultProjects);
      console.log(`[Seed] Inserted ${defaultProjects.length} sample demo projects.`);
    }

    if ((await FAQ.countDocuments()) === 0) {
      await FAQ.insertMany(defaultFaqs);
      console.log(`[Seed] Inserted ${defaultFaqs.length} FAQs.`);
    }

    if ((await Testimonial.countDocuments()) === 0) {
      await Testimonial.insertMany(defaultTestimonials);
      console.log(
        `[Seed] Inserted ${defaultTestimonials.length} sample placeholder testimonials.`
      );
    }

    const existingContent = await SiteContent.findOne({ key: 'homepage' });
    if (!existingContent) {
      await SiteContent.create(defaultSiteContent);
      console.log('[Seed] Inserted default homepage site content.');
    }

    console.log('[Seed] Database seeding complete.');
  } finally {
    await disconnectDatabase();
  }
};

void runSeed();
