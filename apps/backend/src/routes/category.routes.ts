import { Router } from 'express';
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
} from '@controllers/category.controller';
import { authenticate, authorize } from '@middleware/auth.middleware';
import { UserRole } from '@/types';

const router = Router();

// Publicly accessible categories (for frontend/mobile app)
router.get('/', getCategories);

// Protected routes for management
router.use(authenticate);
router.use(authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN));

router.post('/', createCategory);
router.put('/:id', updateCategory);
router.delete('/:id', deleteCategory);

export default router;
