import { api } from "./api";
import type { QuestionCategory, TestType } from "./testService";
import type { CurrentAffairCategory } from "./contentService";

export interface AdminSubjectQuestionCount {
  _id: string;
  code: string;
  titleMl: string;
  titleEn?: string;
  marks: number;
  total: number;
  pyqs: number;
}

export interface AdminStats {
  students: { total: number; active: number };
  syllabus: { subjects: number; topics: number; chapters: number };
  assessments: {
    totalQuestions: number;
    pyqQuestions: number;
    totalMockTests: number;
    publishedMockTests: number;
    totalTestAttempts: number;
    bySubject?: AdminSubjectQuestionCount[];
    testsByType?: {
      full_mock: number;
      subject: number;
      chapter: number;
    };
  };
  currentAffairs: { total: number; published: number };
}

export type SubscriptionPlan = "free" | "monthly" | "yearly" | "exam_pass";

export interface AdminStudentSubscription {
  plan: SubscriptionPlan;
  status: "active" | "expired" | "cancelled" | "pending";
  expiresAt?: string | null;
  amountInr?: number;
  paymentProvider?: string;
  paymentReference?: string;
}

export interface AdminStudentRecord {
  _id: string;
  name: string;
  email: string;
  preferredLanguage: "ml" | "en";
  isActive: boolean;
  createdAt: string;
  lastLoginAt: string | null;
  subscription?: AdminStudentSubscription;
}

export interface ExamSettingRecord {
  examTitle: string;
  isExamDateAnnounced: boolean;
  officialExamDate: string | null;
  announcementNote: string;
}

export interface AdminQuestionRecord {
  _id: string;
  subjectId: { _id: string; titleMl: string } | string;
  category: QuestionCategory;
  examName?: string;
  examYear?: number | null;
  questionMl: string;
  options: Array<{ textMl: string; textEn?: string }>;
  correctOptionIndex: number;
  explanationMl?: string;
  difficulty: "easy" | "medium" | "hard";
  isVerified: boolean;
}

export interface AdminMockTestRecord {
  _id: string;
  titleMl: string;
  testType: TestType;
  subjectId?: { _id: string; titleMl: string } | null;
  questionIds: string[];
  durationMinutes: number;
  marksPerQuestion: number;
  negativeMark: number;
  isPublished: boolean;
}

export interface AdminCurrentAffairRecord {
  _id: string;
  dateKey: string;
  category: CurrentAffairCategory;
  titleMl: string;
  summaryMl: string;
  keyFactsMl: string[];
  sourceName?: string;
  isPublished: boolean;
}

export interface ParsedPdfQuestion {
  questionNumber: number;
  questionMl: string;
  options: Array<{ textMl: string }>;
  correctOptionIndex: number;
  explanationMl: string;
}

export interface PdfParseResult {
  totalPages: number;
  totalExtracted: number;
  detectedEncoding?: string;
  encodingWarning?: string;
  rawTextPreview: string;
  parsedQuestions: ParsedPdfQuestion[];
}

