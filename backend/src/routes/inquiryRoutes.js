import express from 'express';
import {
  getInquiries,
  createInquiry,
  updateInquiryRead,
  deleteInquiry,
} from '../controllers/inquiryController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getInquiries)
  .post(createInquiry);

router.route('/:id')
  .delete(protect, deleteInquiry);

router.route('/:id/read')
  .put(protect, updateInquiryRead);

export default router;
// (Default export matches importing standard)
