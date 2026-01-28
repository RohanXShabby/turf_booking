import { Router } from 'express';
import { getProfile, updateProfile, getBookings, getGroupMatches } from '@controllers/user.controller';
import { authenticate } from '@middleware/auth.middleware';

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/bookings', getBookings);
router.get('/group-matches', getGroupMatches);

export default router;
