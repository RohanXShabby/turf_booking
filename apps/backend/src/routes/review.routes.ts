import { Router } from 'express';
import { body } from 'express-validator';
import {
  createReview,
  getVenueReviews,
  updateReview,
  deleteReview,
  getReviewById
} from '@controllers/review.controller';
import { authenticate, authorize } from '@middleware/auth.middleware';
import { UserRole } from '@/types';
import { validate } from '@middleware/validation.middleware';

const router = Router();

router.get('/venue/:venueId', getVenueReviews);
router.get('/:id', getReviewById);

router.use(authenticate);

router.post(
  '/',
  [
    body('venue').notEmpty().withMessage('Venue ID is required'),
    body('booking').notEmpty().withMessage('Booking ID is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5')
  ],
  validate,
  createReview
);

router.put('/:id', updateReview);
router.delete('/:id', deleteReview);
router.delete('/:id/moderate', authorize(UserRole.MODERATOR, UserRole.ADMIN), deleteReview);

export default router;
