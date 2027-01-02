import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Crown,
  Globe2,
  LayoutGrid,
  List,
  Lock,
  Newspaper,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  UserCheck,
  Rocket,
  Landmark,
  MapPin,
  Zap,
} from "lucide-react";
import { UpgradePassModal } from "../components/UpgradePassModal";
import { useAppSelector } from "../redux/hooks";
import { extractApiErrorMessage } from "../services/api";
import {
  contentService,
  type CaQuizCheckResult,
  type CurrentAffairItem,
} from "../services/contentService";

type SectionId =
  | "all"
  | "awards"
  | "sports"
  | "summits"
  | "appointments"
  | "science"
  | "days"
  | "kerala"
  | "national"
  | "international"
  | "schemes";

const SECTION_META: Array<{
  id: SectionId;
  label: string;
  subtitle?: string;
  icon: typeof Award;
  accent: string;
}> = [
  { id: "all", label: "All Sections", icon: LayoutGrid, accent: "indigo" },
  {
    id: "awards",
    label: "Awards",
    subtitle: "Oscars, Nobel, Padma, Film & Literary Awards",
    icon: Award,
    accent: "amber",
  },
  {
    id: "sports",
    label: "Sports & Cups",
    subtitle: "FIFA, ICC, IPL, Olympics, Santosh Trophy & Asian Games",
    icon: Trophy,
    accent: "emerald",
  },
  {
    id: "summits",
    label: "Summits",
    subtitle: "COP, G20, AI Summit & Global Conferences",
    icon: Globe2,
    accent: "sky",
  },
  {
    id: "appointments",
    label: "Appointments",
    subtitle: "CJI, Governor, RBI, ISRO, CEC & CIC",
    icon: UserCheck,
    accent: "violet",
  },
  {
    id: "science",
    label: "Science & ISRO",
    subtitle: "Space missions & tech breakthroughs",
    icon: Rocket,
    accent: "cyan",
  },
  {
    id: "days",
    label: "Important Days",
    subtitle: "Themes & global hosts",
    icon: Calendar,
    accent: "orange",
  },
  {
    id: "kerala",
    label: "Kerala",
    subtitle: "State events & governance",
    icon: MapPin,
    accent: "teal",
  },
  {
    id: "national",
    label: "National",
    subtitle: "India & Defence highlights",
    icon: Landmark,
    accent: "blue",
  },
  {
    id: "international",
    label: "International",
    subtitle: "World events & hosts",
    icon: Globe2,
    accent: "slate",
  },
  {
    id: "schemes",
    label: "Schemes",
    subtitle: "Budgets & welfare policies",
    icon: Sparkles,
    accent: "rose",
  },
];

const YEARS = ["all", "2027", "2026", "2025", "2024", "2023"];

const formatSourceName = (raw = "") => {
  const s = raw.trim();
  if (!s) return "";
  if (/site:\s*manoramaonline|google\s*വാർത്ത|google\s*news/i.test(s)) {
    return "Malayalam Daily News";
  }
  return s.length > 48 ? `${s.slice(0, 45)}...` : s;
};

const isSummitItem = (item: CurrentAffairItem) =>
  /ഉച്ചകോടി|സമ്മിറ്റ്|സമ്മേളനം|\bcop\d*\b|\bg20\b|\bbrics\b|summit|conference/i.test(
    `${item.titleMl} ${item.summaryMl}`
  );

const getItemYear = (item: CurrentAffairItem) => {
  // Prefer explicit 2023-2027 year in title if present (e.g. 2026 FIFA, 2027 budget), else dateKey year
  const titleYearMatch = item.titleMl.match(/\b(202[3-7])\b/);
  if (titleYearMatch) return titleYearMatch[1];
  return (item.dateKey || "").slice(0, 4) || "Other";
};

const getItemSection = (item: CurrentAffairItem): Exclude<SectionId, "all"> => {
  if (item.category === "awards") return "awards";
  if (item.category === "sports") return "sports";
  if (isSummitItem(item)) return "summits";
  if (item.category === "appointments") return "appointments";
  if (item.category === "science") return "science";
  if (item.category === "days") return "days";
  if (item.category === "kerala") return "kerala";
  if (item.category === "national") return "national";
  if (item.category === "schemes") return "schemes";
  return "international";
};

