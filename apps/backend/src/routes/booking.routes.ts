import { Router } from 'express';
import { body } from 'express-validator';
import {
  createBooking,
  getBookingById,
  getUserBookings,
  cancelBooking,
  updateBookingStatus
} from '../controllers/booking.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { UserRole } from '../types';
import { validate } from '../middleware/validation.middleware';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  [
    body('venue').notEmpty().withMessage('Venue ID is required'),
    body('date').isISO8601().withMessage('Valid date is required'),
    body('startTime').matches(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid start time is required'),
    body('endTime').matches(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid end time is required')
  ],
  validate,
  createBooking
);

router.get('/:id', getBookingById);
router.get('/user/my-bookings', getUserBookings);
router.put('/:id/cancel', cancelBooking);
router.put('/:id/status', authorize(UserRole.ADMIN, UserRole.TURF_OWNER), updateBookingStatus);

export default router;
