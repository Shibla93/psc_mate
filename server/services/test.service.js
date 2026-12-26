import mongoose from "mongoose";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subscription } from "../models/Subscription.js";
import { TestAttempt } from "../models/TestAttempt.js";
import { ApiError } from "../utils/ApiError.js";

const assertPremiumAccess = async (user) => {
  if (!user || user.role === "admin") return;

  const activeSub = await Subscription.findOne({
    userId: user._id,
    status: "active",
  })
    .sort({ createdAt: -1 });

  if (!activeSub || !activeSub.isValidPremium()) {
    throw new ApiError(
      403,
      "This is a Premium mock test. Please contact PSC Mate to upgrade your plan."
    );
  }
};

export const listPublishedTests = async ({
  userId,
  testType,
  subjectId,
  chapterId,
}) => {
  const filter = { isPublished: true };
  if (testType) filter.testType = testType;
  if (subjectId && mongoose.isValidObjectId(subjectId)) {
    filter.subjectId = subjectId;
  }
  if (chapterId && mongoose.isValidObjectId(chapterId)) {
    filter.chapterId = chapterId;
  }

  const [tests, userAttempts] = await Promise.all([
    MockTest.find(filter)
      .sort({ createdAt: -1 })
      .populate("subjectId", "titleMl titleEn")
      .populate("chapterId", "titleMl titleEn")
      .lean(),
    TestAttempt.find({ userId })
      .sort({ submittedAt: -1 })
      .select("mockTestId score maxScore accuracyPercent submittedAt")
      .lean(),
  ]);

  const latestAttemptMap = new Map();
  for (const att of userAttempts) {
    const key = att.mockTestId.toString();
    if (!latestAttemptMap.has(key)) {
      latestAttemptMap.set(key, att);
    }
  }

  return tests.map((test) => ({
    _id: test._id,
    titleMl: test.titleMl,
    titleEn: test.titleEn,
    testType: test.testType,
    subject: test.subjectId || null,
    chapter: test.chapterId || null,
    questionCount: test.questionIds?.length || 0,
    durationMinutes: test.durationMinutes,
    marksPerQuestion: test.marksPerQuestion,
    negativeMark: test.negativeMark,
    isPremium: test.isPremium,
    lastAttempt: latestAttemptMap.get(test._id.toString()) || null,
  }));
};

export const getTestForAttempt = async (testId, user = null) => {
  if (!mongoose.isValidObjectId(testId)) {
    throw new ApiError(400, "Invalid mock test ID");
  }

  const test = await MockTest.findOne({ _id: testId, isPublished: true })
    .populate("subjectId", "titleMl titleEn")
    .populate("chapterId", "titleMl titleEn")
    .populate({
      path: "questionIds",
      match: { isActive: true },
      select:
        "subjectId topicId chapterId category examName examYear questionMl questionEn options difficulty",
    })
    .lean();

  if (!test) {
    throw new ApiError(404, "Mock test not found or not published");
  }

  if (test.isPremium) {
    await assertPremiumAccess(user);
  }

  return {
    _id: test._id,
    titleMl: test.titleMl,
    titleEn: test.titleEn,
    testType: test.testType,
    subject: test.subjectId || null,
    chapter: test.chapterId || null,
    durationMinutes: test.durationMinutes,
    marksPerQuestion: test.marksPerQuestion,
    negativeMark: test.negativeMark,
    questions: test.questionIds || [],
  };
};

