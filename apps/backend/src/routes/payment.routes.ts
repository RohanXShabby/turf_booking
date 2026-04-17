import { Router } from 'express';
import {
  createPaymentOrder,
  verifyPayment,
  getPaymentById,
  getAllPayments,
  initiateRefund
} from '@controllers/payment.controller';
import { authenticate, authorize } from '@middleware/auth.middleware';
import { UserRole } from '@/types';

const router = Router();

router.use(authenticate);

router.post('/create-order', createPaymentOrder);
router.post('/verify', verifyPayment);
router.get('/all', authorize(UserRole.ADMIN, UserRole.TURF_OWNER), getAllPayments);
router.get('/:id', getPaymentById);
router.post('/:id/refund', authorize(UserRole.ADMIN, UserRole.TURF_OWNER), initiateRefund);

export default router;
