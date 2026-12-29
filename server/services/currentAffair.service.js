import mongoose from "mongoose";
import { Bookmark } from "../models/Bookmark.js";
import { CurrentAffair } from "../models/CurrentAffair.js";
import { ApiError } from "../utils/ApiError.js";
import { hasActivePremiumPass } from "../utils/subscriptionUtils.js";
import { STRICT_TABLOID_CLEANUP_REGEX } from "./automation.service.js";

const FREE_CA_PREVIEW_LIMIT = 12;

export const listPublishedCurrentAffairs = async ({
  user = null,
  userId,
  category,
  dateKey,
  search,
  limit = 200,
}) => {
  const filter = {
    isPublished: true,
    $nor: [
      { titleMl: STRICT_TABLOID_CLEANUP_REGEX },
      { summaryMl: STRICT_TABLOID_CLEANUP_REGEX },
      {
        titleMl: { $not: /[\u0D00-\u0D7F]/ },
        "quizQuestions.0": { $exists: false },
      },
      {
        titleMl: { $not: /[\u0D00-\u0D7F]/ },
        sourceName: /The Hindu|Indian Express|PTI|Reuters|NDTV|News18|Onmanorama/i,
      },
    ],
  };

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

  const [hasPremium, totalAvailableCount] = await Promise.all([
    hasActivePremiumPass(user),
    CurrentAffair.countDocuments(filter),
  ]);

  const effectiveLimit = hasPremium
    ? Math.min(500, Math.max(1, Number(limit) || 200))
    : Math.min(FREE_CA_PREVIEW_LIMIT, Math.max(1, Number(limit) || 12));

  const [items, userBookmarks] = await Promise.all([
    CurrentAffair.find(filter)
      .sort({ date: -1, createdAt: -1 })
      .limit(effectiveLimit)
      .lean(),
    Bookmark.find({ userId, itemType: "CurrentAffair" })
      .select("itemId")
      .lean(),
  ]);

  const bookmarkedIds = new Set(
    userBookmarks.map((b) => b.itemId.toString())
  );

  return {
    items: items.map((item) => ({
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
    })),
    isPreview: !hasPremium && totalAvailableCount > effectiveLimit,
    totalAvailableCount,
    previewLimit: FREE_CA_PREVIEW_LIMIT,
  };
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
