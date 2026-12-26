import { Chapter } from "../models/Chapter.js";
import { StudentProgress } from "../models/StudentProgress.js";
import { StudySession } from "../models/StudySession.js";
import { Subject } from "../models/Subject.js";
import { TestAttempt } from "../models/TestAttempt.js";
import {
  calculateStudyStreak,
  getDateKey,
  getLastNDaysKeys,
} from "../utils/dateUtils.js";

const computeLongestStreak = (sortedDateKeysAsc) => {
  if (!sortedDateKeysAsc.length) return 0;
  let longest = 1;
  let current = 1;

  for (let i = 1; i < sortedDateKeysAsc.length; i += 1) {
    const prev = new Date(`${sortedDateKeysAsc[i - 1]}T00:00:00Z`).getTime();
    const curr = new Date(`${sortedDateKeysAsc[i]}T00:00:00Z`).getTime();
    const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      current += 1;
      if (current > longest) longest = current;
    } else if (diffDays > 1) {
      current = 1;
    }
  }
  return longest;
};

const getLastNMonthsKeys = (months = 6) => {
  const keys = [];
  const now = new Date();
  for (let i = months - 1; i >= 0; i -= 1) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    const ym = d.toISOString().slice(0, 7);
    const label = d.toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
      timeZone: "UTC",
    });
    keys.push({ ym, label });
  }
  return keys;
};

