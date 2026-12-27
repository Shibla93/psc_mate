import {
  checkCurrentAffairQuizAnswer,
  listPublishedCurrentAffairs,
} from "../services/currentAffair.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getCurrentAffairs = asyncHandler(async (req, res) => {
  const data = await listPublishedCurrentAffairs({
    user: req.user,
    userId: req.user._id,
    category: req.query.category,
    dateKey: req.query.dateKey,
    search: req.query.search,
    limit: req.query.limit,
  });

  res
    .status(200)
    .json(new ApiResponse(200, "Current affairs loaded", data));
});

export const checkCurrentAffairQuiz = asyncHandler(async (req, res) => {
  const result = await checkCurrentAffairQuizAnswer({
    currentAffairId: req.params.id,
    quizId: req.params.quizId,
    selectedOptionIndex: req.body.selectedOptionIndex,
  });

  res.status(200).json(new ApiResponse(200, "Quiz evaluated", result));
});
