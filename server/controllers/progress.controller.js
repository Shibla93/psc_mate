import {
  getRemainingChaptersForUser,
  upsertChapterProgress,
} from "../services/progress.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const updateChapterProgress = asyncHandler(async (req, res) => {
  const result = await upsertChapterProgress({
    userId: req.user._id,
    chapterId: req.params.chapterId,
    payload: req.body,
  });

  res
    .status(200)
    .json(new ApiResponse(200, "Chapter progress saved", result));
});

export const getRemainingChapters = asyncHandler(async (req, res) => {
  const chapters = await getRemainingChaptersForUser({
    userId: req.user._id,
    subjectId: req.query.subjectId,
  });

  res.status(200).json(
    new ApiResponse(200, "Remaining chapters loaded", {
      count: chapters.length,
      chapters,
    })
  );
});
