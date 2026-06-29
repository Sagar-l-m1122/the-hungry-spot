import express from 'express';
import {
  getReservations,
  createReservation,
  updateReservationStatus,
  deleteReservation,
} from '../controllers/reservationController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getReservations)
  .post(createReservation);

router.route('/:id')
  .delete(protect, deleteReservation);

router.route('/:id/status')
  .put(protect, updateReservationStatus);

export default router;
