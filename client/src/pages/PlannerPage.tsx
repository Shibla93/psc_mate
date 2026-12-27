import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  BookOpen,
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
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchSyllabus } from "../redux/slices/syllabusSlice";
import { api, extractApiErrorMessage } from "../services/api";
import type { SyllabusChapter, SyllabusTopicNode } from "../services/syllabusService";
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

const LDC_PLANNER_TOPICS = [
  { id: "history", label: "History", subjectCode: "general-knowledge" },
  { id: "geography", label: "Geography", subjectCode: "general-knowledge" },
  { id: "economics", label: "Economics", subjectCode: "general-knowledge" },
  { id: "constitution", label: "Constitution", subjectCode: "general-knowledge" },
  { id: "physics", label: "Physics", subjectCode: "general-knowledge" },
  { id: "chemistry", label: "Chemistry", subjectCode: "general-knowledge" },
  { id: "biology", label: "Biology", subjectCode: "general-knowledge" },
  { id: "it", label: "IT & Computer", subjectCode: "general-knowledge" },
  { id: "maths", label: "Maths", subjectCode: "arithmetic-mental-ability" },
  { id: "mental", label: "Mental Ability", subjectCode: "arithmetic-mental-ability" },
  { id: "english", label: "English", subjectCode: "general-english" },
  { id: "malayalam", label: "Malayalam", subjectCode: "regional-language" },
  { id: "ca", label: "Current Affairs", subjectCode: "current-affairs" },
] as const;

const collectPlannerChapters = (
  topics: SyllabusTopicNode[]
): SyllabusChapter[] => {
  const list: SyllabusChapter[] = [];
  for (const t of topics) {
    list.push(...t.chapters);
    list.push(...collectPlannerChapters(t.topics));
  }
  return list;
};

