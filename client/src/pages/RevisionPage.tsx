import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  History,
  Loader2,
  Plus,
  RotateCcw,
  Settings2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchSyllabus } from "../redux/slices/syllabusSlice";
import { extractApiErrorMessage } from "../services/api";
import {
  revisionService,
  type RevisionConfidence,
  type RevisionFilter,
  type RevisionItem,
  type RevisionStats,
} from "../services/revisionService";
import type { SyllabusChapter, SyllabusTopicNode } from "../services/syllabusService";

const collectTopicChapters = (topics: SyllabusTopicNode[]): SyllabusChapter[] => {
  const list: SyllabusChapter[] = [];
  for (const t of topics) {
    list.push(...t.chapters);
    list.push(...collectTopicChapters(t.topics));
  }
  return list;
};

const parseScheduleInput = (raw: string): number[] => {
  return raw
    .split(",")
    .map((part) => Number(part.trim()))
    .filter((num) => Number.isInteger(num) && num >= 1 && num <= 365);
};

export function RevisionPage() {
  const dispatch = useAppDispatch();
  const { subjects } = useAppSelector((state) => state.syllabus);

  const [filter, setFilter] = useState<RevisionFilter>("all");
  const [stats, setStats] = useState<RevisionStats>({
    total: 0,
    dueCount: 0,
    upcomingCount: 0,
    needsExtraCount: 0,
    masteredCount: 0,
  });
  const [revisions, setRevisions] = useState<RevisionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Add revision form state
  const [selectedSubjectId, setSelectedSubjectId] = useState("");
  const [selectedChapterId, setSelectedChapterId] = useState("");
  const [scheduleInput, setScheduleInput] = useState("1, 3, 7, 30");
  const [startImmediately, setStartImmediately] = useState(true);

  // Per-card drawers
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [reviewNote, setReviewNote] = useState("");
  const [historyOpenId, setHistoryOpenId] = useState<string | null>(null);
  const [editingScheduleId, setEditingScheduleId] = useState<string | null>(
    null
  );
  const [editScheduleText, setEditScheduleText] = useState("");

  useEffect(() => {
    if (subjects.length === 0) {
      dispatch(fetchSyllabus());
    }
  }, [dispatch, subjects.length]);

  const topicOptions = useMemo(() => {
    const groups: Array<{ id: string; title: string; chapters: SyllabusChapter[] }> = [];
    for (const s of subjects) {
      for (const t of s.topics) {
        const chs = [...t.chapters, ...collectTopicChapters(t.topics)];
        if (chs.length > 0) {
          groups.push({ id: t._id, title: t.titleMl, chapters: chs });
        }
      }
    }
    return groups;
  }, [subjects]);

  const activeTopicOption =
    topicOptions.find((t) => t.id === selectedSubjectId) ||
    topicOptions[0] ||
    null;

  const subjectChapters = useMemo(
    () => activeTopicOption?.chapters || [],
    [activeTopicOption]
  );

  const activeSubjectId = activeTopicOption?.id || "";
  const activeChapterId =
    selectedChapterId &&
    subjectChapters.some((ch) => ch._id === selectedChapterId)
      ? selectedChapterId
      : subjectChapters[0]?._id || "";

  const refreshRevisions = useCallback(async (activeFilter: RevisionFilter) => {
    const data = await revisionService.getRevisions(activeFilter);
    setStats(data.stats);
    setRevisions(data.revisions);
  }, []);

  useEffect(() => {
    let active = true;
    revisionService
      .getRevisions(filter)
      .then((data) => {
        if (!active) return;
        setStats(data.stats);
        setRevisions(data.revisions);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(extractApiErrorMessage(err, "Failed to load revisions"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filter]);

  const showTempNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 2600);
  };

  const handleAddRevision = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeChapterId) return;

    const parsedSchedule = parseScheduleInput(scheduleInput);
    if (parsedSchedule.length === 0) {
      setError("Enter valid positive day intervals, e.g. 1, 3, 7, 30");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await revisionService.createRevision({
        chapterId: activeChapterId,
        scheduleDays: parsedSchedule,
        startImmediately,
      });
      await refreshRevisions(filter);
      showTempNotice("Topic added to revision schedule.");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCompleteRevision = async (
    revisionId: string,
    confidence: RevisionConfidence
  ) => {
    setSubmitting(true);
    setError("");
    try {
      await revisionService.completeRevision(revisionId, {
        confidence,
        notes: reviewNote,
      });
      setReviewingId(null);
      setReviewNote("");
      await refreshRevisions(filter);
      showTempNotice(
        confidence === "low"
          ? "Flagged for extra revision tomorrow."
          : "Revision logged and next date scheduled."
      );
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveScheduleEdit = async (revisionId: string) => {
    const parsed = parseScheduleInput(editScheduleText);
    if (parsed.length === 0) {
      setError("Enter valid positive day intervals, e.g. 1, 3, 7, 30");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await revisionService.updateRevision(revisionId, {
        scheduleDays: parsed,
      });
      setEditingScheduleId(null);
      await refreshRevisions(filter);
      showTempNotice("Revision intervals updated.");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (revisionId: string) => {
    setError("");
    try {
      await revisionService.deleteRevision(revisionId);
      await refreshRevisions(filter);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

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

      {/* KPI Strip */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: "Due Now",
            value: stats.dueCount,
            icon: CalendarClock,
            tone: "text-amber-600 bg-amber-50 dark:bg-amber-500/15 dark:text-amber-300",
          },
          {
            label: "Upcoming",
            value: stats.upcomingCount,
            icon: RotateCcw,
            tone: "text-indigo-600 bg-indigo-50 dark:bg-indigo-500/15 dark:text-indigo-300",
          },
          {
            label: "Needs Extra Review",
            value: stats.needsExtraCount,
            icon: AlertTriangle,
            tone: "text-rose-600 bg-rose-50 dark:bg-rose-500/15 dark:text-rose-300",
          },
          {
            label: "Mastered",
            value: stats.masteredCount,
            icon: Sparkles,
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
                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${card.tone}`}
              >
                <Icon size={18} />
              </div>
              <p className="mt-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                {card.label}
              </p>
              <h4 className="mt-0.5 text-2xl font-extrabold">{card.value}</h4>
            </div>
          );
        })}
      </section>

      {/* Add Chapter to Revision */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <h3 className="text-base font-bold">Add Topic to Spaced Revision</h3>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          Schedule automatic reminders (default: 1, 3, 7, 30 days)
        </p>

        <form
          onSubmit={handleAddRevision}
          className="mt-4 grid gap-3 sm:grid-cols-12"
        >
          <div className="sm:col-span-4">
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Subject / Topic
            </label>
            <select
              value={activeSubjectId}
              onChange={(e) => {
                setSelectedSubjectId(e.target.value);
                setSelectedChapterId("");
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {topicOptions.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.chapters.length})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-5">
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Chapter
            </label>
            <select
              value={activeChapterId}
              onChange={(e) => setSelectedChapterId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {subjectChapters.map((ch) => (
                <option key={ch._id} value={ch._id}>
                  {ch.titleMl}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Intervals (Days)
            </label>
            <input
              type="text"
              value={scheduleInput}
              onChange={(e) => setScheduleInput(e.target.value)}
              placeholder="1, 3, 7, 30"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-12">
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <input
                type="checkbox"
                checked={startImmediately}
                onChange={(e) => setStartImmediately(e.target.checked)}
                className="h-4 w-4 rounded accent-indigo-600"
              />
              Mark as due today (First revision immediately)
            </label>

            <button
              type="submit"
              disabled={submitting || !activeChapterId}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Plus size={14} />
              )}
              Add to Revision
            </button>
          </div>
        </form>
      </section>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: `All (${stats.total})` },
            { id: "due", label: `Due (${stats.dueCount})` },
            { id: "upcoming", label: `Upcoming (${stats.upcomingCount})` },
            {
              id: "needs_revision",
              label: `Needs Extra (${stats.needsExtraCount})`,
            },
            { id: "mastered", label: `Mastered (${stats.masteredCount})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              filter === tab.id
                ? "bg-indigo-600 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Revision List */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-24 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>
      ) : revisions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <RotateCcw className="mx-auto text-slate-400" size={28} />
          <p className="mt-2.5 text-sm font-semibold">
            No revision items in this view
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Add chapters above or directly from the Syllabus page to start
            spaced revision.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {revisions.map((rev) => {
            const isReviewOpen = reviewingId === rev._id;
            const isHistoryOpen = historyOpenId === rev._id;
            const isEditOpen = editingScheduleId === rev._id;

            return (
              <div
                key={rev._id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                        {rev.subjectId?.titleMl}
                      </span>

                      {rev.isDue && (
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                          Due for Revision
                        </span>
                      )}

                      {rev.needsExtraRevision && (
                        <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                          Needs Extra Revision
                        </span>
                      )}

                      {rev.status === "mastered" && (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          Mastered
                        </span>
                      )}
                    </div>

                    <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                      {rev.chapterId?.titleMl}
                    </h4>

                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Next:{" "}
                      <span className="font-semibold">
                        {rev.status === "mastered"
                          ? "Completed all intervals"
                          : new Date(rev.nextRevisionDate).toLocaleDateString()}
                      </span>{" "}
                      • Schedule: [{rev.scheduleDays.join(", ")}] days (Step{" "}
                      {rev.currentStepIndex + 1}/{rev.scheduleDays.length})
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setReviewingId(isReviewOpen ? null : rev._id)
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 size={14} />
                      Complete Revision
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setHistoryOpenId(isHistoryOpen ? null : rev._id)
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <History size={14} />
                      History ({rev.history.length})
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingScheduleId(isEditOpen ? null : rev._id);
                        setEditScheduleText(rev.scheduleDays.join(", "));
                      }}
                      className="rounded-xl border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                      aria-label="Edit schedule"
                    >
                      <Settings2 size={15} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(rev._id)}
                      className="rounded-xl border border-slate-200 p-1.5 text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:hover:bg-rose-950/40"
                      aria-label="Delete revision"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                {/* Confidence Rating Drawer */}
                {isReviewOpen && (
                  <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      How confident are you with this topic?
                    </p>
                    <input
                      type="text"
                      value={reviewNote}
                      onChange={(e) => setReviewNote(e.target.value)}
                      placeholder="Optional revision note..."
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => handleCompleteRevision(rev._id, "low")}
                        className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                      >
                        Low (Needs Extra Revision)
                      </button>
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() =>
                          handleCompleteRevision(rev._id, "medium")
                        }
                        className="rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-600"
                      >
                        Medium (Advance)
                      </button>
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => handleCompleteRevision(rev._id, "high")}
                        className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        High (Advance & Clear Flag)
                      </button>
                    </div>
                  </div>
                )}

                {/* Edit Schedule Drawer */}
                {isEditOpen && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
                    <input
                      type="text"
                      value={editScheduleText}
                      onChange={(e) => setEditScheduleText(e.target.value)}
                      className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                    />
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => handleSaveScheduleEdit(rev._id)}
                      className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                    >
                      Save Intervals
                    </button>
                  </div>
                )}

                {/* History Drawer */}
                {isHistoryOpen && (
                  <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                    {rev.history.length === 0 ? (
                      <p className="text-xs text-slate-400">
                        No revision sessions completed yet.
                      </p>
                    ) : (
                      <ul className="space-y-1.5">
                        {rev.history
                          .slice()
                          .reverse()
                          .map((entry) => (
                            <li
                              key={entry._id}
                              className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300"
                            >
                              <span>
                                {new Date(entry.revisedAt).toLocaleString()}
                                {entry.notes ? ` — ${entry.notes}` : ""}
                              </span>
                              <span className="rounded-full bg-slate-100 px-2 py-0.5 font-semibold uppercase dark:bg-slate-800">
                                {entry.confidence}
                              </span>
                            </li>
                          ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
