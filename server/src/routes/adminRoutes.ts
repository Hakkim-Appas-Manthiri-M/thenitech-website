import { Router } from 'express';
import {
  createFaq,
  createTestimonial,
  deleteFaq,
  deleteTestimonial,
  getAdminOverview,
  listAllFaqsAdmin,
  listAllTestimonialsAdmin,
  updateFaq,
  updateSiteContent,
  updateTestimonial,
} from '../controllers/contentController.js';
import {
  deleteInquiry,
  listInquiries,
  updateInquiryStatus,
} from '../controllers/inquiryController.js';
import {
  createProject,
  deleteProject,
  listAllProjectsAdmin,
  updateProject,
} from '../controllers/projectController.js';
import {
  createService,
  deleteService,
  listAllServicesAdmin,
  updateService,
} from '../controllers/serviceController.js';
import { authenticateAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authenticateAdmin);

router.get('/overview', getAdminOverview);

// Inquiries
router.get('/inquiries', listInquiries);
router.patch('/inquiries/:id', updateInquiryStatus);
router.delete('/inquiries/:id', deleteInquiry);

// Services
router.get('/services', listAllServicesAdmin);
router.post('/services', createService);
router.patch('/services/:id', updateService);
router.delete('/services/:id', deleteService);

// Projects
router.get('/projects', listAllProjectsAdmin);
router.post('/projects', createProject);
router.patch('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);

// FAQs
router.get('/faqs', listAllFaqsAdmin);
router.post('/faqs', createFaq);
router.patch('/faqs/:id', updateFaq);
router.delete('/faqs/:id', deleteFaq);

// Testimonials
router.get('/testimonials', listAllTestimonialsAdmin);
router.post('/testimonials', createTestimonial);
router.patch('/testimonials/:id', updateTestimonial);
router.delete('/testimonials/:id', deleteTestimonial);

// Homepage & Site Content
router.put('/site-content', updateSiteContent);

export default router;
