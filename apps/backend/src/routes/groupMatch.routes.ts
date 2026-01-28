import { Router } from 'express';
import { body } from 'express-validator';
import {
  createGroupMatch,
  getGroupMatches,
  joinGroupMatch,
  leaveGroupMatch,
  getGroupMatchById,
  cancelGroupMatch
} from '@controllers/groupMatch.controller';
import { authenticate } from '@middleware/auth.middleware';
import { validate } from '@middleware/validation.middleware';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  [
    body('venue').notEmpty().withMessage('Venue ID is required'),
    body('date').isISO8601().withMessage('Valid date is required'),
    body('startTime').matches(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid start time is required'),
    body('endTime').matches(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid end time is required'),
    body('sport').notEmpty().withMessage('Sport is required'),
    body('requiredPlayers').isInt({ min: 2 }).withMessage('Required players must be at least 2')
  ],
  validate,
  createGroupMatch
);

router.get('/', getGroupMatches);
router.get('/:id', getGroupMatchById);
router.post('/:id/join', joinGroupMatch);
router.post('/:id/leave', leaveGroupMatch);
router.put('/:id/cancel', cancelGroupMatch);

export default router;
