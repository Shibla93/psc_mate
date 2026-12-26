import { z } from "zod";

export const autoGenerateTestSchema = z.object({
  titleMl: z.string().trim().min(2, "Test title is required"),
  testType: z.enum(["full_mock", "subject"]).default("full_mock"),
  subjectId: z.string().nullable().optional(),
  questionCount: z.number().int().min(5).max(100).default(100),
  durationMinutes: z.number().int().min(5).max(180).default(75),
  negativeMark: z.number().min(0).max(2).default(0.33),
  category: z
    .enum(["all", "official_pyq", "verified_practice", "model"])
    .default("all"),
  isPublished: z.boolean().default(false),
});

export const fetchRssCaSchema = z.object({
  feedUrl: z.string().url("Please enter a valid RSS feed URL").optional(),
  category: z
    .enum([
      "kerala",
      "national",
      "international",
      "science",
      "sports",
      "awards",
      "appointments",
      "days",
      "schemes",
      "other",
    ])
    .default("national"),
  limit: z.number().int().min(1).max(25).default(10),
});
