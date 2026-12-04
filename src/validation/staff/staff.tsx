import { z } from "zod";

export const staffApplicationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),

  email: z.string().email("Please enter a valid email"),

  departmentId: z.string().min(1, "Please select a department"),

  departmentRole: z.string().min(1, "Please select a department role"),

  address: z.string().min(5, "Address must be at least 5 characters"),

  file: z
    .instanceof(File, { message: "Resume is required" })
    .refine(
      (file) => file.size <= 5 * 1024 * 1024,
      "Resume must be less than 5MB",
    )
    .refine(
      (file) =>
        [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ].includes(file.type),
      "Only PDF, DOC, and DOCX files are allowed",
    ),
});

export type StaffApplicationInput = z.infer<
  typeof staffApplicationSchema
>;