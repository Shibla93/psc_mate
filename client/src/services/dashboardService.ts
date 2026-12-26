import { api } from "./api";

export interface SubjectProgressItem {
  _id: string;
  code: string;
  titleMl: string;
  titleEn: string;
  marks: number;
  totalChapters: number;
  completedChapters: number;
  completionPercent: number;
}

export interface WeeklyDayStudy {
  dateKey: string;
  minutes: number;
}

export interface UpcomingRevisionItem {
  _id: string;
  nextRevisionDate: string;
  status: string;
  needsExtraRevision: boolean;
  subjectTitleMl: string;
  chapterTitleMl: string;
}

export interface RecentMockScoreItem {
  _id: string;
  testTitleMl: string;
  testType: string;
  score: number;
  maxScore: number;
  accuracyPercent: number;
  submittedAt: string;
}

export interface DashboardData {
  syllabusSummary: {
    totalChapters: number;
    completedChapters: number;
    inProgressChapters: number;
    pendingChapters: number;
    completionPercent: number;
  };
  subjectProgress: SubjectProgressItem[];
  studyActivity: {
    todayTargetMinutes: number;
    dailyStudyMinutes: number;
    weeklyStudyMinutes: number;
    weeklyTargetMinutes: number;
    currentStreakDays: number;
    weeklyStudyProgress: WeeklyDayStudy[];
    todayTasksPending: number;
    todayTasksCompleted: number;
  };
  upcomingRevisions: UpcomingRevisionItem[];
  recentMockScores: RecentMockScoreItem[];
  examCountdown: {
    examTitle: string;
    isAnnounced: boolean;
    officialExamDate: string | null;
    daysRemaining: number | null;
    announcementNote: string;
  };
}

interface DashboardApiEnvelope {
  success: boolean;
  message: string;
  data: DashboardData;
}

export const dashboardService = {
  async getDashboard() {
    const res = await api.get<DashboardApiEnvelope>("/dashboard");
    return res.data.data;
  },
};
