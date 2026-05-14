import mongoose from 'mongoose';
import { FREQUENCY } from '../constants/index.js';

const habitSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    frequency: {
      type: String,
      enum: FREQUENCY.VALUES,
      default: FREQUENCY.DAILY,
    },
  },
  { timestamps: true }
);

const Habit = mongoose.model('Habit', habitSchema);

export default Habit;