export function PlannerPage() {
  const dispatch = useAppDispatch();
  const { subjects: syllabusTree } = useAppSelector((state) => state.syllabus);
  const [showSyllabusPicker, setShowSyllabusPicker] = useState(false);
  const [pickerTopicId, setPickerTopicId] = useState("");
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
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(
        `pscmate_planner_topics_${getLocalDateKey(new Date())}`
      );
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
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

  useEffect(() => {
    if (syllabusTree.length === 0) {
      dispatch(fetchSyllabus());
    }
  }, [dispatch, syllabusTree.length]);

  const pickerGroups = useMemo(() => {
    const groups: Array<{ id: string; title: string; chapters: SyllabusChapter[] }> = [];
    for (const s of syllabusTree) {
      for (const t of s.topics) {
        const chs = [...t.chapters, ...collectPlannerChapters(t.topics)];
        if (chs.length > 0) {
          groups.push({ id: t._id, title: t.titleMl, chapters: chs });
        }
      }
    }
    return groups;
  }, [syllabusTree]);

  const activePickerGroup =
    pickerGroups.find((g) => g.id === pickerTopicId) || pickerGroups[0] || null;

  const handleAddChapterTask = async (chapterTitle: string) => {
    setSaving(true);
    setError("");
    try {
      const updated = await plannerService.addTask(selectedDate, {
        title: chapterTitle,
        subjectId: null,
        targetDate: selectedDate,
      });
      setPlan(updated);
      const [pending] = await Promise.all([
        plannerService.getPendingTasks(),
        loadMonthData(),
      ]);
      setPendingTasks(pending);
      showTempNotice("Chapter added to today's plan.");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const resolveSubjectIdByCode = useCallback(
    (code: string) => {
      const found = subjects.find((s) => {
        const key = `${s.titleEn || ""} ${s.titleMl || ""}`.toLowerCase();
        return (
          (code === "general-knowledge" &&
            (key.includes("general knowledge") ||
              key.includes("പൊതുവിജ്ഞാനം"))) ||
          (code === "current-affairs" &&
            (key.includes("current affairs") || key.includes("ആനുകാലിക"))) ||
          (code === "arithmetic-mental-ability" &&
            (key.includes("arithmetic") || key.includes("ലഘുഗണിതം"))) ||
          (code === "general-english" &&
            (key.includes("english") || key.includes("ഇംഗ്ലീഷ്"))) ||
          (code === "regional-language" &&
            (key.includes("regional") || key.includes("പ്രാദേശിക")))
        );
      });
      return found?._id || "";
    },
    [subjects]
  );

  const [sessionTopicId, setSessionTopicId] = useState("history");
  const [newTaskTopicId, setNewTaskTopicId] = useState("");

  const handleTimerSubjectChange = (topicId: string) => {
    setSessionTopicId(topicId);
    const topic = LDC_PLANNER_TOPICS.find((t) => t.id === topicId);
    if (topic) {
      setSessionSubjectId(resolveSubjectIdByCode(topic.subjectCode));
    }
  };

  const handleTaskSubjectChange = (topicId: string) => {
    setNewTaskTopicId(topicId);
    const topic = LDC_PLANNER_TOPICS.find((t) => t.id === topicId);
    setNewTaskSubjectId(
      topic ? resolveSubjectIdByCode(topic.subjectCode) : ""
    );
  };

  // Timer tick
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
        try {
          const saved = window.localStorage.getItem(
            `pscmate_planner_topics_${selectedDate}`
          );
          setSelectedTopicIds(saved ? JSON.parse(saved) : []);
        } catch {
          setSelectedTopicIds([]);
        }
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
      try {
        window.localStorage.setItem(
          `pscmate_planner_topics_${selectedDate}`,
          JSON.stringify(selectedTopicIds)
        );
      } catch {
        // Ignore storage errors
      }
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

  const syncSubjectIdsFromTopics = (nextTopicIds: string[]) => {
    const neededCodes = new Set(
      LDC_PLANNER_TOPICS.filter((t) => nextTopicIds.includes(t.id)).map(
        (t) => t.subjectCode
      )
    );
    const matchedIds = subjects
      .filter((s) => {
        const key = `${s.titleEn || ""} ${s.titleMl || ""}`.toLowerCase();
        return (
          (neededCodes.has("general-knowledge") &&
            (key.includes("general knowledge") ||
              key.includes("പൊതുവിജ്ഞാനം"))) ||
          (neededCodes.has("current-affairs") &&
            (key.includes("current affairs") || key.includes("ആനുകാലിക"))) ||
          (neededCodes.has("arithmetic-mental-ability") &&
            (key.includes("arithmetic") || key.includes("ലഘുഗണിതം"))) ||
          (neededCodes.has("general-english") &&
            (key.includes("english") || key.includes("ഇംഗ്ലീഷ്"))) ||
          (neededCodes.has("regional-language") &&
            (key.includes("regional") || key.includes("പ്രാദേശിക")))
        );
      })
      .map((s) => s._id);
    setSelectedSubjectIds(matchedIds);
  };

  const toggleTopicChip = (topicId: string) => {
    setSelectedTopicIds((prev) => {
      const next = prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId];
      syncSubjectIdsFromTopics(next);
      return next;
    });
  };

  const handleAddSelectedTopicsAsTasks = async () => {
    if (selectedTopicIds.length === 0) return;
    setSaving(true);
    setError("");
    try {
      const existingTitles = new Set(
        (plan?.tasks || []).map((t) => t.title.toLowerCase())
      );
      let latestPlan = plan;
      let addedCount = 0;

      for (const topicId of selectedTopicIds) {
        const topic = LDC_PLANNER_TOPICS.find((t) => t.id === topicId);
        if (!topic) continue;
        const taskTitle = `Study ${topic.label}`;
        if (existingTitles.has(taskTitle.toLowerCase())) continue;

        latestPlan = await plannerService.addTask(selectedDate, {
          title: taskTitle,
          subjectId: null,
          targetDate: selectedDate,
        });
        existingTitles.add(taskTitle.toLowerCase());
        addedCount += 1;
      }

      if (latestPlan) setPlan(latestPlan);
      const [pending] = await Promise.all([
        plannerService.getPendingTasks(),
        loadMonthData(),
      ]);
      setPendingTasks(pending);
      showTempNotice(
        addedCount > 0
          ? `Added ${addedCount} syllabus task${addedCount === 1 ? "" : "s"} to today.`
          : "All selected subjects are already in today's tasks."
      );
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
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
              <p className="font-mono text-4xl font-extrabold tracking-wider">
                {formatTimer(timerSeconds)}
              </p>

              <div className="mt-3 flex items-center justify-center gap-1.5">
                {[15, 25, 45, 60].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setManualMinutes(mins)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                      manualMinutes === mins
                        ? "bg-teal-400 text-slate-950"
                        : "bg-white/10 text-indigo-100 hover:bg-white/20"
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>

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
                  Save
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Subject
                </label>
                <select
                  value={sessionTopicId}
                  onChange={(e) => handleTimerSubjectChange(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {LDC_PLANNER_TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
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
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Subjects for {selectedDate} ({selectedTopicIds.length}/
                    {LDC_PLANNER_TOPICS.length})
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedTopicIds.length > 0 && (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={handleAddSelectedTopicsAsTasks}
                        className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                      >
                        + Add as Tasks
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        const allIds = LDC_PLANNER_TOPICS.map((t) => t.id);
                        setSelectedTopicIds(allIds);
                        syncSubjectIdsFromTopics(allIds);
                      }}
                      className="text-[11px] font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      Select All
                    </button>
                    {selectedTopicIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTopicIds([]);
                          setSelectedSubjectIds([]);
                        }}
                        className="text-[11px] font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {LDC_PLANNER_TOPICS.map((topic) => {
                    const active = selectedTopicIds.includes(topic.id);
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => toggleTopicChip(topic.id)}
                        className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "border-indigo-600 bg-indigo-600 text-white shadow-xs"
                            : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {active && <Check size={12} />}
                        {topic.label}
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
              <button
                type="button"
                onClick={() => setShowSyllabusPicker((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  showSyllabusPicker
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                <BookOpen size={14} />
                {showSyllabusPicker ? "Hide Syllabus" : "Pick from Syllabus"}
              </button>
            </div>

            {showSyllabusPicker && activePickerGroup && (
              <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/20">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-indigo-800 dark:text-indigo-200">
                    Tap a chapter to add straight to {selectedDate}
                  </p>
                  <select
                    value={activePickerGroup.id}
                    onChange={(e) => setPickerTopicId(e.target.value)}
                    className="rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-indigo-500 dark:border-indigo-800 dark:bg-slate-900 dark:text-slate-100"
                  >
                    {pickerGroups.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.title} ({g.chapters.length})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-3 max-h-48 overflow-y-auto pr-1">
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {activePickerGroup.chapters.map((ch) => (
                      <button
                        key={ch._id}
                        type="button"
                        disabled={saving}
                        onClick={() => handleAddChapterTask(ch.titleMl)}
                        className="flex items-center justify-between gap-2 rounded-xl border border-white bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 shadow-2xs transition hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <span className="line-clamp-1">{ch.titleMl}</span>
                        <Plus size={13} className="shrink-0 text-indigo-500" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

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
                    value={newTaskTopicId}
                    onChange={(e) => handleTaskSubjectChange(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:col-span-3"
                  >
                    <option value="">Any Subject</option>
                    {LDC_PLANNER_TOPICS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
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
