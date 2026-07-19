import { z } from "zod";

export const applicationSchema = z.object({
  full_name: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(8, "Phone number is required"),
  nationality: z.string().min(2, "Nationality is required"),
  job_id: z.coerce.number().positive("Please select a job"),
  years_experience: z.coerce.number().min(0, "Must be 0 or more").optional().nullable(),
  cover_message: z.string().min(10, "Please tell us a bit about yourself (min 10 characters)"),
  has_uk_visa: z.boolean().default(false).optional(),
});

export type ApplicationFormValues = z.infer<typeof applicationSchema>;
