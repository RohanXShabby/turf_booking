import { Router } from 'express';
import {
  getVenues,
  getVenueById,
  searchVenues,
  getVenueAvailability
} from '@controllers/venue.controller';
import { authenticate } from '@middleware/auth.middleware';

const router = Router();

router.get('/', getVenues);
router.get('/search', searchVenues);
router.get('/:id', getVenueById);
router.get('/:id/availability', getVenueAvailability);

// Protected routes
router.use(authenticate);

export default router;
