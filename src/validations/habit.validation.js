import { z } from 'zod';
import { FREQUENCY } from '../constants/index.js';

const createHabitSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters'),
  description: z.string().trim().optional(),
  frequency: z.enum(FREQUENCY.VALUES, {
    errorMap: () => ({ message: `Frequency must be one of: ${FREQUENCY.VALUES.join(', ')}` }),
  }).optional(),
});

const updateHabitSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters').optional(),
  description: z.string().trim().optional(),
  frequency: z.enum(FREQUENCY.VALUES, {
    errorMap: () => ({ message: `Frequency must be one of: ${FREQUENCY.VALUES.join(', ')}` }),
  }).optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: 'At least one field is required to update',
});

export { createHabitSchema, updateHabitSchema };
