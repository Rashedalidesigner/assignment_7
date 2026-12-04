import { z } from "zod";

export const technicianApplicationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),

  email: z.string().email("Please enter a valid email"),

  phone: z.string().min(11, "Please enter a valid phone number"),

  experienceYears: z.coerce
    .number()
    .min(0, "Experience cannot be negative"),

  specialization: z.array(z.string()).min(2, "Specialization is required"),
});

export type TechnicianApplicationInput = z.infer<
  typeof technicianApplicationSchema
>;