import { z } from "zod";

export const updateStudentStatusSchema = z.object({
  isActive: z.boolean({ required_error: "isActive boolean is required" }),
});

export const updateStudentSubscriptionSchema = z.object({
  plan: z.enum(["free", "monthly", "yearly", "exam_pass"]),
  durationDays: z.number().int().min(1).max(1095).optional(),
  amountInr: z.number().min(0).max(50000).optional(),
  paymentReference: z.string().trim().max(120).optional(),
});

export const subjectSchema = z.object({
  code: z.string().trim().min(2).max(80),
  titleMl: z.string().trim().min(1),
  titleEn: z.string().trim().optional(),
  marks: z.number().min(0).max(100),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export const topicSchema = z.object({
  subjectId: z.string(),
  parentTopicId: z.string().nullable().optional(),
  code: z.string().trim().min(1).max(100),
  titleMl: z.string().trim().min(1),
  titleEn: z.string().trim().optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export const chapterSchema = z.object({
  subjectId: z.string(),
  topicId: z.string(),
  code: z.string().trim().min(1).max(100),
  titleMl: z.string().trim().min(1),
  titleEn: z.string().trim().optional(),
  subtopics: z
    .array(
      z.object({
        titleMl: z.string().trim().min(1),
        titleEn: z.string().trim().optional(),
        order: z.number().int().min(0).optional(),
      })
    )
    .optional(),
  estimatedMinutes: z.number().int().min(5).max(600).optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export const questionSchema = z.object({
  subjectId: z.string(),
  topicId: z.string().nullable().optional(),
  chapterId: z.string().nullable().optional(),
  category: z.enum(["official_pyq", "verified_practice", "model"]),
  examName: z.string().trim().optional(),
  examYear: z.number().int().min(1990).max(2035).nullable().optional(),
  questionMl: z.string().trim().min(1),
  questionEn: z.string().trim().optional(),
  options: z
    .array(
      z.object({
        textMl: z.string().trim().min(1),
        textEn: z.string().trim().optional(),
      })
    )
    .length(4, "Exactly 4 options are required"),
  correctOptionIndex: z.number().int().min(0).max(3),
  explanationMl: z.string().trim().optional(),
  explanationEn: z.string().trim().optional(),
  difficulty: z.enum(["easy", "medium", "hard"]).optional(),
  isVerified: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

export const bulkQuestionsSchema = z.object({
  questions: z.array(questionSchema).min(1).max(200),
});

export const mockTestSchema = z.object({
  titleMl: z.string().trim().min(1),
  titleEn: z.string().trim().optional(),
  testType: z.enum(["subject", "chapter", "full_mock"]),
  subjectId: z.string().nullable().optional(),
  chapterId: z.string().nullable().optional(),
  questionIds: z.array(z.string()).default([]),
  durationMinutes: z.number().int().min(5).max(180),
  marksPerQuestion: z.number().min(0.25).max(10).optional(),
  negativeMark: z.number().min(0).max(5).optional(),
  isPublished: z.boolean().optional(),
  isPremium: z.boolean().optional(),
});

export const currentAffairSchema = z.object({
  dateKey: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: z.enum([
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
  ]),
  titleMl: z.string().trim().min(1),
  summaryMl: z.string().trim().min(1),
  keyFactsMl: z.array(z.string().trim().min(1)).optional(),
  quizQuestions: z
    .array(
      z.object({
        questionMl: z.string().trim().min(1),
        options: z.array(z.string().trim().min(1)).length(4),
        correctOptionIndex: z.number().int().min(0).max(3),
        explanationMl: z.string().trim().optional(),
      })
    )
    .optional(),
  sourceName: z.string().trim().optional(),
  isPublished: z.boolean().optional(),
});

export const examSettingSchema = z.object({
  examTitle: z.string().trim().min(2).max(120).optional(),
  isExamDateAnnounced: z.boolean(),
  officialExamDate: z.string().nullable().optional(),
  announcementNote: z.string().trim().max(300).optional(),
});
