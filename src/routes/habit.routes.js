import { Router } from 'express';
import { protect } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { createHabitSchema, updateHabitSchema } from '../validations/habit.validation.js';
import {
  createHabit,
  getHabits,
  getHabit,
  updateHabit,
  deleteHabit,
} from '../controllers/habit.controller.js';
import {
  trackHabitCompletion,
  getHabitTrackingHistory,
  getHabitCurrentStreak,
} from '../controllers/tracking.controller.js';

const router = Router();

router.use(protect);

router.route('/').post(validate(createHabitSchema), createHabit).get(getHabits);
router.route('/:id').get(getHabit).patch(validate(updateHabitSchema), updateHabit).delete(deleteHabit);

router.post('/:id/track', trackHabitCompletion);
router.get('/:id/history', getHabitTrackingHistory);
router.get('/:id/streak', getHabitCurrentStreak);

export default router;
