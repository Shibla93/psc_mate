import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Bell,
  BellRing,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flame,
  RefreshCw,
  RotateCcw,
  Target,
  Trophy,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchDashboard } from "../redux/slices/dashboardSlice";

const formatMinutes = (minutes: number) => {
  if (minutes < 60) return `${minutes}m`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
};

const shortDayLabel = (dateKey: string) => {
  const date = new Date(`${dateKey}T00:00:00Z`);
  return date.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
};

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { data, isLoading, error } = useAppSelector((state) => state.dashboard);
  const [reminderEnabled, setReminderEnabled] = useState(() => {
    try {
      return window.localStorage.getItem("pscmate_daily_reminder") === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    dispatch(fetchDashboard());
  }, [dispatch]);

  // Send one daily revision reminder notification when enabled & user has due revisions
  useEffect(() => {
    if (!reminderEnabled || !data) return;
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission !== "granted") return;

    const today = new Date().toISOString().slice(0, 10);
    const lastSent = window.localStorage.getItem("pscmate_last_reminder_date");
    const dueCount = data.upcomingRevisions?.length || 0;
    if (lastSent === today || dueCount === 0) return;

    try {
      new Notification("PSC Mate — Daily Revision Reminder", {
        body: `You have ${dueCount} revision topic${dueCount === 1 ? "" : "s"} due today. Keep your streak alive!`,
        icon: "/icon-192.png",
      });
      window.localStorage.setItem("pscmate_last_reminder_date", today);
    } catch {
      // Browser may block Notification constructor in some contexts
    }
  }, [data, reminderEnabled]);

  const handleToggleDailyReminder = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) return;

    if (reminderEnabled) {
      setReminderEnabled(false);
      window.localStorage.setItem("pscmate_daily_reminder", "false");
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      setReminderEnabled(true);
      window.localStorage.setItem("pscmate_daily_reminder", "true");
      try {
        new Notification("PSC Mate Daily Reminder Enabled!", {
          body: "We'll remind you about due revisions every day.",
          icon: "/icon-192.png",
        });
      } catch {
        // Ignore
      }
    }
  };

  if (isLoading && !data) {
    return (
      <div className="space-y-6">
        <div className="h-36 animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-28 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>
        <div className="h-60 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 shrink-0" size={20} />
          <div className="flex-1">
            <h3 className="font-semibold">Unable to load dashboard</h3>
            <p className="mt-1 text-sm opacity-90">{error}</p>
            <button
              onClick={() => dispatch(fetchDashboard())}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
            >
              <RefreshCw size={14} />
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const {
    syllabusSummary,
    subjectProgress,
    studyActivity,
    upcomingRevisions,
    recentMockScores,
    examCountdown,
  } = data;

  const dailyTargetPct =
    studyActivity.todayTargetMinutes > 0
      ? Math.min(
          100,
          Math.round(
            (studyActivity.dailyStudyMinutes / studyActivity.todayTargetMinutes) *
              100
          )
        )
      : 0;

  const maxWeekDayMinutes = Math.max(
    studyActivity.todayTargetMinutes,
    ...studyActivity.weeklyStudyProgress.map((d) => d.minutes),
    60
  );

  const statCards = [
    {
      label: "Syllabus Progress",
      value: `${syllabusSummary.completionPercent}%`,
      sub: `${syllabusSummary.inProgressChapters} in progress`,
      icon: Target,
      accent: "text-indigo-600 bg-indigo-50 dark:bg-indigo-500/15 dark:text-indigo-300",
    },
    {
      label: "Completed",
      value: syllabusSummary.completedChapters,
      sub: `of ${syllabusSummary.totalChapters} chapters`,
      icon: CheckCircle2,
      accent: "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-300",
    },
    {
      label: "Pending",
      value: syllabusSummary.pendingChapters,
      sub: "chapters remaining",
      icon: Clock,
      accent: "text-amber-600 bg-amber-50 dark:bg-amber-500/15 dark:text-amber-300",
    },
    {
      label: "Study Streak",
      value: `${studyActivity.currentStreakDays}d`,
      sub: `${formatMinutes(studyActivity.weeklyStudyMinutes)} this week`,
      icon: Flame,
      accent: "text-orange-600 bg-orange-50 dark:bg-orange-500/15 dark:text-orange-300",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-teal-600 p-6 text-white shadow-lg shadow-indigo-950/10 sm:p-7">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <CalendarClock size={14} />
              {examCountdown.isAnnounced && examCountdown.daysRemaining !== null
                ? `${examCountdown.daysRemaining} days to ${examCountdown.examTitle}`
                : `${examCountdown.examTitle} • Official date awaiting announcement`}
            </span>

            <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Hello, {user?.name?.split(" ")[0] || "Aspirant"}
            </h3>
            <p className="mt-1 text-sm text-indigo-100">
              Today&apos;s study:{" "}
              <span className="font-semibold text-white">
                {formatMinutes(studyActivity.dailyStudyMinutes)}
              </span>{" "}
              / {formatMinutes(studyActivity.todayTargetMinutes)} target
            </p>
          </div>

          <div className="w-full max-w-xs rounded-2xl bg-white/12 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Daily Target Progress</span>
              <span>{dailyTargetPct}%</span>
            </div>
            <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-teal-300 transition-all duration-500"
                style={{ width: `${dailyTargetPct}%` }}
              />
            </div>
            <div className="mt-2.5 flex justify-between text-[11px] text-indigo-100">
              <span>{studyActivity.todayTasksCompleted} tasks done</span>
              <span>{studyActivity.todayTasksPending} pending</span>
            </div>
          </div>
        </div>
      </section>

      {/* Official Kerala PSC Direct Links & Daily Revision Reminder */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
            Official PSC Links:
          </span>
          <a
            href="https://thulasi.psc.kerala.gov.in/thulasi/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-indigo-700"
          >
            Apply Direct (Thulasi) <ExternalLink size={12} />
          </a>
          <a
            href="https://www.keralapsc.gov.in/notifications"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            Notifications <ExternalLink size={12} />
          </a>
          <a
            href="https://www.keralapsc.gov.in/answer-key"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            Answer Keys <ExternalLink size={12} />
          </a>
        </div>

        <button
          type="button"
          onClick={handleToggleDailyReminder}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
            reminderEnabled
              ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
              : "border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
          }`}
        >
          {reminderEnabled ? <BellRing size={13} /> : <Bell size={13} />}
          {reminderEnabled
            ? "Daily Revision Alert ON"
            : "Enable Revision Alert"}
        </button>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${card.accent}`}
              >
                <Icon size={20} />
              </div>
              <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                {card.label}
              </p>
              <h4 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                {card.value}
              </h4>
              <p className="mt-0.5 text-xs text-slate-400">{card.sub}</p>
            </div>
          );
        })}
      </section>

      {/* Weekly Activity + Subject Progress */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Weekly Study Hours */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Weekly Study Progress
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Last 7 days ({formatMinutes(studyActivity.weeklyStudyMinutes)}{" "}
                total)
              </p>
            </div>
            <Link
              to="/planner"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
            >
              Plan <ArrowRight size={13} />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-7 items-end gap-2 pt-4">
            {studyActivity.weeklyStudyProgress.map((day) => {
              const heightPct = Math.max(
                8,
                Math.round((day.minutes / maxWeekDayMinutes) * 100)
              );
              return (
                <div
                  key={day.dateKey}
                  className="flex flex-col items-center gap-2"
                >
                  <span className="text-[10px] font-medium text-slate-400">
                    {day.minutes > 0 ? formatMinutes(day.minutes) : "0m"}
                  </span>
                  <div className="flex h-28 w-full items-end justify-center rounded-xl bg-slate-100/80 p-1 dark:bg-slate-800">
                    <div
                      className={`w-full rounded-lg transition-all ${
                        day.minutes > 0
                          ? "bg-gradient-to-t from-indigo-600 to-teal-500"
                          : "bg-slate-200 dark:bg-slate-700"
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {shortDayLabel(day.dateKey)}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Subject-wise Progress */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Subject-wise Syllabus Progress
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Live tracking from database
              </p>
            </div>
            <Link
              to="/syllabus"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
            >
              Open Syllabus <ArrowRight size={13} />
            </Link>
          </div>

          {subjectProgress.length === 0 ? (
            <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 py-10 text-center dark:border-slate-700">
              <BookOpen className="text-slate-400" size={28} />
              <p className="mt-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                Official syllabus not seeded in database yet
              </p>
              <p className="mt-1 max-w-sm text-xs text-slate-500 dark:text-slate-400">
                Once we verify and seed the official LDC syllabus in Phase 6,
                subject-wise progress will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {subjectProgress.map((subject) => (
                <div key={subject._id}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-800 dark:text-slate-100">
                      {subject.titleMl}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {subject.completedChapters}/{subject.totalChapters} (
                      {subject.completionPercent}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 transition-all duration-300"
                      style={{ width: `${subject.completionPercent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Upcoming Revisions & Recent Mock Tests */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Upcoming Revisions
            </h3>
            <Link
              to="/revision"
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
            >
              View All
            </Link>
          </div>

          {upcomingRevisions.length === 0 ? (
            <div className="mt-5 flex items-center gap-3 rounded-xl bg-slate-50 p-4 text-xs text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
              <RotateCcw size={18} className="shrink-0 text-slate-400" />
              <span>
                No revisions scheduled yet. Chapters you add to spaced revision
                will show up here.
              </span>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {upcomingRevisions.map((rev) => (
                <li
                  key={rev._id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2.5 text-sm dark:border-slate-800"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-800 dark:text-slate-100">
                      {rev.chapterTitleMl}
                    </p>
                    <p className="text-xs text-slate-400">
                      {rev.subjectTitleMl}
                    </p>
                  </div>
                  <span className="ml-3 shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                    {new Date(rev.nextRevisionDate).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Recent Mock Test Scores
            </h3>
            <Trophy size={18} className="text-amber-500" />
          </div>

          {recentMockScores.length === 0 ? (
            <div className="mt-5 flex items-center gap-3 rounded-xl bg-slate-50 p-4 text-xs text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
              <Trophy size={18} className="shrink-0 text-slate-400" />
              <span>
                No mock tests attempted yet. Your test scores and accuracy will
                appear here once you complete a test.
              </span>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {recentMockScores.map((attempt) => (
                <li
                  key={attempt._id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2.5 text-sm dark:border-slate-800"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-800 dark:text-slate-100">
                      {attempt.testTitleMl}
                    </p>
                    <p className="text-xs text-slate-400">
                      Accuracy: {attempt.accuracyPercent}%
                    </p>
                  </div>
                  <span className="ml-3 shrink-0 font-bold text-indigo-600 dark:text-indigo-400">
                    {attempt.score}/{attempt.maxScore}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
