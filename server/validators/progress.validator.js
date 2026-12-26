import { z } from "zod";

export const upsertProgressSchema = z
  .object({
    status: z.enum(["not_started", "in_progress", "completed"]).optional(),
    priority: z.enum(["low", "medium", "high"]).optional(),
    personalNote: z
      .string()
      .trim()
      .max(2000, "Personal note cannot exceed 2000 characters")
      .optional(),
  })
  .refine(
    (data) =>
      data.status !== undefined ||
      data.priority !== undefined ||
      data.personalNote !== undefined,
    { message: "At least one progress field must be provided" }
  );
