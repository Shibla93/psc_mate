import { api } from "./api";

export type QuestionCategory = "official_pyq" | "verified_practice" | "model";
export type TestType = "subject" | "chapter" | "full_mock";

export interface QuestionOption {
  textMl: string;
  textEn?: string;
}

export interface TestSubjectRef {
  _id: string;
  titleMl: string;
  titleEn?: string;
}

export interface MockTestSummary {
  _id: string;
  titleMl: string;
  titleEn?: string;
  testType: TestType;
  subject: TestSubjectRef | null;
  chapter: TestSubjectRef | null;
  questionCount: number;
  durationMinutes: number;
  marksPerQuestion: number;
  negativeMark: number;
  isPremium: boolean;
  isFreePreview?: boolean;
  isLocked?: boolean;
  lastAttempt: {
    score: number;
    maxScore: number;
    accuracyPercent: number;
    submittedAt: string;
  } | null;
}

export interface ExamQuestion {
  _id: string;
  category: QuestionCategory;
  examName?: string;
  examYear?: number | null;
  questionMl: string;
  questionEn?: string;
  options: QuestionOption[];
  difficulty: "easy" | "medium" | "hard";
}

export interface TestRunnerData {
  _id: string;
  titleMl: string;
  titleEn?: string;
  testType: TestType;
  durationMinutes: number;
  marksPerQuestion: number;
  negativeMark: number;
  questions: ExamQuestion[];
}

export interface TopicBreakdownItem {
  topicId: string | null;
  topicTitleMl: string;
  correct: number;
  total: number;
  accuracyPercent: number;
}

export interface QuestionReviewItem {
  _id: string;
  category: QuestionCategory;
  examName?: string;
  examYear?: number | null;
  questionMl: string;
  questionEn?: string;
  options: QuestionOption[];
  selectedOptionIndex: number | null;
  correctOptionIndex: number;
  isCorrect: boolean;
  explanationMl?: string;
  explanationEn?: string;
}

export interface SubmitTestResult {
  attempt: {
    _id: string;
    totalQuestions: number;
    attemptedCount: number;
    correctCount: number;
    wrongCount: number;
    unansweredCount: number;
    score: number;
    maxScore: number;
    accuracyPercent: number;
    topicBreakdown: TopicBreakdownItem[];
    timeTakenSeconds: number;
    submittedAt: string;
  };
  testTitleMl: string;
  marksPerQuestion: number;
  negativeMark: number;
  questionReviews: QuestionReviewItem[];
}

export interface AttemptHistoryItem {
  _id: string;
  mockTestId: {
    _id: string;
    titleMl: string;
    testType: TestType;
    marksPerQuestion: number;
    negativeMark: number;
  } | null;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  maxScore: number;
  accuracyPercent: number;
  topicBreakdown: TopicBreakdownItem[];
  submittedAt: string;
}

export interface PracticeQuestionItem extends ExamQuestion {
  subjectId?: TestSubjectRef;
  isVerified: boolean;
}

export interface PracticeCheckResult {
  questionId: string;
  selectedOptionIndex: number;
  correctOptionIndex: number;
  isCorrect: boolean;
  explanationMl?: string;
  explanationEn?: string;
}

export const testService = {
  async listTests(testType?: TestType) {
    const q = testType ? `?testType=${testType}` : "";
    const res = await api.get<{
      success: boolean;
      data: { tests: MockTestSummary[] };
    }>(`/tests${q}`);
    return res.data.data.tests;
  },

  async startTest(testId: string) {
    const res = await api.get<{
      success: boolean;
      data: { test: TestRunnerData };
    }>(`/tests/${testId}/start`);
    return res.data.data.test;
  },

  async submitTest(
    testId: string,
    payload: {
      answers: Array<{
        questionId: string;
        selectedOptionIndex: number | null;
      }>;
      timeTakenSeconds: number;
    }
  ) {
    const res = await api.post<{
      success: boolean;
      data: SubmitTestResult;
    }>(`/tests/${testId}/submit`, payload);
    return res.data.data;
  },

  async getAttempts() {
    const res = await api.get<{
      success: boolean;
      data: { attempts: AttemptHistoryItem[] };
    }>("/tests/attempts");
    return res.data.data.attempts;
  },

  async getPracticeQuestions(params: {
    subjectId?: string;
    category?: QuestionCategory;
  }) {
    const query = new URLSearchParams();
    if (params.subjectId) query.set("subjectId", params.subjectId);
    if (params.category) query.set("category", params.category);
    const qs = query.toString();
    const res = await api.get<{
      success: boolean;
      data: {
        questions: PracticeQuestionItem[];
        isLimitedPreview?: boolean;
        totalAvailableCount?: number;
        previewLimit?: number;
      };
    }>(`/tests/practice${qs ? `?${qs}` : ""}`);
    return res.data.data;
  },

  async checkPracticeAnswer(questionId: string, selectedOptionIndex: number) {
    const res = await api.post<{
      success: boolean;
      data: PracticeCheckResult;
    }>("/tests/practice/check", { questionId, selectedOptionIndex });
    return res.data.data;
  },
};
