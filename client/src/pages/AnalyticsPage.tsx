import { useEffect, useState } from "react";
import {
  AlertCircle,
  Award,
  BarChart3,
  Flame,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { extractApiErrorMessage } from "../services/api";
import {
  analyticsService,
  type AnalyticsData,
} from "../services/analyticsService";

const getHeatmapClass = (minutes: number) => {
  if (minutes === 0) return "bg-slate-100 dark:bg-slate-800";
  if (minutes < 45) return "bg-emerald-200 dark:bg-emerald-900";
  if (minutes < 120) return "bg-emerald-400 dark:bg-emerald-700";
  return "bg-emerald-600 dark:bg-emerald-500";
};

export function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    analyticsService
      .getAnalytics()
      .then((res) => {
        if (!active) return;
        setData(res);
        setError("");
      })
      .catch((err) => {
        if (active) setError(extractApiErrorMessage(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-28 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="h-72 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="h-72 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/50 dark:text-rose-300">
        <AlertCircle size={18} />
        <span>{error || "Analytics unavailable"}</span>
      </div>
    );
  }

  const {
    weeklyStudyHours,
    monthlyStudyHours,
    subjectCompletion,
    testPerformanceTrend,
    strongSubjects,
    weakSubjects,
    streakHistory,
  } = data;

  return (
    <div className="space-y-6">
      {/* Streak KPIs + 30-day Activity Heatmap */}
      <section className="grid gap-4 lg:grid-cols-12">
        <div className="grid grid-cols-3 gap-3 lg:col-span-5">
          {[
            {
              label: "Current Streak",
              value: `${streakHistory.currentStreakDays}d`,
              icon: Flame,
              tone: "text-orange-600 bg-orange-50 dark:bg-orange-500/15 dark:text-orange-300",
            },
            {
              label: "Longest Streak",
              value: `${streakHistory.longestStreakDays}d`,
              icon: Award,
              tone: "text-indigo-600 bg-indigo-50 dark:bg-indigo-500/15 dark:text-indigo-300",
            },
            {
              label: "Active Days",
              value: streakHistory.totalActiveDays,
              icon: BarChart3,
              tone: "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-300",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${card.tone}`}
                >
                  <Icon size={16} />
                </div>
                <p className="mt-2.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {card.label}
                </p>
                <h4 className="mt-0.5 text-xl font-extrabold">{card.value}</h4>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold">Study Streak History (Last 30 Days)</h3>
            <span className="text-[11px] text-slate-400">Less → More</span>
          </div>

          <div className="mt-4 grid grid-cols-10 gap-2 sm:grid-cols-15">
            {streakHistory.last30Days.map((day) => (
              <div
                key={day.dateKey}
                title={`${day.dateKey}: ${day.minutes} mins`}
                className={`h-6 rounded-md transition ${getHeatmapClass(
                  day.minutes
                )}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Weekly & Monthly Study Hours Charts */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-base font-bold">Weekly Study Hours (Last 8 Weeks)</h3>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyStudyHours}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="label" fontSize={12} />
                <YAxis fontSize={12} unit="h" />
                <Tooltip />
                <Bar
                  dataKey="hours"
                  name="Hours"
                  fill="#4f46e5"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-base font-bold">Monthly Study Hours (6 Months)</h3>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyStudyHours}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="label" fontSize={12} />
                <YAxis fontSize={12} unit="h" />
                <Tooltip />
                <Bar
                  dataKey="hours"
                  name="Hours"
                  fill="#0d9488"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Test Performance & Accuracy Trend */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-base font-bold">
          Mock Test Performance & Accuracy Graph
        </h3>

        {testPerformanceTrend.length === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed border-slate-200 py-10 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
            No mock tests attempted yet. Complete mock tests to plot your score
            and accuracy trends here.
          </p>
        ) : (
          <div className="mt-4 h-68 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={testPerformanceTrend}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="dateKey" fontSize={11} />
                <YAxis domain={[0, 100]} fontSize={12} unit="%" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="scorePercent"
                  name="Score %"
                  stroke="#4f46e5"
                  strokeWidth={2.5}
                />
                <Line
                  type="monotone"
                  dataKey="accuracyPercent"
                  name="Accuracy %"
                  stroke="#10b981"
                  strokeWidth={2.5}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      {/* Subject Completion + Strong vs Weak Subjects */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <h3 className="text-base font-bold">Subject-wise Completion</h3>
          <div className="mt-4 space-y-4">
            {subjectCompletion.map((s) => (
              <div key={s._id}>
                <div className="mb-1 flex justify-between text-xs font-medium">
                  <span>{s.titleMl}</span>
                  <span className="text-slate-500">
                    {s.completedChapters}/{s.totalChapters} ({s.completionPercent}%) •{" "}
                    {s.studiedHours}h studied
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500"
                    style={{ width: `${s.completionPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h4 className="flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
              <TrendingUp size={16} /> Strong Subjects
            </h4>
            {strongSubjects.length === 0 ? (
              <p className="mt-2 text-xs text-slate-400">
                Complete chapters or study sessions to identify strong subjects.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {strongSubjects.map((s) => (
                  <li
                    key={s._id}
                    className="flex items-center justify-between rounded-xl bg-emerald-50/70 px-3 py-2 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                  >
                    <span>{s.titleMl}</span>
                    <span>{s.completionPercent}% done</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h4 className="flex items-center gap-2 text-sm font-bold text-rose-700 dark:text-rose-300">
              <TrendingDown size={16} /> Needs More Attention
            </h4>
            {weakSubjects.length === 0 ? (
              <p className="mt-2 text-xs text-slate-400">
                Needs study activity across multiple subjects to compare.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {weakSubjects.map((s) => (
                  <li
                    key={s._id}
                    className="flex items-center justify-between rounded-xl bg-rose-50/70 px-3 py-2 text-xs font-semibold text-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
                  >
                    <span>{s.titleMl}</span>
                    <span>{s.completionPercent}% done</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