const formatDateHeading = (dk: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dk)) return dk;
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const yestDate = new Date(now.getTime() - 86400000);
  const yest = yestDate.toISOString().slice(0, 10);
  const dt = new Date(`${dk}T00:00:00`);
  const label = dt.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  if (dk === today) return `Today • ${label}`;
  if (dk === yest) return `Yesterday • ${label}`;
  return label;
};

export function CurrentAffairsPage() {
  const [sectionFilter, setSectionFilter] = useState<SectionId>("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [viewMode, setViewMode] = useState<
    "sections" | "daily" | "timeline" | "quiz"
  >("sections");
  const [dateKey, setDateKey] = useState("");
  const [search, setSearch] = useState("");
  const [items, setItems] = useState<CurrentAffairItem[]>([]);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [quizSelections, setQuizSelections] = useState<Record<string, number>>(
    {}
  );
  const [quizResults, setQuizResults] = useState<
    Record<string, CaQuizCheckResult>
  >({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isCaPreview, setIsCaPreview] = useState(false);
  const [caTotalAvailable, setCaTotalAvailable] = useState(0);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const { subscription, user } = useAppSelector((state) => state.auth);
  const isPremiumAccess =
    user?.role === "admin" || Boolean(subscription?.isPremium);

  useEffect(() => {
    let active = true;
    contentService
      .getCurrentAffairs({ category: "all", dateKey, search, limit: 500 })
      .then((res) => {
        if (!active) return;
        setItems(res.items);
        setIsCaPreview(Boolean(res.isPreview));
        setCaTotalAvailable(res.totalAvailableCount || res.items.length);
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
  }, [dateKey, search, isPremiumAccess]);

  const cleanItems = useMemo(() => {
    return items.filter((item) => {
      // Never show English-only RSS headlines in Malayalam Daily CA (even from stale PWA cache)
      const hasMalayalam = /[\u0D00-\u0D7F]/.test(item.titleMl || "");
      const isEnglishNewsSource =
        /The Hindu|Indian Express|PTI|Reuters|NDTV|News18|Onmanorama/i.test(
          item.sourceName || ""
        );
      if (
        !hasMalayalam &&
        (isEnglishNewsSource || (item.quizQuestions?.length || 0) === 0)
      ) {
        return false;
      }
      return true;
    });
  }, [items]);

  const filteredItems = useMemo(() => {
    return cleanItems.filter((item) => {
      if (sectionFilter !== "all" && getItemSection(item) !== sectionFilter) {
        return false;
      }
      if (yearFilter !== "all" && getItemYear(item) !== yearFilter) {
        return false;
      }
      return true;
    });
  }, [cleanItems, sectionFilter, yearFilter]);

  const sectionCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    for (const item of cleanItems) {
      if (yearFilter !== "all" && getItemYear(item) !== yearFilter) continue;
      const sec = getItemSection(item);
      counts[sec] = (counts[sec] || 0) + 1;
      counts.all += 1;
    }
    return counts;
  }, [cleanItems, yearFilter]);

  const groupedBySection = useMemo(() => {
    const sectionOrder: Exclude<SectionId, "all">[] = [
      "awards",
      "sports",
      "summits",
      "appointments",
      "science",
      "days",
      "kerala",
      "national",
      "international",
      "schemes",
    ];

    const groups: Array<{
      section: Exclude<SectionId, "all">;
      meta: (typeof SECTION_META)[number];
      total: number;
      years: Array<{ year: string; entries: CurrentAffairItem[] }>;
    }> = [];

    for (const sec of sectionOrder) {
      const secItems = filteredItems.filter((it) => getItemSection(it) === sec);
      if (secItems.length === 0) continue;

      const byYear = new Map<string, CurrentAffairItem[]>();
      for (const it of secItems) {
        const y = getItemYear(it);
        if (!byYear.has(y)) byYear.set(y, []);
        byYear.get(y)!.push(it);
      }

      const sortedYears = Array.from(byYear.entries())
        .sort((a, b) => b[0].localeCompare(a[0]))
        .map(([year, entries]) => ({ year, entries }));

      const meta = SECTION_META.find((m) => m.id === sec)!;
      groups.push({
        section: sec,
        meta,
        total: secItems.length,
        years: sortedYears,
      });
    }

    return groups;
  }, [filteredItems]);

  const groupedByDate = useMemo(() => {
    const byDate = new Map<string, CurrentAffairItem[]>();
    for (const it of filteredItems) {
      const key = it.dateKey || "Undated";
      if (!byDate.has(key)) byDate.set(key, []);
      byDate.get(key)!.push(it);
    }
    return Array.from(byDate.entries())
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([date, entries]) => ({ date, entries }));
  }, [filteredItems]);

  const totalKeyFacts = useMemo(
    () => cleanItems.reduce((acc, it) => acc + (it.keyFactsMl?.length || 0), 0),
    [cleanItems]
  );

  const totalQuizCount = useMemo(
    () => cleanItems.reduce((acc, it) => acc + (it.quizQuestions?.length || 0), 0),
    [cleanItems]
  );

  const flatQuizzes = useMemo(() => {
    const list: Array<{
      caId: string;
      caTitle: string;
      section: Exclude<SectionId, "all">;
      year: string;
      quiz: CurrentAffairItem["quizQuestions"][number];
    }> = [];
    for (const item of filteredItems) {
      const sec = getItemSection(item);
      const yr = getItemYear(item);
      for (const quiz of item.quizQuestions || []) {
        list.push({
          caId: item._id,
          caTitle: item.titleMl,
          section: sec,
          year: yr,
          quiz,
        });
      }
    }
    return list;
  }, [filteredItems]);

  const quizScore = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    for (const fq of flatQuizzes) {
      const r = quizResults[fq.quiz._id];
      if (r) {
        attempted += 1;
        if (r.isCorrect) correct += 1;
      }
    }
    return { attempted, correct, total: flatQuizzes.length };
  }, [flatQuizzes, quizResults]);

  const handleResetQuiz = () => {
    setQuizSelections({});
    setQuizResults({});
  };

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

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderCard = (item: CurrentAffairItem, compact = false) => {
    const isExpanded = Boolean(expandedIds[item._id]);
    const showDetails = !compact || isExpanded;

    return (
      <article
        key={item._id}
        className={`rounded-2xl border border-slate-200/80 bg-white transition dark:border-slate-800 dark:bg-slate-900 ${
          compact ? "p-4 hover:border-indigo-300 dark:hover:border-indigo-700" : "p-5 shadow-xs sm:p-6"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                {getItemSection(item)}
              </span>
              <span className="text-[11px] font-semibold text-slate-400">
                {item.dateKey}
              </span>
              {formatSourceName(item.sourceName) && (
                <span className="hidden text-[11px] text-slate-400 sm:inline">
                  • {formatSourceName(item.sourceName)}
                </span>
              )}
            </div>

            <h4
              onClick={() => compact && toggleExpand(item._id)}
              className={`mt-1.5 font-bold text-slate-900 dark:text-white ${
                compact ? "cursor-pointer text-sm leading-snug" : "text-base"
              }`}
            >
              {item.titleMl}
            </h4>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {compact && (
              <button
                type="button"
                onClick={() => toggleExpand(item._id)}
                aria-label="Toggle details"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
            )}
            <button
              type="button"
              onClick={() => handleToggleBookmark(item._id)}
              aria-label="Bookmark current affair"
              className={`rounded-lg border p-1.5 transition ${
                item.isBookmarked
                  ? "border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                  : "border-slate-200 text-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              }`}
            >
              <Bookmark
                size={15}
                fill={item.isBookmarked ? "currentColor" : "none"}
              />
            </button>
          </div>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
          {item.summaryMl}
        </p>

        {showDetails && item.keyFactsMl.length > 0 && (
          <div className="mt-3 rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
              <Sparkles size={12} /> Key Exam Facts
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700 dark:text-slate-300">
              {item.keyFactsMl.map((fact, idx) => (
                <li key={idx}>{fact}</li>
              ))}
            </ul>
          </div>
        )}

        {showDetails && item.quizQuestions.length > 0 && (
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
                      const isCorrect = res && res.correctOptionIndex === idx;
                      const isWrong =
                        res && res.selectedOptionIndex === idx && !res.isCorrect;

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
    );
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/50 dark:text-rose-300">
          {error}
        </div>
      )}

      {/* LDC 20-Mark Current Affairs Hero Strip */}
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 p-5 text-white shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-100">
              <Sparkles size={12} /> LDC 2027 • 20 Marks Section
            </span>
            <h1 className="mt-2 text-xl font-extrabold sm:text-2xl">
              Exam-Level Current Affairs Bank
            </h1>
            <p className="mt-1 text-xs text-indigo-100/90 sm:text-sm">
              Zero crime/gossip — verified 2023–2027 Awards, FIFA, Oscars, Nobel,
              Summits, ISRO &amp; daily auto-updated Malayalam facts.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setViewMode("quiz")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-xs transition hover:bg-amber-300"
            >
              <Zap size={14} /> Start CA Quiz ({totalQuizCount})
            </button>
            <Link
              to="/tests"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              CA PYQ Mock Tests <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl bg-white/10 px-3.5 py-2.5">
            <p className="text-[11px] font-semibold text-indigo-200">
              Verified Entries
            </p>
            <p className="text-lg font-extrabold">{cleanItems.length}</p>
          </div>
          <div className="rounded-xl bg-white/10 px-3.5 py-2.5">
            <p className="text-[11px] font-semibold text-indigo-200">
              Key Exam Facts
            </p>
            <p className="text-lg font-extrabold">{totalKeyFacts}+</p>
          </div>
          <div className="rounded-xl bg-white/10 px-3.5 py-2.5">
            <p className="text-[11px] font-semibold text-indigo-200">
              Practice MCQs
            </p>
            <p className="text-lg font-extrabold">{totalQuizCount}</p>
          </div>
          <div className="rounded-xl bg-white/10 px-3.5 py-2.5">
            <p className="text-[11px] font-semibold text-indigo-200">
              Auto Update
            </p>
            <p className="text-lg font-extrabold">06:30 IST</p>
          </div>
        </div>
      </section>

      {/* Search + Date + View Toggle */}
      <section className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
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
              placeholder="Search Awards, FIFA, Oscar, Nobel, Summits..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Calendar
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="date"
                value={dateKey}
                onChange={(e) => setDateKey(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white py-2.5 pl-8 pr-2 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              />
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setViewMode("sections")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "sections"
                    ? "bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300"
                    : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                }`}
              >
                <LayoutGrid size={13} /> Sections
              </button>
              <button
                type="button"
                onClick={() => setViewMode("daily")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "daily"
                    ? "bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300"
                    : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                }`}
              >
                <Calendar size={13} /> Daily
              </button>
              <button
                type="button"
                onClick={() => setViewMode("timeline")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "timeline"
                    ? "bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300"
                    : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                }`}
              >
                <List size={13} /> Feed
              </button>
              <button
                type="button"
                onClick={() => setViewMode("quiz")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "quiz"
                    ? "bg-amber-400 text-slate-950 shadow-xs"
                    : "text-amber-600 hover:text-amber-700 dark:text-amber-400"
                }`}
              >
                <Zap size={13} /> Quiz
              </button>
            </div>
          </div>
        </div>

        {/* Year Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wide text-slate-400">
              Year:
            </span>
            {YEARS.map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setYearFilter(y)}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                  yearFilter === y
                    ? "bg-slate-900 text-white dark:bg-indigo-600"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {y === "all" ? "All Years" : y}
              </button>
            ))}
          </div>

          {!loading && (
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
              {filteredItems.length}{" "}
              {filteredItems.length === 1 ? "entry" : "entries"}
            </span>
          )}
        </div>

        {/* Section Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {SECTION_META.map((sec) => {
            const count =
              sec.id === "all"
                ? sectionCounts.all || 0
                : sectionCounts[sec.id] || 0;

            if (sec.id !== "all" && count === 0 && sectionFilter !== sec.id) {
              return null;
            }

            const Icon = sec.icon;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSectionFilter(sec.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  sectionFilter === sec.id
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                <Icon size={13} />
                <span>{sec.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                    sectionFilter === sec.id
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Content */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-36 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <Newspaper className="mx-auto text-slate-400" size={30} />
          <p className="mt-3 text-sm font-semibold">
            No current affairs found in this filter
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Try switching to All Years or All Sections.
          </p>
        </div>
      ) : viewMode === "quiz" ? (
        <div className="space-y-4">
          {/* Score Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                <CheckCircle2 size={20} />
              </span>
              <div>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Score: {quizScore.correct} / {quizScore.total}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Attempted {quizScore.attempted} of {quizScore.total} verified
                  MCQs
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw size={13} /> Reset Quiz
              </button>
              <Link
                to="/tests"
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white hover:bg-indigo-700"
              >
                Official PYQ Tests <ArrowRight size={13} />
              </Link>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{
                  width: `${
                    quizScore.total > 0
                      ? Math.round((quizScore.attempted / quizScore.total) * 100)
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>

          {flatQuizzes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
              No practice quizzes match this filter. Try switching to{" "}
              <strong>All Years</strong> and <strong>All Sections</strong>.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {flatQuizzes.map((fq, qIdx) => {
                const selected = quizSelections[fq.quiz._id];
                const res = quizResults[fq.quiz._id];

                return (
                  <article
                    key={fq.quiz._id}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                        Q{qIdx + 1} • {fq.section} • {fq.year}
                      </span>
                      {res && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            res.isCorrect
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                              : "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
                          }`}
                        >
                          {res.isCorrect ? "Correct ✓" : "Wrong ✗"}
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                      {fq.quiz.questionMl}
                    </p>

                    <div className="mt-3 grid gap-2">
                      {fq.quiz.options.map((opt, idx) => {
                        const isCorrect = res && res.correctOptionIndex === idx;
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
                                [fq.quiz._id]: idx,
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
                        onClick={() => handleCheckQuiz(fq.caId, fq.quiz._id)}
                        className="mt-3 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-40"
                      >
                        Check Answer
                      </button>
                    ) : (
                      res.explanationMl && (
                        <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                          {res.explanationMl}
                        </p>
                      )
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : viewMode === "timeline" ? (
        <div className="space-y-4">
          {filteredItems.map((item) => renderCard(item, false))}
        </div>
      ) : viewMode === "daily" ? (
        <div className="space-y-6">
          {groupedByDate.map(({ date, entries }) => (
            <section key={date} className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1 text-xs font-extrabold tracking-wide text-white dark:bg-indigo-600">
                  <Calendar size={12} />
                  {formatDateHeading(date)}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  {entries.length} {entries.length === 1 ? "update" : "updates"}
                </span>
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {entries.map((entry) => renderCard(entry, true))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {groupedBySection.map((group) => {
            const Icon = group.meta.icon;
            return (
              <section key={group.section} className="space-y-4">
                {/* Section Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                        {group.meta.label}
                      </h2>
                      {group.meta.subtitle && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {group.meta.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {group.total} {group.total === 1 ? "fact" : "facts"}
                  </span>
                </div>

                {/* Year-by-Year Subsections */}
                <div className="space-y-5">
                  {group.years.map(({ year, entries }) => (
                    <div key={year} className="space-y-2.5">
                      <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-slate-900 px-2.5 py-0.5 text-xs font-extrabold tracking-wide text-white dark:bg-indigo-500">
                          {year}
                        </span>
                        <span className="text-xs font-semibold text-slate-400">
                          {entries.length}{" "}
                          {entries.length === 1 ? "item" : "items"}
                        </span>
                        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                      </div>

                      <div className="grid gap-3 md:grid-cols-2">
                        {entries.map((entry) => renderCard(entry, true))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {isCaPreview && !isPremiumAccess && !loading && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-white to-indigo-50 p-5 shadow-xs dark:border-amber-900/50 dark:from-amber-950/30 dark:via-slate-900 dark:to-indigo-950/30">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-xs">
              <Lock size={20} />
            </span>
            <div>
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                Free Preview: Showing {items.length} of {caTotalAvailable}{" "}
                Current Affairs entries
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                Pay <strong>₹99 once</strong> to unlock the full 2023–2026
                Awards, FIFA, Oscars, Nobel, Schemes, Daily Updates &amp; 64+
                Quizzes — included in the same All-Access Pass!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setUpgradeOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-indigo-700"
          >
            <Crown size={14} /> Unlock Full CA Bank (₹99)
          </button>
        </div>
      )}

      <UpgradePassModal
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        contextMessage="Unlock all 2023–2026 exam-level Current Affairs, daily updates, schemes, and 64+ interactive MCQs."
      />
    </div>
  );
}
