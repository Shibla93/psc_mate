import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import { api, extractApiErrorMessage } from "../services/api";
import {
  plannerService,
  type CalendarPlanSummary,
  type DailyStudyPlan,
  type PendingTaskItem,
  type PlannerSubjectRef,
  type StudySessionItem,
} from "../services/plannerService";

const getLocalDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatTimer = (seconds: number) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return [hrs, mins, secs]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
};

export function PlannerPage() {
  const todayKey = useMemo(() => getLocalDateKey(new Date()), []);
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const [subjects, setSubjects] = useState<PlannerSubjectRef[]>([]);
  const [plan, setPlan] = useState<DailyStudyPlan | null>(null);
  const [calendarMap, setCalendarMap] = useState<
    Record<string, CalendarPlanSummary>
  >({});
  const [pendingTasks, setPendingTasks] = useState<PendingTaskItem[]>([]);
  const [sessions, setSessions] = useState<StudySessionItem[]>([]);
  const [taskTab, setTaskTab] = useState<"day" | "pending">("day");

  const [targetHours, setTargetHours] = useState(3);
  const [selectedSubjectIds, setSelectedSubjectIds] = useState<string[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskSubjectId, setNewTaskSubjectId] = useState("");
  const [newTaskTargetDate, setNewTaskTargetDate] = useState("");

  // Study timer & manual session logger
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [sessionSubjectId, setSessionSubjectId] = useState("");
  const [manualMinutes, setManualMinutes] = useState(30);
  const [sessionNotes, setSessionNotes] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Tick timer
  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const monthRange = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const start = getLocalDateKey(new Date(year, month, 1));
    const end = getLocalDateKey(new Date(year, month + 1, 0));
    return { year, month, start, end };
  }, [calendarMonth]);

  const loadMonthData = useCallback(async () => {
    try {
      const rangePlans = await plannerService.getCalendarPlans(
        monthRange.start,
        monthRange.end
      );
      const map: Record<string, CalendarPlanSummary> = {};
      rangePlans.forEach((p) => {
        map[p.dateKey] = p;
      });
      setCalendarMap(map);
    } catch {
      // Calendar dots are supplementary; main error handled on day fetch
    }
  }, [monthRange.end, monthRange.start]);

  useEffect(() => {
    let active = true;
    api
      .get<{ data: { subjects: PlannerSubjectRef[] } }>("/syllabus/subjects")
      .then((res) => {
        if (!active) return;
        const list = res.data.data.subjects;
        setSubjects(list);
        if (list.length > 0) {
          setSessionSubjectId((prev) => prev || list[0]._id);
        }
      })
      .catch(() => {
        // Handled by main planner fetch if API is offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      plannerService.getDailyPlan(selectedDate),
      plannerService.getSessions(selectedDate),
      plannerService.getPendingTasks(),
    ])
      .then(([dayPlan, daySessions, allPending]) => {
        if (!active) return;
        setPlan(dayPlan);
        setTargetHours(Number((dayPlan.targetMinutes / 60).toFixed(2)));
        setSelectedSubjectIds(dayPlan.selectedSubjectIds.map((s) => s._id));
        setSessions(daySessions);
        setPendingTasks(allPending);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(extractApiErrorMessage(err, "Failed to load study planner"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedDate]);

  useEffect(() => {
    let active = true;
    plannerService
      .getCalendarPlans(monthRange.start, monthRange.end)
      .then((rangePlans) => {
        if (!active) return;
        const map: Record<string, CalendarPlanSummary> = {};
        rangePlans.forEach((p) => {
          map[p.dateKey] = p;
        });
        setCalendarMap(map);
      })
      .catch(() => {
        // Calendar dots are supplementary
      });
    return () => {
      active = false;
    };
  }, [monthRange.end, monthRange.start]);

  const showTempNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 2500);
  };

  const handleSavePlanSettings = async () => {
    setSaving(true);
    setError("");
    try {
      const mins = Math.min(960, Math.max(15, Math.round(targetHours * 60)));
      const updated = await plannerService.updateDailyPlan(selectedDate, {
        targetMinutes: mins,
        selectedSubjectIds,
      });
      setPlan(updated);
      await loadMonthData();
      showTempNotice("Daily plan updated.");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const toggleSubjectChip = (subjectId: string) => {
    setSelectedSubjectIds((prev) =>
      prev.includes(subjectId)
        ? prev.filter((id) => id !== subjectId)
        : [...prev, subjectId]
    );
  };

  const handleAddTask = async (e: FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setSaving(true);
    setError("");
    try {
      const updated = await plannerService.addTask(selectedDate, {
        title: newTaskTitle.trim(),
        subjectId: newTaskSubjectId || null,
        targetDate: newTaskTargetDate || null,
      });
      setPlan(updated);
      setNewTaskTitle("");
      setNewTaskTargetDate("");
      const [pending] = await Promise.all([
        plannerService.getPendingTasks(),
        loadMonthData(),
      ]);
      setPendingTasks(pending);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleTask = async (
    dateKey: string,
    taskId: string,
    isCompleted: boolean
  ) => {
    setError("");
    try {
      const updated = await plannerService.toggleTask(
        dateKey,
        taskId,
        isCompleted
      );
      if (dateKey === selectedDate) {
        setPlan(updated);
      }
      const [pending] = await Promise.all([
        plannerService.getPendingTasks(),
        loadMonthData(),
      ]);
      setPendingTasks(pending);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    setError("");
    try {
      const updated = await plannerService.deleteTask(selectedDate, taskId);
      setPlan(updated);
      const [pending] = await Promise.all([
        plannerService.getPendingTasks(),
        loadMonthData(),
      ]);
      setPendingTasks(pending);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleLogSession = async (source: "timer" | "manual") => {
    if (!sessionSubjectId) {
      setError("Please select a subject before logging a study session.");
      return;
    }

    const durationMinutes =
      source === "timer"
        ? Math.max(1, Math.round(timerSeconds / 60))
        : manualMinutes;

    setSaving(true);
    setError("");
    try {
      const created = await plannerService.logSession({
        subjectId: sessionSubjectId,
        dateKey: selectedDate,
        durationMinutes,
        source,
        notes: sessionNotes,
      });
      setSessions((prev) => [created, ...prev]);
      setSessionNotes("");
      if (source === "timer") {
        setTimerRunning(false);
        setTimerSeconds(0);
      }
      showTempNotice(`Logged ${durationMinutes} min study session.`);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  // Calendar days calculation
  const calendarDays = useMemo(() => {
    const firstWeekday = new Date(
      monthRange.year,
      monthRange.month,
      1
    ).getDay();
    const totalDays = new Date(
      monthRange.year,
      monthRange.month + 1,
      0
    ).getDate();

    const cells: Array<{ day: number | null; dateKey: string }> = [];
    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push({ day: null, dateKey: `empty-${i}` });
    }
    for (let d = 1; d <= totalDays; d += 1) {
      const dateKey = getLocalDateKey(
        new Date(monthRange.year, monthRange.month, d)
      );
      cells.push({ day: d, dateKey });
    }
    return cells;
  }, [monthRange.month, monthRange.year]);

  const totalMinutesLoggedToday = sessions.reduce(
    (sum, s) => sum + s.durationMinutes,
    0
  );

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/50 dark:text-rose-300">
          {error}
        </div>
      )}

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/50 dark:text-emerald-300">
          {notice}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Calendar + Study Timer Column */}
        <div className="space-y-6 lg:col-span-5">
          {/* Calendar Card */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarDays size={18} className="text-indigo-600" />
                <h3 className="text-base font-bold">
                  {calendarMonth.toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </h3>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setCalendarMonth(
                      new Date(monthRange.year, monthRange.month - 1, 1)
                    )
                  }
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCalendarMonth(
                      new Date(monthRange.year, monthRange.month + 1, 1)
                    )
                  }
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-400">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div key={d} className="py-1">
                  {d}
                </div>
              ))}
            </div>

            <div className="mt-1 grid grid-cols-7 gap-1">
              {calendarDays.map((cell) => {
                if (!cell.day) {
                  return <div key={cell.dateKey} className="h-10" />;
                }

                const isSelected = cell.dateKey === selectedDate;
                const isToday = cell.dateKey === todayKey;
                const summary = calendarMap[cell.dateKey];
                const hasTasks = (summary?.totalTasks || 0) > 0;
                const allDone =
                  hasTasks && summary.completedTasks === summary.totalTasks;

                return (
                  <button
                    key={cell.dateKey}
                    type="button"
                    onClick={() => setSelectedDate(cell.dateKey)}
                    className={`relative flex h-10 flex-col items-center justify-center rounded-xl text-xs font-semibold transition ${
                      isSelected
                        ? "bg-indigo-600 text-white shadow-sm"
                        : isToday
                          ? "border border-indigo-300 bg-indigo-50/70 text-indigo-700 dark:border-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
                          : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span>{cell.day}</span>
                    {hasTasks && (
                      <span
                        className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                          isSelected
                            ? "bg-white"
                            : allDone
                              ? "bg-emerald-500"
                              : "bg-amber-500"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Study Timer & Logger Card */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-teal-600" />
                <h3 className="text-base font-bold">Study Session Timer</h3>
              </div>
              <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-950/50 dark:text-teal-300">
                {totalMinutesLoggedToday}m logged
              </span>
            </div>

            <div className="mt-4 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 p-5 text-center text-white">
              <p className="font-mono text-3xl font-extrabold tracking-wider">
                {formatTimer(timerSeconds)}
              </p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setTimerRunning((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100"
                >
                  {timerRunning ? <Pause size={14} /> : <Play size={14} />}
                  {timerRunning ? "Pause" : "Start"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerSeconds(0);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/25"
                >
                  <RotateCcw size={14} />
                  Reset
                </button>
                <button
                  type="button"
                  disabled={saving || timerSeconds < 60}
                  onClick={() => handleLogSession("timer")}
                  className="rounded-xl bg-teal-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-600 disabled:opacity-50"
                >
                  Save Timer
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Subject
                </label>
                <select
                  value={sessionSubjectId}
                  onChange={(e) => setSessionSubjectId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {subjects.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.titleMl}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2">
                <input
                  type="number"
                  min={1}
                  max={720}
                  value={manualMinutes}
                  onChange={(e) => setManualMinutes(Number(e.target.value))}
                  className="w-24 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <input
                  type="text"
                  value={sessionNotes}
                  onChange={(e) => setSessionNotes(e.target.value)}
                  placeholder="Optional study note..."
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleLogSession("manual")}
                  className="shrink-0 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  + Log Mins
                </button>
              </div>
            </div>

            {sessions.length > 0 && (
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                {sessions.slice(0, 4).map((s) => (
                  <li
                    key={s._id}
                    className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300"
                  >
                    <span className="truncate">{s.subjectId?.titleMl}</span>
                    <span className="shrink-0 font-semibold text-indigo-600 dark:text-indigo-400">
                      {s.durationMinutes}m ({s.source})
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Daily Plan & Tasks Column */}
        <div className="space-y-6 lg:col-span-7">
          {/* Plan Settings */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold">
                  Plan for {selectedDate}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Set daily hours and subjects to focus on
                </p>
              </div>

              <button
                type="button"
                disabled={saving || loading}
                onClick={handleSavePlanSettings}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Save size={14} />
                )}
                Save Plan
              </button>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Daily Target (Hours)
                </label>
                <input
                  type="number"
                  min={0.5}
                  max={16}
                  step={0.5}
                  value={targetHours}
                  onChange={(e) => setTargetHours(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Subjects for {selectedDate}
                </label>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((subject) => {
                    const active = selectedSubjectIds.includes(subject._id);
                    return (
                      <button
                        key={subject._id}
                        type="button"
                        onClick={() => toggleSubjectChip(subject._id)}
                        className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                          active
                            ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-500/20 dark:text-indigo-200"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {subject.titleMl}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Tasks Card */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTaskTab("day")}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    taskTab === "day"
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  Day Tasks ({plan?.tasks.length || 0})
                </button>
                <button
                  type="button"
                  onClick={() => setTaskTab("pending")}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    taskTab === "pending"
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  All Pending ({pendingTasks.length})
                </button>
              </div>
            </div>

            {taskTab === "day" && (
              <>
                <form
                  onSubmit={handleAddTask}
                  className="mt-4 grid gap-2.5 sm:grid-cols-12"
                >
                  <input
                    type="text"
                    required
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Add a study task (e.g., Kerala Renaissance notes)..."
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 sm:col-span-6"
                  />
                  <select
                    value={newTaskSubjectId}
                    onChange={(e) => setNewTaskSubjectId(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:col-span-3"
                  >
                    <option value="">Any Subject</option>
                    {subjects.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.titleMl}
                      </option>
                    ))}
                  </select>
                  <input
                    type="date"
                    value={newTaskTargetDate}
                    onChange={(e) => setNewTaskTargetDate(e.target.value)}
                    aria-label="Target completion date"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-xs text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:col-span-2"
                  />
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-3 py-2.5 text-white hover:bg-indigo-700 disabled:opacity-60 sm:col-span-1"
                    aria-label="Add task"
                  >
                    <Plus size={18} />
                  </button>
                </form>

                {loading ? (
                  <div className="mt-5 h-24 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
                ) : !plan || plan.tasks.length === 0 ? (
                  <p className="mt-6 rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    No tasks added for {selectedDate} yet.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-2.5">
                    {plan.tasks.map((task) => (
                      <li
                        key={task._id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              handleToggleTask(
                                selectedDate,
                                task._id,
                                !task.isCompleted
                              )
                            }
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                              task.isCompleted
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : "border-slate-300 bg-white text-transparent dark:border-slate-600 dark:bg-slate-900"
                            }`}
                          >
                            <Check size={13} />
                          </button>
                          <div className="min-w-0">
                            <p
                              className={`truncate text-sm ${
                                task.isCompleted
                                  ? "text-slate-400 line-through"
                                  : "font-medium text-slate-800 dark:text-slate-100"
                              }`}
                            >
                              {task.title}
                            </p>
                            <div className="flex flex-wrap gap-2 text-[11px] text-slate-400">
                              {task.subjectId && (
                                <span>{task.subjectId.titleMl}</span>
                              )}
                              {task.targetDate && (
                                <span>
                                  Due:{" "}
                                  {new Date(
                                    task.targetDate
                                  ).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteTask(task._id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                          aria-label="Delete task"
                        >
                          <Trash2 size={15} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}

            {taskTab === "pending" && (
              <div className="mt-4">
                {pendingTasks.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    All study tasks are completed!
                  </p>
                ) : (
                  <ul className="space-y-2.5">
                    {pendingTasks.map((task) => (
                      <li
                        key={task._id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              handleToggleTask(task.dateKey, task._id, true)
                            }
                            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white text-transparent hover:border-emerald-500 dark:border-slate-600 dark:bg-slate-900"
                          >
                            <Check size={13} />
                          </button>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">
                              {task.title}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              Planned: {task.dateKey}
                              {task.subjectTitleMl
                                ? ` • ${task.subjectTitleMl}`
                                : ""}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
