import express from 'express';
import {
  getReviews,
  getAllReviews,
  createReview,
  updateReviewStatus,
  deleteReview,
} from '../controllers/reviewController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getReviews)
  .post(createReview);

router.route('/admin')
  .get(protect, getAllReviews);

router.route('/:id')
  .delete(protect, deleteReview);

router.route('/:id/status')
  .put(protect, updateReviewStatus);

export default router;
