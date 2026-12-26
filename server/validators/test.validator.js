import { z } from "zod";

export const submitMockTestSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string(),
        selectedOptionIndex: z.number().int().min(0).max(3).nullable(),
        timeSpentSeconds: z.number().int().min(0).optional(),
      })
    )
    .default([]),
  timeTakenSeconds: z.number().int().min(0).default(0),
});

export const checkPracticeAnswerSchema = z.object({
  questionId: z.string({ required_error: "Question ID is required" }),
  selectedOptionIndex: z.number().int().min(0).max(3),
});
