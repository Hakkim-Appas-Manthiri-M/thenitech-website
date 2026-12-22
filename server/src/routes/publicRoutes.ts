import { Router } from 'express';
import {
  getPublicFaqs,
  getPublicSiteContent,
  getPublicTestimonials,
} from '../controllers/contentController.js';
import { submitInquiry } from '../controllers/inquiryController.js';
import {
  getPublicProjectBySlug,
  getPublicProjects,
} from '../controllers/projectController.js';
import {
  getPublicServiceBySlug,
  getPublicServices,
} from '../controllers/serviceController.js';
import { inquiryRateLimiter } from '../middleware/rateLimiters.js';

const router = Router();

router.post('/inquiries', inquiryRateLimiter, submitInquiry);

router.get('/services', getPublicServices);
router.get('/services/:slug', getPublicServiceBySlug);

router.get('/projects', getPublicProjects);
router.get('/projects/:slug', getPublicProjectBySlug);

router.get('/faqs', getPublicFaqs);
router.get('/testimonials', getPublicTestimonials);
router.get('/site-content', getPublicSiteContent);

export default router;
