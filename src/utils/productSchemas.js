import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  price: z
    .number({ invalid_type_error: 'Price is required' })
    .positive('Price must be greater than 0'),
  imageUrl: z
    .string()
    .url('Image URL must be a valid URL')
    .min(1, 'Image URL is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
});

export const productFormSchema = productSchema.extend({
  price: z
    .union([
      z
        .string()
        .min(1, 'Price is required')
        .transform((value) => Number.parseFloat(value))
        .refine((value) => !Number.isNaN(value), 'Price must be a number')
        .refine((value) => value > 0, 'Price must be greater than 0'),
      z.number().positive('Price must be greater than 0'),
    ])
    .transform((value) => (typeof value === 'number' ? value : Number(value))),
});
