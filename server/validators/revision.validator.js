import { z } from "zod";

const scheduleDaysSchema = z
  .array(z.number().int().min(1).max(365))
  .min(1, "At least one revision interval is required")
  .max(10, "Maximum 10 intervals allowed");

export const createRevisionSchema = z.object({
  chapterId: z.string({ required_error: "Chapter ID is required" }),
  scheduleDays: scheduleDaysSchema.optional(),
  startImmediately: z.boolean().optional(),
});

export const updateRevisionSchema = z.object({
  scheduleDays: scheduleDaysSchema.optional(),
  nextRevisionDate: z.string().optional(),
  needsExtraRevision: z.boolean().optional(),
});

export const completeRevisionSchema = z.object({
  confidence: z.enum(["low", "medium", "high"]),
  notes: z.string().trim().max(300).optional(),
});
