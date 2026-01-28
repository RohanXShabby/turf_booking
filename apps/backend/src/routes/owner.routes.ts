import { Router } from 'express';
import { body } from 'express-validator';
import {
  createVenue,
  updateVenue,
  deleteVenue,
  getMyVenues,
  getVenueBookings,
  updateVenueAvailability
} from '@controllers/owner.controller';
import { authenticate, authorize } from '@middleware/auth.middleware';
import { UserRole } from '@/types';
import { validate } from '@middleware/validation.middleware';

const router = Router();

router.use(authenticate);
router.use(authorize(UserRole.TURF_OWNER));

router.post(
  '/venues',
  [
    body('name').notEmpty().withMessage('Venue name is required'),
    body('location.coordinates').isArray().withMessage('Location coordinates are required'),
    body('sports').isArray().withMessage('Sports array is required'),
    body('pricing.basePrice').isNumeric().withMessage('Base price is required')
  ],
  validate,
  createVenue
);

router.get('/venues', getMyVenues);
router.put('/venues/:id', updateVenue);
router.delete('/venues/:id', deleteVenue);
router.get('/venues/:id/bookings', getVenueBookings);
router.put('/venues/:id/availability', updateVenueAvailability);

export default router;
