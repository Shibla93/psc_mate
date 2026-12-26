import { z } from "zod";

export const checkCaQuizSchema = z.object({
  selectedOptionIndex: z.number().int().min(0).max(3),
});

export const toggleBookmarkSchema = z.object({
  itemType: z.enum(["Chapter", "Question", "CurrentAffair"]),
  itemId: z.string({ required_error: "Item ID is required" }),
  note: z.string().trim().max(300).optional(),
});

export const createNoteSchema = z.object({
  subjectId: z.string({ required_error: "Subject ID is required" }),
  chapterId: z.string().nullable().optional(),
  title: z
    .string({ required_error: "Title is required" })
    .trim()
    .min(1, "Note title is required")
    .max(150, "Note title cannot exceed 150 characters"),
  content: z
    .string({ required_error: "Content is required" })
    .trim()
    .min(1, "Note content is required")
    .max(10000, "Note content cannot exceed 10000 characters"),
  tags: z.array(z.string().trim().max(30)).max(10).optional(),
  isPinned: z.boolean().optional(),
});

export const updateNoteSchema = createNoteSchema.partial();
