import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import HabitLog from '../models/habit-log.model.js';
import Habit from '../models/habit.model.js';

dayjs.extend(utc);

const getTodayKey = () => dayjs.utc().format('YYYY-MM-DD');

const trackHabit = async (habitId, userId) => {
  const habit = await Habit.findOne({ _id: habitId, user: userId });
  if (!habit) return { notFound: true };

  const dateKey = getTodayKey();
  const completedAt = dayjs.utc().toDate();

  try {
    const log = await HabitLog.create({ user: userId, habit: habitId, completedAt, dateKey });
    return { log };
  } catch (err) {
    // Compound unique index violation — already tracked today
    if (err.code === 11000) return { duplicate: true };
    throw err;
  }
};

const getHabitHistory = (habitId, userId) =>
  HabitLog.find({ habit: habitId, user: userId })
    .sort({ completedAt: -1 })
    .limit(7)
    .select('dateKey completedAt -_id');

const getHabitStreak = async (habitId, userId) => {
  const logs = await HabitLog.find({ habit: habitId, user: userId })
    .sort({ dateKey: -1 })
    .select('dateKey -_id')
    .lean();

  if (!logs.length) return 0;

  const today = dayjs.utc().format('YYYY-MM-DD');
  const yesterday = dayjs.utc().subtract(1, 'day').format('YYYY-MM-DD');

  if (logs[0].dateKey !== today && logs[0].dateKey !== yesterday) {
    return 0;
  }

  let streak = 0;
  let expected = logs[0].dateKey;

  for (const log of logs) {
    if (log.dateKey === expected) {
      streak += 1;
      expected = dayjs.utc(expected).subtract(1, 'day').format('YYYY-MM-DD');
    } else {
      break;
    }
  }

  return streak;
};

export { trackHabit, getHabitHistory, getHabitStreak };
