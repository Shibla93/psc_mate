import mongoose from "mongoose";
import { Chapter } from "../models/Chapter.js";
import { StudentProgress } from "../models/StudentProgress.js";
import { ApiError } from "../utils/ApiError.js";

export const upsertChapterProgress = async ({ userId, chapterId, payload }) => {
  if (!mongoose.isValidObjectId(chapterId)) {
    throw new ApiError(400, "Invalid chapter ID");
  }

  const chapter = await Chapter.findOne({ _id: chapterId, isActive: true }).lean();
  if (!chapter) {
    throw new ApiError(404, "Chapter not found");
  }

  let progress = await StudentProgress.findOne({ userId, chapterId });

  if (!progress) {
    progress = new StudentProgress({
      userId,
      subjectId: chapter.subjectId,
      topicId: chapter.topicId,
      chapterId: chapter._id,
    });
  }

  if (payload.status !== undefined) {
    progress.status = payload.status;
  }
  if (payload.priority !== undefined) {
    progress.priority = payload.priority;
  }
  if (payload.personalNote !== undefined) {
    progress.personalNote = payload.personalNote;
  }

  await progress.save();

  const [totalChapters, completedChapters, subjectTotal, subjectCompleted] =
    await Promise.all([
      Chapter.countDocuments({ isActive: true }),
      StudentProgress.countDocuments({ userId, status: "completed" }),
      Chapter.countDocuments({ subjectId: chapter.subjectId, isActive: true }),
      StudentProgress.countDocuments({
        userId,
        subjectId: chapter.subjectId,
        status: "completed",
      }),
    ]);

  return {
    progress: progress.toJSON(),
    summary: {
      totalChapters,
      completedChapters,
      pendingChapters: Math.max(0, totalChapters - completedChapters),
      completionPercent:
        totalChapters > 0
          ? Math.round((completedChapters / totalChapters) * 100)
          : 0,
    },
    subjectSummary: {
      subjectId: chapter.subjectId,
      totalChapters: subjectTotal,
      completedChapters: subjectCompleted,
      completionPercent:
        subjectTotal > 0
          ? Math.round((subjectCompleted / subjectTotal) * 100)
          : 0,
    },
  };
};

export const getRemainingChaptersForUser = async ({ userId, subjectId }) => {
  const chapterFilter = { isActive: true };
  if (subjectId && mongoose.isValidObjectId(subjectId)) {
    chapterFilter.subjectId = subjectId;
  }

  const [chapters, completedProgress] = await Promise.all([
    Chapter.find(chapterFilter)
      .sort({ order: 1 })
      .populate("subjectId", "titleMl titleEn marks")
      .populate("topicId", "titleMl titleEn")
      .lean(),
    StudentProgress.find({ userId, status: "completed" })
      .select("chapterId")
      .lean(),
  ]);

  const completedIds = new Set(
    completedProgress.map((p) => p.chapterId.toString())
  );

  return chapters.filter((ch) => !completedIds.has(ch._id.toString()));
};
