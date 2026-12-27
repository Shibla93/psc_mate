import {
  checkSinglePracticeAnswer,
  getAttemptDetailForUser,
  getTestForAttempt,
  listPracticeQuestions,
  listPublishedTests,
  listUserAttempts,
  submitMockTestAttempt,
} from "../services/test.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getTests = asyncHandler(async (req, res) => {
  const tests = await listPublishedTests({
    user: req.user,
    userId: req.user._id,
    testType: req.query.testType,
    subjectId: req.query.subjectId,
    chapterId: req.query.chapterId,
  });
  res.status(200).json(new ApiResponse(200, "Tests loaded", { tests }));
});

export const startTest = asyncHandler(async (req, res) => {
  const test = await getTestForAttempt(req.params.id, req.user);
  res.status(200).json(new ApiResponse(200, "Test ready", { test }));
});

export const submitTest = asyncHandler(async (req, res) => {
  const result = await submitMockTestAttempt({
    user: req.user,
    userId: req.user._id,
    testId: req.params.id,
    answers: req.body.answers,
    timeTakenSeconds: req.body.timeTakenSeconds,
  });
  res.status(201).json(new ApiResponse(201, "Test evaluated", result));
});

export const getMyAttempts = asyncHandler(async (req, res) => {
  const attempts = await listUserAttempts(req.user._id);
  res.status(200).json(new ApiResponse(200, "Attempts loaded", { attempts }));
});

export const getAttemptDetail = asyncHandler(async (req, res) => {
  const attempt = await getAttemptDetailForUser({
    userId: req.user._id,
    attemptId: req.params.attemptId,
  });
  res
    .status(200)
    .json(new ApiResponse(200, "Attempt detail loaded", { attempt }));
});

export const getPracticeQuestions = asyncHandler(async (req, res) => {
  const data = await listPracticeQuestions({
    user: req.user,
    subjectId: req.query.subjectId,
    chapterId: req.query.chapterId,
    category: req.query.category,
    limit: req.query.limit,
  });
  res
    .status(200)
    .json(new ApiResponse(200, "Practice questions loaded", data));
});

export const checkPracticeAnswer = asyncHandler(async (req, res) => {
  const result = await checkSinglePracticeAnswer(req.body);
  res.status(200).json(new ApiResponse(200, "Answer evaluated", result));
});
