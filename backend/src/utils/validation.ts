import { z } from 'zod';

// Auth schemas
export const registerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// Card schemas
export const createCardSchema = z.object({
  contactName: z.string().optional(),
  company: z.string().optional(),
  jobTitle: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  phone: z.string().optional(),
  website: z.string().url('Invalid URL').optional().or(z.literal('')),
  note: z.string().optional(),
  tags: z.array(z.string()).optional(),
  folderId: z.string().uuid().optional().nullable(),
  latitude: z.number().optional().nullable(),
  longitude: z.number().optional().nullable(),
});

export const updateCardSchema = createCardSchema.partial();

export const searchCardsSchema = z.object({
  q: z.string().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  tags: z.string().optional(), // comma-separated tags
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  radius: z.number().optional(), // radius in km
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
});

