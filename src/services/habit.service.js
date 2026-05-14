import Habit from '../models/habit.model.js';
import { PAGINATION } from '../constants/index.js';

const createHabit = (userId, data) =>
  Habit.create({ user: userId, ...data });

const getUserHabits = async (userId, { page = PAGINATION.DEFAULT_PAGE, limit = PAGINATION.DEFAULT_LIMIT } = {}) => {
  const skip = (page - 1) * limit;

  const [habits, total] = await Promise.all([
    Habit.find({ user: userId }).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Habit.countDocuments({ user: userId }),
  ]);

  return {
    habits,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

// Always scopes by userId — prevents cross-user access
const getHabitById = (habitId, userId) =>
  Habit.findOne({ _id: habitId, user: userId });

const updateHabit = (habitId, userId, data) =>
  Habit.findOneAndUpdate(
    { _id: habitId, user: userId },
    data,
    { new: true, runValidators: true }
  );

const deleteHabit = (habitId, userId) =>
  Habit.findOneAndDelete({ _id: habitId, user: userId });

export { createHabit, getUserHabits, getHabitById, updateHabit, deleteHabit };
