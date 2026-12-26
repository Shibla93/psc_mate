import {
  autoGenerateMockTestAdmin,
  extractQuestionsFromPdfBuffer,
  fetchRssCurrentAffairsDrafts,
} from "../services/automation.service.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const importQuestionsFromPdf = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "Please upload a PDF file");
  }

  const result = await extractQuestionsFromPdfBuffer(req.file.buffer);
  res.status(200).json(
    new ApiResponse(
      200,
      `Extracted ${result.totalExtracted} questions from PDF`,
      result
    )
  );
});

export const autoGenerateMockTest = asyncHandler(async (req, res) => {
  const result = await autoGenerateMockTestAdmin({
    payload: req.body,
    adminId: req.user._id,
  });

  res.status(201).json(
    new ApiResponse(
      201,
      `Generated mock test with ${result.selectedQuestionCount} questions`,
      result
    )
  );
});

export const fetchCurrentAffairsFromRss = asyncHandler(async (req, res) => {
  const result = await fetchRssCurrentAffairsDrafts({
    feedUrl: req.body.feedUrl,
    category: req.body.category,
    limit: req.body.limit,
    adminId: req.user._id,
  });

  res.status(200).json(
    new ApiResponse(
      200,
      `Saved ${result.createdDrafts} new current affairs drafts`,
      result
    )
  );
});