export const getStudentAnalytics = async (userId) => {
  const todayKey = getDateKey(new Date());
  const yesterdayKey = getDateKey(new Date(Date.now() - 24 * 60 * 60 * 1000));
  const last30Keys = getLastNDaysKeys(30);
  const last56Keys = getLastNDaysKeys(56); // 8 weeks
  const monthBuckets = getLastNMonthsKeys(6);
  const earliestMonthPrefix = monthBuckets[0].ym;

  const [
    subjects,
    chapterCounts,
    completedCounts,
    sessions,
    allDistinctDateKeys,
    attempts,
  ] = await Promise.all([
    Subject.find({ isActive: true }).sort({ order: 1 }).lean(),
    Chapter.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: "$subjectId", total: { $sum: 1 } } },
    ]),
    StudentProgress.aggregate([
      { $match: { userId, status: "completed" } },
      { $group: { _id: "$subjectId", completed: { $sum: 1 } } },
    ]),
    StudySession.find({
      userId,
      dateKey: { $gte: `${earliestMonthPrefix}-01` },
    })
      .select("subjectId dateKey durationMinutes")
      .lean(),
    StudySession.distinct("dateKey", { userId }),
    TestAttempt.find({ userId })
      .sort({ submittedAt: 1 })
      .limit(20)
      .populate("mockTestId", "titleMl subjectId")
      .lean(),
  ]);

  // Maps
  const totalMap = new Map(
    chapterCounts.map((c) => [c._id.toString(), c.total])
  );
  const completedMap = new Map(
    completedCounts.map((c) => [c._id.toString(), c.completed])
  );

  const minutesByDay = new Map();
  const minutesByMonth = new Map();
  const minutesBySubject = new Map();

  for (const s of sessions) {
    minutesByDay.set(s.dateKey, (minutesByDay.get(s.dateKey) || 0) + s.durationMinutes);
    const ym = s.dateKey.slice(0, 7);
    minutesByMonth.set(ym, (minutesByMonth.get(ym) || 0) + s.durationMinutes);
    const subId = s.subjectId.toString();
    minutesBySubject.set(subId, (minutesBySubject.get(subId) || 0) + s.durationMinutes);
  }

  // 1. Weekly study hours (8 rolling 7-day buckets)
  const weeklyStudyHours = [];
  for (let w = 0; w < 8; w += 1) {
    const slice = last56Keys.slice(w * 7, (w + 1) * 7);
    const mins = slice.reduce((sum, dk) => sum + (minutesByDay.get(dk) || 0), 0);
    weeklyStudyHours.push({
      label: `W${w + 1}`,
      startDate: slice[0],
      endDate: slice[slice.length - 1],
      minutes: mins,
      hours: Number((mins / 60).toFixed(1)),
    });
  }

  // 2. Monthly study hours (last 6 months)
  const monthlyStudyHours = monthBuckets.map(({ ym, label }) => {
    const mins = minutesByMonth.get(ym) || 0;
    return {
      monthKey: ym,
      label,
      minutes: mins,
      hours: Number((mins / 60).toFixed(1)),
    };
  });

  // 3. Test performance & accuracy trend + per-subject test accuracy
  const subjectTestStats = new Map();
  const testPerformanceTrend = attempts.map((att) => {
    const scorePercent =
      att.maxScore > 0 ? Math.round((att.score / att.maxScore) * 100) : 0;

    if (att.mockTestId?.subjectId) {
      const subId = att.mockTestId.subjectId.toString();
      const prev = subjectTestStats.get(subId) || { sumAcc: 0, count: 0 };
      subjectTestStats.set(subId, {
        sumAcc: prev.sumAcc + att.accuracyPercent,
        count: prev.count + 1,
      });
    }

    return {
      _id: att._id,
      testTitleMl: att.mockTestId?.titleMl || "Mock Test",
      dateKey: getDateKey(new Date(att.submittedAt)),
      score: att.score,
      maxScore: att.maxScore,
      scorePercent: Math.max(0, scorePercent),
      accuracyPercent: att.accuracyPercent,
    };
  });

  // 4. Subject-wise completion + strong/weak analysis
  const subjectCompletion = subjects.map((subj) => {
    const id = subj._id.toString();
    const totalChapters = totalMap.get(id) || 0;
    const completedChapters = completedMap.get(id) || 0;
    const completionPercent =
      totalChapters > 0
        ? Math.round((completedChapters / totalChapters) * 100)
        : 0;
    const studiedMinutes = minutesBySubject.get(id) || 0;
    const testStat = subjectTestStats.get(id);
    const avgTestAccuracy = testStat
      ? Math.round(testStat.sumAcc / testStat.count)
      : null;

    return {
      _id: subj._id,
      titleMl: subj.titleMl,
      marks: subj.marks,
      totalChapters,
      completedChapters,
      completionPercent,
      studiedHours: Number((studiedMinutes / 60).toFixed(1)),
      avgTestAccuracy,
    };
  });

  const subjectsWithActivity = subjectCompletion.filter(
    (s) => s.completedChapters > 0 || s.studiedHours > 0 || s.avgTestAccuracy !== null
  );

  const rankedSubjects = [...subjectsWithActivity].sort((a, b) => {
    const scoreA = a.avgTestAccuracy !== null ? (a.avgTestAccuracy + a.completionPercent) / 2 : a.completionPercent;
    const scoreB = b.avgTestAccuracy !== null ? (b.avgTestAccuracy + b.completionPercent) / 2 : b.completionPercent;
    return scoreB - scoreA;
  });

  const strongSubjects = rankedSubjects.slice(0, 2);
  const weakSubjects =
    rankedSubjects.length > 1
      ? rankedSubjects.slice(-2).reverse()
      : [];

  // 5. Streak history
  const sortedAsc = [...allDistinctDateKeys].sort();
  const sortedDesc = [...sortedAsc].reverse();

  const streakHistory = {
    currentStreakDays: calculateStudyStreak(sortedDesc, todayKey, yesterdayKey),
    longestStreakDays: computeLongestStreak(sortedAsc),
    totalActiveDays: sortedAsc.length,
    last30Days: last30Keys.map((dateKey) => ({
      dateKey,
      minutes: minutesByDay.get(dateKey) || 0,
    })),
  };

  return {
    weeklyStudyHours,
    monthlyStudyHours,
    subjectCompletion,
    testPerformanceTrend,
    strongSubjects,
    weakSubjects,
    streakHistory,
  };
};
