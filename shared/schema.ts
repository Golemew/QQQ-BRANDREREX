import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().optional().or(z.literal("")),
  email: z.string().email("Please enter a valid email address").optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  projectType: z.enum(["development", "hosting", "marketing", "other"]).optional().or(z.literal("")),
  message: z.string().optional().or(z.literal("")),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export interface ContactSubmission extends ContactFormData {
  id: string;
  submittedAt: Date;
}
