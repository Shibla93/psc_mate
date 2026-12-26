import mongoose from "mongoose";
import { Bookmark } from "../models/Bookmark.js";
import { CurrentAffair } from "../models/CurrentAffair.js";
import { ApiError } from "../utils/ApiError.js";

export const listPublishedCurrentAffairs = async ({
  userId,
  category,
  dateKey,
  search,
  limit = 200,
}) => {
  const filter = { isPublished: true };

  if (category && category !== "all") {
    filter.category = category;
  }
  if (dateKey) {
    filter.dateKey = dateKey;
  }
  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), "i");
    filter.$or = [{ titleMl: regex }, { summaryMl: regex }];
  }

  const [items, userBookmarks] = await Promise.all([
    CurrentAffair.find(filter)
      .sort({ date: -1, createdAt: -1 })
      .limit(Math.min(500, Math.max(1, Number(limit) || 200)))
      .lean(),
    Bookmark.find({ userId, itemType: "CurrentAffair" })
      .select("itemId")
      .lean(),
  ]);

  const bookmarkedIds = new Set(
    userBookmarks.map((b) => b.itemId.toString())
  );

  return items.map((item) => ({
    _id: item._id,
    date: item.date,
    dateKey: item.dateKey,
    category: item.category,
    titleMl: item.titleMl,
    summaryMl: item.summaryMl,
    keyFactsMl: item.keyFactsMl || [],
    sourceName: item.sourceName || "",
    isBookmarked: bookmarkedIds.has(item._id.toString()),
    quizQuestions: (item.quizQuestions || []).map((q) => ({
      _id: q._id,
      questionMl: q.questionMl,
      options: q.options,
    })),
  }));
};

export const checkCurrentAffairQuizAnswer = async ({
  currentAffairId,
  quizId,
  selectedOptionIndex,
}) => {
  if (!mongoose.isValidObjectId(currentAffairId)) {
    throw new ApiError(400, "Invalid current affair ID");
  }

  const item = await CurrentAffair.findOne({
    _id: currentAffairId,
    isPublished: true,
  }).lean();

  if (!item) {
    throw new ApiError(404, "Current affair entry not found");
  }

  const quiz = (item.quizQuestions || []).find(
    (q) => q._id.toString() === quizId
  );
  if (!quiz) {
    throw new ApiError(404, "Quiz question not found");
  }

  return {
    quizId: quiz._id,
    selectedOptionIndex,
    correctOptionIndex: quiz.correctOptionIndex,
    isCorrect: selectedOptionIndex === quiz.correctOptionIndex,
    explanationMl: quiz.explanationMl || "",
  };
};
