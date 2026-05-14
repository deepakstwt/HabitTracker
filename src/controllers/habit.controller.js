import { asyncHandler } from '../utils/asyncHandler.js';
import { PAGINATION } from '../constants/index.js';
import * as habitService from '../services/habit.service.js';

const createHabit = asyncHandler(async (req, res) => {
  const habit = await habitService.createHabit(req.user._id, req.body);

  res.status(201).json({
    success: true,
    message: 'Habit created successfully',
    data: { habit },
  });
});

const getHabits = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || PAGINATION.DEFAULT_PAGE);
  const limit = Math.min(
    PAGINATION.MAX_LIMIT,
    Math.max(1, parseInt(req.query.limit) || PAGINATION.DEFAULT_LIMIT)
  );

  const result = await habitService.getUserHabits(req.user._id, { page, limit });

  res.status(200).json({
    success: true,
    message: 'Habits fetched successfully',
    data: result,
  });
});

const getHabit = asyncHandler(async (req, res) => {
  const habit = await habitService.getHabitById(req.params.id, req.user._id);
  if (!habit) {
    return res.status(404).json({ success: false, message: 'Habit not found' });
  }

  res.status(200).json({
    success: true,
    message: 'Habit fetched successfully',
    data: { habit },
  });
});

const updateHabit = asyncHandler(async (req, res) => {
  const habit = await habitService.updateHabit(req.params.id, req.user._id, req.body);
  if (!habit) {
    return res.status(404).json({ success: false, message: 'Habit not found' });
  }

  res.status(200).json({
    success: true,
    message: 'Habit updated successfully',
    data: { habit },
  });
});

const deleteHabit = asyncHandler(async (req, res) => {
  const habit = await habitService.deleteHabit(req.params.id, req.user._id);
  if (!habit) {
    return res.status(404).json({ success: false, message: 'Habit not found' });
  }

  res.status(200).json({
    success: true,
    message: 'Habit deleted successfully',
    data: null,
  });
});

export { createHabit, getHabits, getHabit, updateHabit, deleteHabit };
