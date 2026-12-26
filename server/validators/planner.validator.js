import { z } from "zod";

export const dateKeySchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format");

export const upsertPlanSchema = z.object({
  targetMinutes: z.number().int().min(15).max(960).optional(),
  selectedSubjectIds: z.array(z.string()).optional(),
});

export const addTaskSchema = z.object({
  title: z
    .string({ required_error: "Task title is required" })
    .trim()
    .min(1, "Task title is required")
    .max(200, "Task title cannot exceed 200 characters"),
  subjectId: z.string().nullable().optional(),
  chapterId: z.string().nullable().optional(),
  targetDate: z.string().nullable().optional(),
});

export const toggleTaskSchema = z.object({
  isCompleted: z.boolean({ required_error: "isCompleted is required" }),
});

export const createSessionSchema = z.object({
  subjectId: z.string({ required_error: "Subject is required" }),
  chapterId: z.string().nullable().optional(),
  dateKey: dateKeySchema.optional(),
  durationMinutes: z
    .number({ required_error: "Duration in minutes is required" })
    .int()
    .min(1, "Session must be at least 1 minute")
    .max(720, "Single session cannot exceed 720 minutes"),
  source: z.enum(["timer", "manual"]).optional(),
  notes: z.string().trim().max(500).optional(),
});