export const adminService = {
  async getStats() {
    const res = await api.get<{ data: AdminStats }>("/admin/stats");
    return res.data.data;
  },

  async getExamSetting() {
    const res = await api.get<{ data: { setting: ExamSettingRecord } }>(
      "/admin/exam-setting"
    );
    return res.data.data.setting;
  },

  async updateExamSetting(payload: ExamSettingRecord) {
    const res = await api.put<{ data: { setting: ExamSettingRecord } }>(
      "/admin/exam-setting",
      payload
    );
    return res.data.data.setting;
  },

  async getStudents(search = "") {
    const q = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";
    const res = await api.get<{ data: { students: AdminStudentRecord[] } }>(
      `/admin/students${q}`
    );
    return res.data.data.students;
  },

  async setStudentActive(studentId: string, isActive: boolean) {
    const res = await api.patch<{ data: { student: AdminStudentRecord } }>(
      `/admin/students/${studentId}/status`,
      { isActive }
    );
    return res.data.data.student;
  },

  async setStudentSubscription(
    studentId: string,
    payload: {
      plan: SubscriptionPlan;
      durationDays?: number;
      amountInr?: number;
      paymentReference?: string;
    }
  ) {
    const res = await api.put<{
      data: { subscription: AdminStudentSubscription };
    }>(`/admin/students/${studentId}/subscription`, payload);
    return res.data.data.subscription;
  },

  async createSubject(payload: {
    code: string;
    titleMl: string;
    titleEn?: string;
    marks: number;
    order?: number;
  }) {
    const res = await api.post("/admin/subjects", payload);
    return res.data.data;
  },

  async createTopic(payload: {
    subjectId: string;
    parentTopicId?: string | null;
    code: string;
    titleMl: string;
    titleEn?: string;
    order?: number;
  }) {
    const res = await api.post("/admin/topics", payload);
    return res.data.data;
  },

  async createChapter(payload: {
    subjectId: string;
    topicId: string;
    code: string;
    titleMl: string;
    titleEn?: string;
    subtopics?: Array<{ titleMl: string; order: number }>;
    order?: number;
  }) {
    const res = await api.post("/admin/chapters", payload);
    return res.data.data;
  },

  async deleteChapter(chapterId: string) {
    await api.delete(`/admin/chapters/${chapterId}`);
  },

  async getQuestions(params?: { subjectId?: string; category?: string }) {
    const query = new URLSearchParams();
    if (params?.subjectId) query.set("subjectId", params.subjectId);
    if (params?.category) query.set("category", params.category);
    const qs = query.toString();
    const res = await api.get<{ data: { questions: AdminQuestionRecord[] } }>(
      `/admin/questions${qs ? `?${qs}` : ""}`
    );
    return res.data.data.questions;
  },

  async createQuestion(payload: {
    subjectId: string;
    category: QuestionCategory;
    examName?: string;
    examYear?: number | null;
    questionMl: string;
    options: Array<{ textMl: string }>;
    correctOptionIndex: number;
    explanationMl?: string;
    difficulty?: "easy" | "medium" | "hard";
    isVerified?: boolean;
  }) {
    const res = await api.post("/admin/questions", payload);
    return res.data.data;
  },

  async bulkImportQuestions(questions: unknown[]) {
    const res = await api.post<{ data: { count: number } }>(
      "/admin/questions/bulk",
      { questions }
    );
    return res.data.data.count;
  },

  async parseQuestionsPdf(file: File) {
    const formData = new FormData();
    formData.append("pdf", file);
    const res = await api.post<{ data: PdfParseResult }>(
      "/admin/questions/parse-pdf",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    return res.data.data;
  },

  async deleteQuestion(questionId: string) {
    await api.delete(`/admin/questions/${questionId}`);
  },

  async getMockTests() {
    const res = await api.get<{ data: { tests: AdminMockTestRecord[] } }>(
      "/admin/tests"
    );
    return res.data.data.tests;
  },

  async createMockTest(payload: {
    titleMl: string;
    testType: TestType;
    subjectId?: string | null;
    questionIds: string[];
    durationMinutes: number;
    marksPerQuestion?: number;
    negativeMark?: number;
    isPublished?: boolean;
  }) {
    const res = await api.post("/admin/tests", payload);
    return res.data.data;
  },

  async autoGenerateMockTest(payload: {
    titleMl: string;
    testType: "full_mock" | "subject";
    subjectId?: string | null;
    questionCount: number;
    durationMinutes: number;
    negativeMark: number;
    category: "all" | QuestionCategory;
    isPublished: boolean;
  }) {
    const res = await api.post<{
      data: { selectedQuestionCount: number; requestedCount: number };
    }>("/admin/tests/auto-generate", payload);
    return res.data.data;
  },

  async updateMockTest(testId: string, payload: { isPublished?: boolean }) {
    const res = await api.patch(`/admin/tests/${testId}`, payload);
    return res.data.data;
  },

  async deleteMockTest(testId: string) {
    await api.delete(`/admin/tests/${testId}`);
  },

  async getCurrentAffairs() {
    const res = await api.get<{
      data: { items: AdminCurrentAffairRecord[] };
    }>("/admin/current-affairs");
    return res.data.data.items;
  },

  async createCurrentAffair(payload: {
    dateKey: string;
    category: CurrentAffairCategory;
    titleMl: string;
    summaryMl: string;
    keyFactsMl?: string[];
    sourceName?: string;
    isPublished?: boolean;
  }) {
    const res = await api.post("/admin/current-affairs", payload);
    return res.data.data;
  },

  async updateCurrentAffair(id: string, payload: { isPublished?: boolean }) {
    const res = await api.patch(`/admin/current-affairs/${id}`, payload);
    return res.data.data;
  },

  async deleteCurrentAffair(id: string) {
    await api.delete(`/admin/current-affairs/${id}`);
  },

  async fetchRssCurrentAffairs(payload: {
    feedUrl?: string;
    category: CurrentAffairCategory;
    limit: number;
  }) {
    const res = await api.post<{
      data: {
        sourceName: string;
        fetchedTotal: number;
        createdDrafts: number;
        skippedDuplicates: number;
      };
    }>("/admin/current-affairs/fetch-rss", payload);
    return res.data.data;
  },
};
