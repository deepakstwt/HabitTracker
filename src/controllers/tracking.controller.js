import { asyncHandler } from '../utils/asyncHandler.js';
import { HTTP_STATUS } from '../constants/index.js';
import * as trackingService from '../services/tracking.service.js';

const trackHabitCompletion = asyncHandler(async (req, res) => {
  const result = await trackingService.trackHabit(req.params.id, req.user._id);

  if (result.notFound) {
    return res.status(HTTP_STATUS.NOT_FOUND).json({
      success: false,
      message: 'Habit not found',
    });
  }

  if (result.duplicate) {
    return res.status(HTTP_STATUS.CONFLICT).json({
      success: false,
      message: 'Habit already completed for today',
    });
  }

  res.status(HTTP_STATUS.CREATED).json({
    success: true,
    message: 'Habit marked as completed',
    data: { log: result.log },
  });
});

const getHabitTrackingHistory = asyncHandler(async (req, res) => {
  const history = await trackingService.getHabitHistory(req.params.id, req.user._id);

  res.status(HTTP_STATUS.OK).json({
    success: true,
    message: 'Habit history fetched successfully',
    data: { history },
  });
});

const getHabitCurrentStreak = asyncHandler(async (req, res) => {
  const streak = await trackingService.getHabitStreak(req.params.id, req.user._id);

  res.status(HTTP_STATUS.OK).json({
    success: true,
    message: 'Habit streak fetched successfully',
    data: { streak },
  });
});

export { trackHabitCompletion, getHabitTrackingHistory, getHabitCurrentStreak };
