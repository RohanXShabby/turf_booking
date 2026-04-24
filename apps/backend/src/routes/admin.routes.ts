import { Router } from 'express';
import {
  getAllUsers,
  getUserById,
  updateUserStatus,
  updateTeamMember,
  addTeamMember,
  getAllVenues,
  createOrUpdateVenue,
  approveVenue,
  deleteVenue,
  getAllBookings,
  getDashboardStats,
  updateSystemSettings,
  getAllAmenities,
  createOrUpdateAmenity,
  deleteAmenity
} from '@controllers/admin.controller';
import { authenticate, authorize } from '@middleware/auth.middleware';
import { UserRole } from '@/types';

const router = Router();

router.use(authenticate);

// Super Admin Only endpoints
router.get('/dashboard/stats', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), getDashboardStats);
router.get('/users', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), getAllUsers);
router.post('/users', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), addTeamMember);
router.get('/users/:id', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), getUserById);
router.put('/users/:id', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), updateTeamMember);
router.put('/users/:id/status', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), updateUserStatus);
router.put('/settings', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), updateSystemSettings);
 
// Amenity Management
router.get('/amenities', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TURF_OWNER), getAllAmenities);
router.post('/amenities', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), createOrUpdateAmenity);
router.put('/amenities/:id', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), createOrUpdateAmenity);
router.delete('/amenities/:id', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), deleteAmenity);

// Venue Management (Super Admin & Turf Owner)
router.get('/venues', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TURF_OWNER), getAllVenues);
router.post('/venues', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TURF_OWNER), createOrUpdateVenue);
router.put('/venues/:id', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TURF_OWNER), createOrUpdateVenue);
router.delete('/venues/:id', authorize(UserRole.SUPER_ADMIN), deleteVenue);

// Venue Approval (Admin Only)
router.patch('/venues/:id/approve', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), approveVenue);

router.get('/bookings', authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TURF_OWNER), getAllBookings);

export default router;