export const submitMockTestAttempt = async ({
  userId,
  testId,
  answers,
  timeTakenSeconds,
}) => {
  if (!mongoose.isValidObjectId(testId)) {
    throw new ApiError(400, "Invalid mock test ID");
  }

  const test = await MockTest.findOne({ _id: testId, isPublished: true })
    .populate({
      path: "questionIds",
      match: { isActive: true },
      populate: { path: "topicId", select: "titleMl" },
    })
    .lean();

  if (!test || !test.questionIds?.length) {
    throw new ApiError(404, "Mock test has no active questions");
  }

  const answerMap = new Map(
    answers.map((a) => [a.questionId, a])
  );

  let attemptedCount = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const topicStatsMap = new Map();
  const evaluatedAnswers = [];
  const questionReviews = [];

  for (const q of test.questionIds) {
    const qId = q._id.toString();
    const submitted = answerMap.get(qId);
    const selected =
      submitted?.selectedOptionIndex !== undefined
        ? submitted.selectedOptionIndex
        : null;

    let isCorrect = false;
    if (selected === null) {
      unansweredCount += 1;
    } else {
      attemptedCount += 1;
      isCorrect = selected === q.correctOptionIndex;
      if (isCorrect) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    }

    const topicIdStr = q.topicId?._id ? q.topicId._id.toString() : "general";
    if (!topicStatsMap.has(topicIdStr)) {
      topicStatsMap.set(topicIdStr, {
        topicId: q.topicId?._id || null,
        topicTitleMl: q.topicId?.titleMl || "General",
        correct: 0,
        total: 0,
      });
    }
    const tEntry = topicStatsMap.get(topicIdStr);
    tEntry.total += 1;
    if (isCorrect) tEntry.correct += 1;

    evaluatedAnswers.push({
      questionId: q._id,
      selectedOptionIndex: selected,
      isCorrect,
      timeSpentSeconds: submitted?.timeSpentSeconds || 0,
    });

    questionReviews.push({
      _id: q._id,
      category: q.category,
      examName: q.examName,
      examYear: q.examYear,
      questionMl: q.questionMl,
      questionEn: q.questionEn,
      options: q.options,
      selectedOptionIndex: selected,
      correctOptionIndex: q.correctOptionIndex,
      isCorrect,
      explanationMl: q.explanationMl,
      explanationEn: q.explanationEn,
    });
  }

  const totalQuestions = test.questionIds.length;
  const rawScore =
    correctCount * test.marksPerQuestion - wrongCount * test.negativeMark;
  const score = Number(rawScore.toFixed(2));
  const maxScore = Number((totalQuestions * test.marksPerQuestion).toFixed(2));
  const accuracyPercent =
    attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  const topicBreakdown = Array.from(topicStatsMap.values()).map((item) => ({
    ...item,
    accuracyPercent:
      item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0,
  }));

  const attempt = await TestAttempt.create({
    userId,
    mockTestId: test._id,
    answers: evaluatedAnswers,
    totalQuestions,
    attemptedCount,
    correctCount,
    wrongCount,
    unansweredCount,
    score,
    maxScore,
    accuracyPercent,
    topicBreakdown,
    timeTakenSeconds,
    submittedAt: new Date(),
  });

  return {
    attempt: attempt.toJSON(),
    testTitleMl: test.titleMl,
    marksPerQuestion: test.marksPerQuestion,
    negativeMark: test.negativeMark,
    questionReviews,
  };
};

export const listUserAttempts = async (userId) => {
  return TestAttempt.find({ userId })
    .sort({ submittedAt: -1 })
    .limit(50)
    .populate("mockTestId", "titleMl titleEn testType marksPerQuestion negativeMark")
    .lean();
};

export const getAttemptDetailForUser = async ({ userId, attemptId }) => {
  if (!mongoose.isValidObjectId(attemptId)) {
    throw new ApiError(400, "Invalid attempt ID");
  }

  const attempt = await TestAttempt.findOne({ _id: attemptId, userId })
    .populate("mockTestId", "titleMl titleEn testType marksPerQuestion negativeMark")
    .populate({
      path: "answers.questionId",
      select:
        "category examName examYear questionMl questionEn options correctOptionIndex explanationMl explanationEn",
    })
    .lean();

  if (!attempt) {
    throw new ApiError(404, "Test attempt not found");
  }

  return attempt;
};

export const listPracticeQuestions = async ({
  subjectId,
  chapterId,
  category,
  limit = 20,
}) => {
  const filter = { isActive: true };
  if (subjectId && mongoose.isValidObjectId(subjectId)) {
    filter.subjectId = subjectId;
  }
  if (chapterId && mongoose.isValidObjectId(chapterId)) {
    filter.chapterId = chapterId;
  }
  if (
    category &&
    ["official_pyq", "verified_practice", "model"].includes(category)
  ) {
    filter.category = category;
  }

  return Question.find(filter)
    .sort({ createdAt: -1 })
    .limit(Math.min(50, Math.max(1, Number(limit) || 20)))
    .select(
      "subjectId topicId chapterId category examName examYear questionMl questionEn options difficulty isVerified"
    )
    .populate("subjectId", "titleMl titleEn")
    .lean();
};

export const checkSinglePracticeAnswer = async ({
  questionId,
  selectedOptionIndex,
}) => {
  if (!mongoose.isValidObjectId(questionId)) {
    throw new ApiError(400, "Invalid question ID");
  }

  const question = await Question.findOne({
    _id: questionId,
    isActive: true,
  }).lean();

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  return {
    questionId: question._id,
    selectedOptionIndex,
    correctOptionIndex: question.correctOptionIndex,
    isCorrect: selectedOptionIndex === question.correctOptionIndex,
    explanationMl: question.explanationMl,
    explanationEn: question.explanationEn,
  };
};
