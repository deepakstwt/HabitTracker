import mongoose from 'mongoose';

const habitLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    habit: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Habit',
      required: true,
      index: true,
    },
    completedAt: {
      type: Date,
      required: true,
    },
    // Normalized UTC date string e.g. "2026-05-12" — used for dedup
    dateKey: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// One completion per day per habit
habitLogSchema.index({ user: 1, habit: 1, dateKey: 1 }, { unique: true });

const HabitLog = mongoose.model('HabitLog', habitLogSchema);

export default HabitLog;
