import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Flag,
  Loader2,
  RefreshCw,
  RotateCcw,
  Search,
  StickyNote,
} from "lucide-react";
import { extractApiErrorMessage } from "../services/api";
import { revisionService } from "../services/revisionService";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import {
  clearSaveError,
  fetchSyllabus,
  saveChapterProgress,
} from "../redux/slices/syllabusSlice";
import type {
  ChapterPriority,
  ProgressStatus,
  SyllabusChapter,
  SyllabusTopicNode,
} from "../services/syllabusService";

type FilterMode = "all" | "remaining" | "in_progress" | "completed";

const STATUS_STYLES: Record<
  ProgressStatus,
  { label: string; badgeClass: string }
> = {
  not_started: {
    label: "Not Started",
    badgeClass:
      "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
  },
  in_progress: {
    label: "In Progress",
    badgeClass:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300",
  },
  completed: {
    label: "Completed",
    badgeClass:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300",
  },
};

const PRIORITY_STYLES: Record<ChapterPriority, string> = {
  low: "border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400",
  medium:
    "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/50 dark:text-indigo-300",
  high: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800/60 dark:bg-rose-950/50 dark:text-rose-300",
};

const matchesChapterFilter = (
  chapter: SyllabusChapter,
  filter: FilterMode,
  query: string
): boolean => {
  const statusMatch =
    filter === "all" ||
    (filter === "remaining" && chapter.progress.status !== "completed") ||
    chapter.progress.status === filter;

  if (!statusMatch) return false;
  if (!query) return true;

  const q = query.toLowerCase();
  return (
    chapter.titleMl.toLowerCase().includes(q) ||
    (chapter.titleEn || "").toLowerCase().includes(q)
  );
};

const filterTopicTree = (
  topics: SyllabusTopicNode[],
  filter: FilterMode,
  query: string
): SyllabusTopicNode[] => {
  const result: SyllabusTopicNode[] = [];

  for (const topic of topics) {
    const topicMatchesQuery =
      Boolean(query) &&
      (topic.titleMl.toLowerCase().includes(query.toLowerCase()) ||
        (topic.titleEn || "").toLowerCase().includes(query.toLowerCase()));

    const filteredChildren = filterTopicTree(
      topic.topics,
      filter,
      topicMatchesQuery ? "" : query
    );
    const filteredChapters = topic.chapters.filter((ch) =>
      matchesChapterFilter(ch, filter, topicMatchesQuery ? "" : query)
    );

    if (filteredChildren.length > 0 || filteredChapters.length > 0) {
      result.push({
        ...topic,
        topics: filteredChildren,
        chapters: filteredChapters,
      });
    }
  }

  return result;
};

