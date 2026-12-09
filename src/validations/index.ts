import { z } from 'zod'

export const appointmentSchema = z.object({
  customerName: z.string().min(2, 'Customer name is required'),
  customerPhone: z.string().min(7, 'Valid phone number is required'),
  customerEmail: z.string().email('Invalid email address').optional().or(z.literal('')),
  scheduledAt: z.string().min(1, 'Appointment time is required'),
  notes: z.string().optional(),
})

export type AppointmentFormValues = z.infer<typeof appointmentSchema>

export const businessSchema = z.object({
  name: z.string().min(2, 'Business name is required'),
  slug: z.string().min(2, 'Slug must be at least 2 characters'),
  industry: z.string().optional(),
  phone: z.string().optional(),
})

export type BusinessFormValues = z.infer<typeof businessSchema>