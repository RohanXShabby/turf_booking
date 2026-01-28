import { Router } from 'express';
import {
  getAllUsers,
  getUserById,
  updateUserStatus,
  getAllVenues,
  getAllBookings,
  getDashboardStats,
  updateSystemSettings
} from '@controllers/admin.controller';
import { authenticate, authorize } from '@middleware/auth.middleware';
import { UserRole } from '@/types';

const router = Router();

router.use(authenticate);
router.use(authorize(UserRole.ADMIN, UserRole.SUB_ADMIN));

router.get('/dashboard/stats', getDashboardStats);
router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id/status', updateUserStatus);
router.get('/venues', getAllVenues);
router.get('/bookings', getAllBookings);
router.put('/settings', authorize(UserRole.ADMIN), updateSystemSettings);

export default router;