export function SyllabusPage() {
  const dispatch = useAppDispatch();
  const { summary, subjects, isLoading, error, savingChapterIds, saveError } =
    useAppSelector((state) => state.syllabus);

  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [viewMode, setViewMode] = useState<"simple" | "official">("simple");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(
    new Set()
  );
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [revisionBadges, setRevisionBadges] = useState<Record<string, string>>(
    {}
  );

  const handleAddToRevision = async (chapterId: string) => {
    setRevisionBadges((prev) => ({ ...prev, [chapterId]: "Adding..." }));
    try {
      await revisionService.createRevision({
        chapterId,
        startImmediately: true,
      });
      setRevisionBadges((prev) => ({ ...prev, [chapterId]: "In Revision" }));
    } catch (err) {
      const msg = extractApiErrorMessage(err);
      setRevisionBadges((prev) => ({
        ...prev,
        [chapterId]: msg.toLowerCase().includes("already")
          ? "In Revision"
          : "Retry",
      }));
    }
  };

  useEffect(() => {
    if (subjects.length === 0) {
      dispatch(fetchSyllabus());
    }
  }, [dispatch, subjects.length]);

  const filteredSubjects = useMemo(() => {
    if (filterMode === "all" && !searchQuery.trim()) {
      return subjects;
    }

    return subjects
      .map((subject) => ({
        ...subject,
        topics: filterTopicTree(subject.topics, filterMode, searchQuery.trim()),
      }))
      .filter((subject) => subject.topics.length > 0);
  }, [subjects, filterMode, searchQuery]);

  const simpleTopicCards = useMemo(() => {
    const cards: Array<{
      topic: SyllabusTopicNode;
      parentTitle: string;
      parentMarks: number;
    }> = [];

    for (const subject of filteredSubjects) {
      for (const topic of subject.topics) {
        cards.push({
          topic,
          parentTitle: subject.titleMl,
          parentMarks: subject.marks,
        });
      }
    }
    return cards;
  }, [filteredSubjects]);

  const toggleSetItem = (
    setter: React.Dispatch<React.SetStateAction<Set<string>>>,
    id: string
  ) => {
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleStatusChange = (chapterId: string, status: ProgressStatus) => {
    dispatch(saveChapterProgress({ chapterId, payload: { status } }));
  };

  const handlePriorityChange = (
    chapterId: string,
    priority: ChapterPriority
  ) => {
    dispatch(saveChapterProgress({ chapterId, payload: { priority } }));
  };

  const handleToggleNote = (chapter: SyllabusChapter) => {
    if (openNoteId === chapter._id) {
      setOpenNoteId(null);
      return;
    }
    setNoteDrafts((prev) => ({
      ...prev,
      [chapter._id]: prev[chapter._id] ?? chapter.progress.personalNote ?? "",
    }));
    setOpenNoteId(chapter._id);
  };

  const handleSaveNote = async (chapterId: string) => {
    const personalNote = noteDrafts[chapterId] ?? "";
    await dispatch(
      saveChapterProgress({ chapterId, payload: { personalNote } })
    );
    setOpenNoteId(null);
  };

  const renderTopic = (topic: SyllabusTopicNode, depth = 0) => {
    const isExpanded =
      expandedTopics.has(topic._id) ||
      Boolean(searchQuery.trim()) ||
      filterMode !== "all";

    return (
      <div
        key={topic._id}
        className={
          depth > 0
            ? "ml-3 border-l border-slate-200 pl-3 dark:border-slate-700"
            : "mt-3"
        }
      >
        <button
          type="button"
          onClick={() => toggleSetItem(setExpandedTopics, topic._id)}
          className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/70"
        >
          <div className="flex min-w-0 items-center gap-2">
            {isExpanded ? (
              <ChevronDown size={16} className="shrink-0 text-slate-400" />
            ) : (
              <ChevronRight size={16} className="shrink-0 text-slate-400" />
            )}
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {topic.titleMl}
            </span>
          </div>

          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {topic.stats.completedChapters}/{topic.stats.totalChapters}
          </span>
        </button>

        {isExpanded && (
          <div className="mt-1 space-y-2 pb-2">
            {topic.topics.map((child) => renderTopic(child, depth + 1))}

            {topic.chapters.map((chapter) => {
              const isSaving = Boolean(savingChapterIds[chapter._id]);
              const isCompleted = chapter.progress.status === "completed";
              const isNoteOpen = openNoteId === chapter._id;
              const hasNote = Boolean(chapter.progress.personalNote?.trim());

              return (
                <div
                  key={chapter._id}
                  className="ml-2 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 transition dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      <button
                        type="button"
                        disabled={isSaving}
                        onClick={() =>
                          handleStatusChange(
                            chapter._id,
                            isCompleted ? "not_started" : "completed"
                          )
                        }
                        aria-label={`Toggle ${chapter.titleMl}`}
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                          isCompleted
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-slate-300 bg-white text-transparent hover:border-indigo-500 dark:border-slate-600 dark:bg-slate-900"
                        }`}
                      >
                        <Check size={13} />
                      </button>

                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm leading-relaxed ${
                            isCompleted
                              ? "text-slate-400 line-through dark:text-slate-500"
                              : "font-medium text-slate-800 dark:text-slate-100"
                          }`}
                        >
                          {chapter.titleMl}
                        </p>

                        {chapter.subtopics.length > 0 && (
                          <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-xs text-slate-500 dark:text-slate-400">
                            {chapter.subtopics.map((sub) => (
                              <li key={sub._id}>{sub.titleMl}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-wrap items-center gap-2 pl-7 sm:pl-0">
                      {isSaving && (
                        <Loader2
                          size={14}
                          className="animate-spin text-indigo-500"
                        />
                      )}

                      <select
                        value={chapter.progress.status}
                        disabled={isSaving}
                        onChange={(e) =>
                          handleStatusChange(
                            chapter._id,
                            e.target.value as ProgressStatus
                          )
                        }
                        className={`rounded-lg border px-2 py-1 text-xs font-semibold outline-none ${
                          STATUS_STYLES[chapter.progress.status].badgeClass
                        }`}
                      >
                        <option value="not_started">Not Started</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>

                      <div className="inline-flex items-center gap-1">
                        <Flag size={12} className="text-slate-400" />
                        <select
                          value={chapter.progress.priority}
                          disabled={isSaving}
                          onChange={(e) =>
                            handlePriorityChange(
                              chapter._id,
                              e.target.value as ChapterPriority
                            )
                          }
                          aria-label="Chapter priority"
                          className={`rounded-lg border px-2 py-1 text-xs font-semibold outline-none ${
                            PRIORITY_STYLES[chapter.progress.priority]
                          }`}
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToRevision(chapter._id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        <RotateCcw size={12} />
                        {revisionBadges[chapter._id] || "Revise"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleNote(chapter)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                          hasNote || isNoteOpen
                            ? "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                        }`}
                      >
                        <StickyNote size={12} />
                        {hasNote ? "Note" : "Add Note"}
                      </button>
                    </div>
                  </div>

                  {/* Personal Note Drawer */}
                  {isNoteOpen && (
                    <div className="mt-3 border-t border-slate-200/80 pt-3 dark:border-slate-700">
                      <textarea
                        rows={2}
                        value={noteDrafts[chapter._id] ?? ""}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({
                            ...prev,
                            [chapter._id]: e.target.value,
                          }))
                        }
                        placeholder="Write personal study notes or key points for this chapter..."
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                      <div className="mt-2 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setOpenNoteId(null)}
                          className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-200/60 dark:hover:bg-slate-800"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() => handleSaveNote(chapter._id)}
                          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                        >
                          Save Note
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  if (isLoading && subjects.length === 0) {
    return (
      <div className="space-y-4">
        <div className="h-28 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-36 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error && subjects.length === 0) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200">
        <div className="flex items-start gap-3">
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          <div>
            <h3 className="font-semibold">Unable to load syllabus</h3>
            <p className="mt-1 text-sm opacity-90">{error}</p>
            <button
              onClick={() => dispatch(fetchSyllabus())}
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

  return (
    <div className="space-y-6">
      {/* Overall Summary Card */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Kerala PSC LDC 2027 Official Syllabus
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {summary?.completedChapters || 0} completed •{" "}
              {summary?.inProgressChapters || 0} in progress •{" "}
              {summary?.pendingChapters || 0} remaining (of{" "}
              {summary?.totalChapters || 0} chapters)
            </p>
          </div>

          <div className="text-right">
            <span className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
              {summary?.completionPercent || 0}%
            </span>
          </div>
        </div>

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 transition-all duration-300"
            style={{ width: `${summary?.completionPercent || 0}%` }}
          />
        </div>
      </section>

      {saveError && (
        <div className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/50 dark:text-rose-300">
          <span>{saveError}</span>
          <button
            type="button"
            onClick={() => dispatch(clearSaveError())}
            className="text-xs font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Search & Status Filters */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics or chapters..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: "All" },
              { id: "remaining", label: "Remaining" },
              { id: "in_progress", label: "In Progress" },
              { id: "completed", label: "Completed" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterMode(tab.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                filterMode === tab.id
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setViewMode("simple")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              viewMode === "simple"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            Simple Subject View
          </button>
          <button
            type="button"
            onClick={() => setViewMode("official")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              viewMode === "official"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            Official 5-Part View
          </button>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {viewMode === "simple"
            ? `${simpleTopicCards.length} easy subject cards`
            : `${filteredSubjects.length} official exam parts`}
        </span>
      </div>

      {/* Subject List */}
      {filteredSubjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <BookOpen className="text-slate-400" size={30} />
          <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            No matching chapters found
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Try clearing your search or switching the status filter.
          </p>
        </div>
      ) : viewMode === "simple" ? (
        <div className="space-y-3">
          {simpleTopicCards.map(({ topic, parentTitle }) => {
            const total = topic.stats.totalChapters || 0;
            const completed = topic.stats.completedChapters || 0;
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
            const isExpanded =
              expandedTopics.has(topic._id) ||
              Boolean(searchQuery.trim()) ||
              filterMode !== "all";

            return (
              <div
                key={topic._id}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  type="button"
                  onClick={() => toggleSetItem(setExpandedTopics, topic._id)}
                  className="w-full p-4 text-left transition hover:bg-slate-50/70 dark:hover:bg-slate-800/50 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-start gap-2.5">
                      {isExpanded ? (
                        <ChevronDown
                          size={18}
                          className="mt-0.5 shrink-0 text-slate-400"
                        />
                      ) : (
                        <ChevronRight
                          size={18}
                          className="mt-0.5 shrink-0 text-slate-400"
                        />
                      )}
                      <div className="min-w-0">
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">
                          {topic.titleMl}
                        </h4>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {parentTitle} • {completed} / {total} chapters
                          completed
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                        {pct}%
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-100 px-3 pb-4 pt-2 dark:border-slate-800 sm:px-5">
                    {topic.topics.map((child) => renderTopic(child, 1))}
                    {topic.chapters.length > 0 && (
                      <div className="mt-2 space-y-2">
                        {topic.chapters.map((chapter) => {
                          const isSaving = Boolean(
                            savingChapterIds[chapter._id]
                          );
                          const isCompleted =
                            chapter.progress.status === "completed";
                          const isNoteOpen = openNoteId === chapter._id;
                          const hasNote = Boolean(
                            chapter.progress.personalNote?.trim()
                          );

                          return (
                            <div
                              key={chapter._id}
                              className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 transition dark:border-slate-800 dark:bg-slate-800/40"
                            >
                              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                <div className="flex min-w-0 flex-1 items-start gap-2.5">
                                  <button
                                    type="button"
                                    disabled={isSaving}
                                    onClick={() =>
                                      handleStatusChange(
                                        chapter._id,
                                        isCompleted
                                          ? "not_started"
                                          : "completed"
                                      )
                                    }
                                    aria-label={`Toggle ${chapter.titleMl}`}
                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                                      isCompleted
                                        ? "border-emerald-600 bg-emerald-600 text-white"
                                        : "border-slate-300 bg-white text-transparent hover:border-indigo-500 dark:border-slate-600 dark:bg-slate-900"
                                    }`}
                                  >
                                    <Check size={13} />
                                  </button>

                                  <div className="min-w-0 flex-1">
                                    <p
                                      className={`text-sm leading-relaxed ${
                                        isCompleted
                                          ? "text-slate-400 line-through dark:text-slate-500"
                                          : "font-medium text-slate-800 dark:text-slate-100"
                                      }`}
                                    >
                                      {chapter.titleMl}
                                    </p>

                                    {chapter.subtopics.length > 0 && (
                                      <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-xs text-slate-500 dark:text-slate-400">
                                        {chapter.subtopics.map((sub) => (
                                          <li key={sub._id}>{sub.titleMl}</li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2 pl-7 sm:pl-0">
                                  {isSaving && (
                                    <Loader2
                                      size={14}
                                      className="animate-spin text-indigo-500"
                                    />
                                  )}

                                  <select
                                    value={chapter.progress.status}
                                    disabled={isSaving}
                                    onChange={(e) =>
                                      handleStatusChange(
                                        chapter._id,
                                        e.target.value as ProgressStatus
                                      )
                                    }
                                    className={`rounded-lg border px-2 py-1 text-xs font-semibold outline-none ${
                                      STATUS_STYLES[chapter.progress.status]
                                        .badgeClass
                                    }`}
                                  >
                                    <option value="not_started">
                                      Not Started
                                    </option>
                                    <option value="in_progress">
                                      In Progress
                                    </option>
                                    <option value="completed">Completed</option>
                                  </select>

                                  <div className="inline-flex items-center gap-1">
                                    <Flag
                                      size={12}
                                      className="text-slate-400"
                                    />
                                    <select
                                      value={chapter.progress.priority}
                                      disabled={isSaving}
                                      onChange={(e) =>
                                        handlePriorityChange(
                                          chapter._id,
                                          e.target.value as ChapterPriority
                                        )
                                      }
                                      aria-label="Chapter priority"
                                      className={`rounded-lg border px-2 py-1 text-xs font-semibold outline-none ${
                                        PRIORITY_STYLES[
                                          chapter.progress.priority
                                        ]
                                      }`}
                                    >
                                      <option value="low">Low</option>
                                      <option value="medium">Medium</option>
                                      <option value="high">High</option>
                                    </select>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleAddToRevision(chapter._id)
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                                  >
                                    <RotateCcw size={12} />
                                    {revisionBadges[chapter._id] || "Revise"}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => handleToggleNote(chapter)}
                                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                                      hasNote || isNoteOpen
                                        ? "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300"
                                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                                    }`}
                                  >
                                    <StickyNote size={12} />
                                    {hasNote ? "Note" : "Add Note"}
                                  </button>
                                </div>
                              </div>

                              {isNoteOpen && (
                                <div className="mt-3 border-t border-slate-200/80 pt-3 dark:border-slate-700">
                                  <textarea
                                    rows={2}
                                    value={noteDrafts[chapter._id] ?? ""}
                                    onChange={(e) =>
                                      setNoteDrafts((prev) => ({
                                        ...prev,
                                        [chapter._id]: e.target.value,
                                      }))
                                    }
                                    placeholder="Write personal study notes or key points for this chapter..."
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                  />
                                  <div className="mt-2 flex justify-end gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setOpenNoteId(null)}
                                      className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-200/60 dark:hover:bg-slate-800"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isSaving}
                                      onClick={() =>
                                        handleSaveNote(chapter._id)
                                      }
                                      className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                                    >
                                      Save Note
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSubjects.map((subject) => {
            const isExpanded =
              expandedSubjects.has(subject._id) ||
              Boolean(searchQuery.trim()) ||
              filterMode !== "all";

            return (
              <div
                key={subject._id}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  type="button"
                  onClick={() => toggleSetItem(setExpandedSubjects, subject._id)}
                  className="w-full p-5 text-left transition hover:bg-slate-50/70 dark:hover:bg-slate-800/50"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {subject.titleMl}
                      </h4>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {subject.stats.completedChapters} /{" "}
                        {subject.stats.totalChapters} chapters completed
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                        {subject.marks} Marks
                      </span>
                      <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {subject.stats.completionPercent}%
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 transition-all duration-300"
                      style={{ width: `${subject.stats.completionPercent}%` }}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-100 px-3 pb-4 pt-2 dark:border-slate-800 sm:px-5">
                    {subject.topics.map((topic) => renderTopic(topic))}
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
