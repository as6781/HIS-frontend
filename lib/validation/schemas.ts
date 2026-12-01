import { z } from 'zod';

export const emailSchema = z.email('Enter a valid email address.');

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});
export type SignInValues = z.infer<typeof signInSchema>;

export const contactRequestSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.'),
  email: emailSchema,
  message: z.string().trim().min(10, 'Add a little more detail (at least 10 characters).'),
});
export type ContactRequestValues = z.infer<typeof contactRequestSchema>;
