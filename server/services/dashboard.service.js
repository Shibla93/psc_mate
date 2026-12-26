import { AppSetting } from "../models/AppSetting.js";
import { Chapter } from "../models/Chapter.js";
import { Revision } from "../models/Revision.js";
import { StudentProgress } from "../models/StudentProgress.js";
import { StudyPlan } from "../models/StudyPlan.js";
import { StudySession } from "../models/StudySession.js";
import { Subject } from "../models/Subject.js";
import { TestAttempt } from "../models/TestAttempt.js";
import {
  calculateStudyStreak,
  getDateKey,
  getLastNDaysKeys,
} from "../utils/dateUtils.js";

export const getStudentDashboardData = async (user) => {
  const userId = user._id;
  const todayKey = getDateKey(new Date());
  const yesterdayKey = getDateKey(new Date(Date.now() - 24 * 60 * 60 * 1000));
  const weekKeys = getLastNDaysKeys(7);

  const [
    subjects,
    chapterCountsBySubject,
    completedCountsBySubject,
    inProgressCount,
    todayPlan,
    weeklySessions,
    allStudyDateKeys,
    upcomingRevisions,
    recentAttempts,
    examSetting,
  ] = await Promise.all([
    Subject.find({ isActive: true }).sort({ order: 1 }).lean(),
    Chapter.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: "$subjectId", totalChapters: { $sum: 1 } } },
    ]),
    StudentProgress.aggregate([
      { $match: { userId, status: "completed" } },
      { $group: { _id: "$subjectId", completedChapters: { $sum: 1 } } },
    ]),
    StudentProgress.countDocuments({ userId, status: "in_progress" }),
    StudyPlan.findOne({ userId, dateKey: todayKey }).lean(),
    StudySession.aggregate([
      { $match: { userId, dateKey: { $in: weekKeys } } },
      { $group: { _id: "$dateKey", totalMinutes: { $sum: "$durationMinutes" } } },
    ]),
    StudySession.distinct("dateKey", { userId }),
    Revision.find({ userId, status: { $ne: "mastered" } })
      .sort({ nextRevisionDate: 1 })
      .limit(5)
      .populate("subjectId", "titleMl titleEn")
      .populate("chapterId", "titleMl titleEn")
      .lean(),
    TestAttempt.find({ userId })
      .sort({ submittedAt: -1 })
      .limit(5)
      .populate("mockTestId", "titleMl titleEn testType")
      .lean(),
    AppSetting.findOne({ key: "ldc_2027_exam" }).lean(),
  ]);

  const totalMap = new Map(
    chapterCountsBySubject.map((item) => [item._id.toString(), item.totalChapters])
  );
  const completedMap = new Map(
    completedCountsBySubject.map((item) => [
      item._id.toString(),
      item.completedChapters,
    ])
  );

  let totalChapters = 0;
  let completedChapters = 0;

  const subjectProgress = subjects.map((subject) => {
    const id = subject._id.toString();
    const total = totalMap.get(id) || 0;
    const completed = completedMap.get(id) || 0;
    totalChapters += total;
    completedChapters += completed;

    return {
      _id: subject._id,
      code: subject.code,
      titleMl: subject.titleMl,
      titleEn: subject.titleEn,
      marks: subject.marks,
      totalChapters: total,
      completedChapters: completed,
      completionPercent: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  });

  const pendingChapters = Math.max(0, totalChapters - completedChapters);
  const completionPercent =
    totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0;

  const weeklyMinutesMap = new Map(
    weeklySessions.map((entry) => [entry._id, entry.totalMinutes])
  );

  const weeklyStudyProgress = weekKeys.map((dateKey) => ({
    dateKey,
    minutes: weeklyMinutesMap.get(dateKey) || 0,
  }));

  const dailyStudyMinutes = weeklyMinutesMap.get(todayKey) || 0;
  const weeklyStudyMinutes = weeklyStudyProgress.reduce(
    (sum, day) => sum + day.minutes,
    0
  );
  const todayTargetMinutes =
    todayPlan?.targetMinutes || user.dailyTargetMinutes || 180;

  const sortedDateKeysDesc = [...allStudyDateKeys].sort().reverse();
  const currentStreakDays = calculateStudyStreak(
    sortedDateKeysDesc,
    todayKey,
    yesterdayKey
  );

  let examCountdown = {
    examTitle: examSetting?.examTitle || "Kerala PSC LDC 2027",
    isAnnounced: false,
    officialExamDate: null,
    daysRemaining: null,
    announcementNote: examSetting?.announcementNote || "",
  };

  if (examSetting?.isExamDateAnnounced && examSetting?.officialExamDate) {
    const diffMs =
      new Date(examSetting.officialExamDate).getTime() - Date.now();
    examCountdown = {
      examTitle: examSetting.examTitle,
      isAnnounced: true,
      officialExamDate: examSetting.officialExamDate,
      daysRemaining: Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24))),
      announcementNote: examSetting.announcementNote || "",
    };
  }

  return {
    syllabusSummary: {
      totalChapters,
      completedChapters,
      inProgressChapters: inProgressCount,
      pendingChapters,
      completionPercent,
    },
    subjectProgress,
    studyActivity: {
      todayTargetMinutes,
      dailyStudyMinutes,
      weeklyStudyMinutes,
      weeklyTargetMinutes: todayTargetMinutes * 7,
      currentStreakDays,
      weeklyStudyProgress,
      todayTasksPending: todayPlan
        ? todayPlan.tasks.filter((t) => !t.isCompleted).length
        : 0,
      todayTasksCompleted: todayPlan
        ? todayPlan.tasks.filter((t) => t.isCompleted).length
        : 0,
    },
    upcomingRevisions: upcomingRevisions.map((rev) => ({
      _id: rev._id,
      nextRevisionDate: rev.nextRevisionDate,
      status: rev.status,
      needsExtraRevision: rev.needsExtraRevision,
      subjectTitleMl: rev.subjectId?.titleMl || "",
      chapterTitleMl: rev.chapterId?.titleMl || "",
    })),
    recentMockScores: recentAttempts.map((attempt) => ({
      _id: attempt._id,
      testTitleMl: attempt.mockTestId?.titleMl || "Mock Test",
      testType: attempt.mockTestId?.testType || "full_mock",
      score: attempt.score,
      maxScore: attempt.maxScore,
      accuracyPercent: attempt.accuracyPercent,
      submittedAt: attempt.submittedAt,
    })),
    examCountdown,
  };
};
