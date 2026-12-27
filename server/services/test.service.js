import mongoose from "mongoose";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { TestAttempt } from "../models/TestAttempt.js";
import { ApiError } from "../utils/ApiError.js";
import { hasActivePremiumPass } from "../utils/subscriptionUtils.js";

const FREE_FULL_TEST_PREVIEW = 1;
const FREE_TOPIC_TEST_PREVIEW = 2;
const FREE_PRACTICE_PREVIEW_LIMIT = 10;

const getTestSortPriority = (t) => {
  const title = t.titleMl || "";
  if (/Degree Prelims/i.test(title)) return 2;
  if (/LDC|എൽ\.ഡി\.സി|Official PYQ|Chapter Quiz|Sports & Awards/i.test(title)) {
    return 0;
  }
  return 1;
};

/**
 * Deterministically picks 1 Full Paper + 2 Subject/Topic Tests as Free Preview
 * so students can try the app before unlocking the ₹99 LDC 2027 Pass.
 * Any test explicitly marked `isPremium: true` is never free.
 */
const getFreePreviewTestIdSet = async () => {
  const candidates = await MockTest.find({
    isPublished: true,
    isPremium: { $ne: true },
  })
    .select("_id testType titleMl questionIds createdAt")
    .sort({ createdAt: -1 })
    .lean();

  const nonEmpty = candidates
    .filter((t) => (t.questionIds?.length || 0) > 0)
    .sort((a, b) => getTestSortPriority(a) - getTestSortPriority(b));

  const freeIds = new Set();
  const fullPapers = nonEmpty.filter((t) => t.testType === "full_mock");
  const topicTests = nonEmpty.filter((t) => t.testType !== "full_mock");

  for (const t of fullPapers.slice(0, FREE_FULL_TEST_PREVIEW)) {
    freeIds.add(t._id.toString());
  }
  for (const t of topicTests.slice(0, FREE_TOPIC_TEST_PREVIEW)) {
    freeIds.add(t._id.toString());
  }

  return freeIds;
};

const assertCanAccessTest = async (test, user) => {
  if (!user || user.role === "admin") return;

  const hasPremium = await hasActivePremiumPass(user);
  if (hasPremium) return;

  if (test.isPremium) {
    throw new ApiError(
      403,
      "Unlock the LDC 2027 Exam Pass (₹99 Launch Offer) to access all Mock Tests & PYQs."
    );
  }

  const freeIds = await getFreePreviewTestIdSet();
  if (!freeIds.has(test._id.toString())) {
    throw new ApiError(
      403,
      "Free preview includes 3 sample tests. Unlock the LDC 2027 Exam Pass (₹99 Launch Offer) for all 53+ Mock Tests!"
    );
  }
};

export const listPublishedTests = async ({
  user = null,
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

  const [tests, userAttempts, hasPremium, freeIds] = await Promise.all([
    MockTest.find(filter)
      .sort({ createdAt: -1 })
      .populate("subjectId", "titleMl titleEn")
      .populate("chapterId", "titleMl titleEn")
      .lean(),
    TestAttempt.find({ userId })
      .sort({ submittedAt: -1 })
      .select("mockTestId score maxScore accuracyPercent submittedAt")
      .lean(),
    hasActivePremiumPass(user),
    getFreePreviewTestIdSet(),
  ]);

  const latestAttemptMap = new Map();
  for (const att of userAttempts) {
    const key = att.mockTestId.toString();
    if (!latestAttemptMap.has(key)) {
      latestAttemptMap.set(key, att);
    }
  }

  return tests.map((test) => {
    const isFreePreview = !test.isPremium && freeIds.has(test._id.toString());
    const isLocked = !hasPremium && !isFreePreview;

    return {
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
      isPremium: Boolean(test.isPremium || !isFreePreview),
      isFreePreview,
      isLocked,
      lastAttempt: latestAttemptMap.get(test._id.toString()) || null,
    };
  });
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

  await assertCanAccessTest(test, user);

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
  user = null,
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

  if (user) {
    await assertCanAccessTest(test, user);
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
  user = null,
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

  const [hasPremium, totalAvailableCount] = await Promise.all([
    hasActivePremiumPass(user),
    Question.countDocuments(filter),
  ]);

  const effectiveLimit = hasPremium
    ? Math.min(50, Math.max(1, Number(limit) || 20))
    : Math.min(FREE_PRACTICE_PREVIEW_LIMIT, Math.max(1, Number(limit) || 10));

  const questions = await Question.find(filter)
    .sort({ createdAt: -1 })
    .limit(effectiveLimit)
    .select(
      "subjectId topicId chapterId category examName examYear questionMl questionEn options difficulty isVerified"
    )
    .populate("subjectId", "titleMl titleEn")
    .lean();

  return {
    questions,
    isLimitedPreview: !hasPremium && totalAvailableCount > effectiveLimit,
    totalAvailableCount,
    previewLimit: FREE_PRACTICE_PREVIEW_LIMIT,
  };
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
