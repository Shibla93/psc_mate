import { api } from "./api";

export interface WeeklyStudyPoint {
  label: string;
  startDate: string;
  endDate: string;
  minutes: number;
  hours: number;
}

export interface MonthlyStudyPoint {
  monthKey: string;
  label: string;
  minutes: number;
  hours: number;
}

export interface SubjectAnalyticsItem {
  _id: string;
  titleMl: string;
  marks: number;
  totalChapters: number;
  completedChapters: number;
  completionPercent: number;
  studiedHours: number;
  avgTestAccuracy: number | null;
}

export interface TestTrendPoint {
  _id: string;
  testTitleMl: string;
  dateKey: string;
  score: number;
  maxScore: number;
  scorePercent: number;
  accuracyPercent: number;
}

export interface AnalyticsData {
  weeklyStudyHours: WeeklyStudyPoint[];
  monthlyStudyHours: MonthlyStudyPoint[];
  subjectCompletion: SubjectAnalyticsItem[];
  testPerformanceTrend: TestTrendPoint[];
  strongSubjects: SubjectAnalyticsItem[];
  weakSubjects: SubjectAnalyticsItem[];
  streakHistory: {
    currentStreakDays: number;
    longestStreakDays: number;
    totalActiveDays: number;
    last30Days: Array<{ dateKey: string; minutes: number }>;
  };
}

export const analyticsService = {
  async getAnalytics() {
    const res = await api.get<{
      success: boolean;
      data: AnalyticsData;
    }>("/analytics");
    return res.data.data;
  },
};
