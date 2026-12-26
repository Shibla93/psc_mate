import { useEffect, useState } from "react";
import {
  Bookmark,
  Calendar,
  Newspaper,
  Search,
  Sparkles,
} from "lucide-react";
import { extractApiErrorMessage } from "../services/api";
import {
  contentService,
  type CaQuizCheckResult,
  type CurrentAffairItem,
} from "../services/contentService";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "kerala", label: "Kerala" },
  { id: "national", label: "National" },
  { id: "international", label: "International" },
  { id: "science", label: "Science" },
  { id: "sports", label: "Sports" },
  { id: "awards", label: "Awards" },
  { id: "appointments", label: "Appointments" },
  { id: "days", label: "Important Days" },
  { id: "schemes", label: "Schemes" },
];

export function CurrentAffairsPage() {
  const [category, setCategory] = useState("all");
  const [dateKey, setDateKey] = useState("");
  const [search, setSearch] = useState("");
  const [items, setItems] = useState<CurrentAffairItem[]>([]);
  const [quizSelections, setQuizSelections] = useState<Record<string, number>>(
    {}
  );
  const [quizResults, setQuizResults] = useState<
    Record<string, CaQuizCheckResult>
  >({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    contentService
      .getCurrentAffairs({ category, dateKey, search })
      .then((list) => {
        if (!active) return;
        setItems(list);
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
  }, [category, dateKey, search]);

  const handleToggleBookmark = async (itemId: string) => {
    try {
      const res = await contentService.toggleBookmark({
        itemType: "CurrentAffair",
        itemId,
      });
      setItems((prev) =>
        prev.map((item) =>
          item._id === itemId ? { ...item, isBookmarked: res.bookmarked } : item
        )
      );
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleCheckQuiz = async (caId: string, quizId: string) => {
    const selected = quizSelections[quizId];
    if (selected === undefined) return;
    try {
      const res = await contentService.checkCaQuiz(caId, quizId, selected);
      setQuizResults((prev) => ({ ...prev, [quizId]: res }));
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

      {/* Filters */}
      <section className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search current affairs..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="relative">
            <Calendar
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="date"
              value={dateKey}
              onChange={(e) => setDateKey(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  category === cat.id
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          {!loading && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {items.length} {items.length === 1 ? "entry" : "entries"}
            </span>
          )}
        </div>
      </section>

      {/* Feed */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-44 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <Newspaper className="mx-auto text-slate-400" size={30} />
          <p className="mt-3 text-sm font-semibold">
            No published current affairs yet
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Verified & dated Malayalam current affairs published from the Admin
            Panel will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {items.map((item) => (
            <article
              key={item._id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                    {item.category}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {item.dateKey}
                  </span>
                  {item.sourceName && (
                    <span className="text-xs text-slate-400">
                      • {item.sourceName}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleBookmark(item._id)}
                  aria-label="Bookmark current affair"
                  className={`rounded-xl border p-2 transition ${
                    item.isBookmarked
                      ? "border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                      : "border-slate-200 text-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                  }`}
                >
                  <Bookmark
                    size={16}
                    fill={item.isBookmarked ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                {item.titleMl}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.summaryMl}
              </p>

              {item.keyFactsMl.length > 0 && (
                <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                    <Sparkles size={13} /> Important Facts
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700 dark:text-slate-300">
                    {item.keyFactsMl.map((fact, idx) => (
                      <li key={idx}>{fact}</li>
                    ))}
                  </ul>
                </div>
              )}

              {item.quizQuestions.length > 0 && (
                <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Practice Quiz
                  </p>
                  {item.quizQuestions.map((q) => {
                    const selected = quizSelections[q._id];
                    const res = quizResults[q._id];

                    return (
                      <div key={q._id} className="space-y-2">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {q.questionMl}
                        </p>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {q.options.map((opt, idx) => {
                            const isCorrect =
                              res && res.correctOptionIndex === idx;
                            const isWrong =
                              res &&
                              res.selectedOptionIndex === idx &&
                              !res.isCorrect;

                            return (
                              <button
                                key={idx}
                                type="button"
                                disabled={Boolean(res)}
                                onClick={() =>
                                  setQuizSelections((prev) => ({
                                    ...prev,
                                    [q._id]: idx,
                                  }))
                                }
                                className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                                  isCorrect
                                    ? "border-emerald-500 bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                                    : isWrong
                                      ? "border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
                                      : selected === idx
                                        ? "border-indigo-600 bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200"
                                        : "border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {!res ? (
                          <button
                            type="button"
                            disabled={selected === undefined}
                            onClick={() => handleCheckQuiz(item._id, q._id)}
                            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
                          >
                            Check Answer
                          </button>
                        ) : (
                          res.explanationMl && (
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {res.explanationMl}
                            </p>
                          )
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
