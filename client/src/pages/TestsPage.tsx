import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Crown,
  FileQuestion,
  Loader2,
  Lock,
  Play,
  Trophy,
  XCircle,
} from "lucide-react";
import { UpgradePassModal } from "../components/UpgradePassModal";
import { useAppSelector } from "../redux/hooks";
import { api, extractApiErrorMessage } from "../services/api";
import {
  testService,
  type AttemptHistoryItem,
  type MockTestSummary,
  type PracticeCheckResult,
  type PracticeQuestionItem,
  type QuestionCategory,
  type SubmitTestResult,
  type TestRunnerData,
  type TestSubjectRef,
  type TestType,
} from "../services/testService";

type PageTab = "mock_tests" | "practice" | "history";

const CATEGORY_BADGES: Record<
  QuestionCategory,
  { label: string; badgeClass: string }
> = {
  official_pyq: {
    label: "Official PYQ",
    badgeClass:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
  },
  verified_practice: {
    label: "Verified Practice",
    badgeClass:
      "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300",
  },
  model: {
    label: "Model Question",
    badgeClass:
      "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
  },
};

const formatCountdown = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

export function TestsPage() {
  const [activeTab, setActiveTab] = useState<PageTab>("mock_tests");
  const [subjects, setSubjects] = useState<TestSubjectRef[]>([]);

  // Mock Tests list state
  const [testTypeFilter, setTestTypeFilter] = useState<TestType | "all">("all");
  const [testSearch, setTestSearch] = useState("");
  const [tests, setTests] = useState<MockTestSummary[]>([]);
  const [attempts, setAttempts] = useState<AttemptHistoryItem[]>([]);

  // Practice questions state
  const [practiceSubjectId, setPracticeSubjectId] = useState("");
  const [practiceCategory, setPracticeCategory] = useState<
    QuestionCategory | "all"
  >("all");
  const [practiceQuestions, setPracticeQuestions] = useState<
    PracticeQuestionItem[]
  >([]);
  const [practiceSelections, setPracticeSelections] = useState<
    Record<string, number>
  >({});
  const [practiceResults, setPracticeResults] = useState<
    Record<string, PracticeCheckResult>
  >({});

  // Exam runner state
  const [activeTest, setActiveTest] = useState<TestRunnerData | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [examAnswers, setExamAnswers] = useState<Record<string, number | null>>(
    {}
  );
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [examResult, setExamResult] = useState<SubmitTestResult | null>(null);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [practiceLimited, setPracticeLimited] = useState(false);
  const [practiceTotalCount, setPracticeTotalCount] = useState(0);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [upgradeMsg, setUpgradeMsg] = useState<string | undefined>(undefined);
  const { subscription, user } = useAppSelector((state) => state.auth);
  const isPremiumAccess =
    user?.role === "admin" || Boolean(subscription?.isPremium);

  useEffect(() => {
    let active = true;
    api
      .get<{ data: { subjects: TestSubjectRef[] } }>("/syllabus/subjects")
      .then((res) => {
        if (active) setSubjects(res.data.data.subjects);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      testService.listTests(
        testTypeFilter === "all" ? undefined : testTypeFilter
      ),
      testService.getAttempts(),
    ])
      .then(([testList, attemptList]) => {
        if (!active) return;
        setTests(testList);
        setAttempts(attemptList);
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
  }, [testTypeFilter, isPremiumAccess]);

  useEffect(() => {
    if (activeTab !== "practice") return;
    let active = true;
    testService
      .getPracticeQuestions({
        subjectId: practiceSubjectId || undefined,
        category: practiceCategory === "all" ? undefined : practiceCategory,
      })
      .then((res) => {
        if (!active) return;
        setPracticeQuestions(res.questions);
        setPracticeLimited(Boolean(res.isLimitedPreview));
        setPracticeTotalCount(res.totalAvailableCount || res.questions.length);
      })
      .catch((err) => {
        if (active) setError(extractApiErrorMessage(err));
      });
    return () => {
      active = false;
    };
  }, [activeTab, practiceCategory, practiceSubjectId, isPremiumAccess]);

  const handleSubmitExam = useCallback(async () => {
    if (!activeTest || submitting) return;
    setSubmitting(true);
    setConfirmSubmitOpen(false);
    setError("");
    try {
      const totalDuration = activeTest.durationMinutes * 60;
      const timeTakenSeconds = Math.max(0, totalDuration - secondsLeft);
      const answers = activeTest.questions.map((q) => ({
        questionId: q._id,
        selectedOptionIndex:
          examAnswers[q._id] !== undefined ? examAnswers[q._id] : null,
      }));
      const res = await testService.submitTest(activeTest._id, {
        answers,
        timeTakenSeconds,
      });
      setExamResult(res);
      setActiveTest(null);
      const updatedAttempts = await testService.getAttempts();
      setAttempts(updatedAttempts);
    } catch (err) {
      const status = (err as { response?: { status?: number } })?.response
        ?.status;
      if (status === 403) {
        setUpgradeMsg(extractApiErrorMessage(err));
        setUpgradeOpen(true);
      } else {
        setError(extractApiErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  }, [activeTest, examAnswers, secondsLeft, submitting]);

  const submitRef = useRef(handleSubmitExam);
  useEffect(() => {
    submitRef.current = handleSubmitExam;
  }, [handleSubmitExam]);

  // Countdown timer when in active exam
  useEffect(() => {
    if (!activeTest) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          window.setTimeout(() => submitRef.current(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeTest]);

  const handleStartTest = async (testId: string) => {
    setError("");
    setSubmitting(true);
    try {
      const testData = await testService.startTest(testId);
      setActiveTest(testData);
      setExamResult(null);
      setCurrentIndex(0);
      setExamAnswers({});
      setSecondsLeft(testData.durationMinutes * 60);
    } catch (err) {
      const status = (err as { response?: { status?: number } })?.response
        ?.status;
      if (status === 403) {
        setUpgradeMsg(extractApiErrorMessage(err));
        setUpgradeOpen(true);
      } else {
        setError(extractApiErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCheckPractice = async (questionId: string) => {
    const selected = practiceSelections[questionId];
    if (selected === undefined) return;
    try {
      const res = await testService.checkPracticeAnswer(questionId, selected);
      setPracticeResults((prev) => ({ ...prev, [questionId]: res }));
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  // Exam Result Review View
  if (examResult) {
    const { attempt, testTitleMl, negativeMark, questionReviews } = examResult;
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setExamResult(null)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
        >
          <ArrowLeft size={16} />
          Back to Tests
        </button>

        <section className="rounded-3xl bg-gradient-to-r from-indigo-600 to-teal-600 p-6 text-white shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-100">
            Test Completed • Negative Mark -{negativeMark}
          </p>
          <h3 className="mt-1 text-2xl font-extrabold">{testTitleMl}</h3>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Score", value: `${attempt.score}/${attempt.maxScore}` },
              { label: "Accuracy", value: `${attempt.accuracyPercent}%` },
              { label: "Correct", value: attempt.correctCount },
              { label: "Wrong", value: attempt.wrongCount },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white/15 p-3.5 backdrop-blur-sm"
              >
                <p className="text-xs text-indigo-100">{item.label}</p>
                <p className="mt-0.5 text-xl font-extrabold">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {attempt.topicBreakdown.length > 0 && (
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h4 className="text-base font-bold">Topic-wise Performance</h4>
            <div className="mt-4 space-y-3">
              {attempt.topicBreakdown.map((tb, idx) => (
                <div key={tb.topicId || idx}>
                  <div className="mb-1 flex justify-between text-xs font-medium">
                    <span>{tb.topicTitleMl}</span>
                    <span>
                      {tb.correct}/{tb.total} ({tb.accuracyPercent}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-indigo-600"
                      style={{ width: `${tb.accuracyPercent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-4">
          <h4 className="text-base font-bold">Answer Key & Explanations</h4>
          {questionReviews.map((q, idx) => (
            <div
              key={q._id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    CATEGORY_BADGES[q.category].badgeClass
                  }`}
                >
                  {CATEGORY_BADGES[q.category].label}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold ${
                    q.isCorrect
                      ? "text-emerald-600"
                      : q.selectedOptionIndex === null
                        ? "text-slate-400"
                        : "text-rose-600"
                  }`}
                >
                  {q.isCorrect ? (
                    <>
                      <CheckCircle2 size={14} /> Correct
                    </>
                  ) : q.selectedOptionIndex === null ? (
                    "Skipped"
                  ) : (
                    <>
                      <XCircle size={14} /> Wrong
                    </>
                  )}
                </span>
              </div>

              <p className="mt-2.5 text-sm font-semibold">
                {idx + 1}. {q.questionMl}
              </p>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const isCorrectOpt = optIdx === q.correctOptionIndex;
                  const isUserChoice = optIdx === q.selectedOptionIndex;
                  return (
                    <div
                      key={optIdx}
                      className={`rounded-xl border px-3.5 py-2 text-xs ${
                        isCorrectOpt
                          ? "border-emerald-500 bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                          : isUserChoice
                            ? "border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
                            : "border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/40"
                      }`}
                    >
                      {opt.textMl}
                    </div>
                  );
                })}
              </div>

              {q.explanationMl && (
                <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <span className="font-semibold">Explanation:</span>{" "}
                  {q.explanationMl}
                </p>
              )}
            </div>
          ))}
        </section>
      </div>
    );
  }

  // Active Mock Test Runner
  if (activeTest) {
    const q = activeTest.questions[currentIndex];
    const selected = q ? examAnswers[q._id] ?? null : null;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h3 className="text-base font-bold">{activeTest.titleMl}</h3>
            <p className="text-xs text-slate-500">
              Question {currentIndex + 1} of {activeTest.questions.length} • -
              {activeTest.negativeMark} negative mark
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-sm font-bold ${
                secondsLeft < 60
                  ? "bg-rose-100 text-rose-700"
                  : "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
              }`}
            >
              <Clock size={16} />
              {formatCountdown(secondsLeft)}
            </span>

            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              Submit Test
            </button>
          </div>
        </div>

        {confirmSubmitOpen && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-800/50 dark:bg-amber-950/40">
            <p className="text-sm font-semibold text-amber-900 dark:text-amber-200">
              Submit this mock test now?
            </p>
            <p className="mt-1 text-xs text-amber-700 dark:text-amber-300">
              Answered {Object.values(examAnswers).filter((v) => v !== null).length}{" "}
              of {activeTest.questions.length} questions.
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmitExam}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                {submitting && <Loader2 size={14} className="animate-spin" />}
                Confirm Submit
              </button>
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700"
              >
                Continue Test
              </button>
            </div>
          </div>
        )}

        {q && (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                CATEGORY_BADGES[q.category].badgeClass
              }`}
            >
              {CATEGORY_BADGES[q.category].label}
            </span>

            <h4 className="mt-3 text-base font-semibold leading-relaxed">
              {currentIndex + 1}. {q.questionMl}
            </h4>

            <div className="mt-4 space-y-2.5">
              {q.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setExamAnswers((prev) => ({ ...prev, [q._id]: idx }))
                  }
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                    selected === idx
                      ? "border-indigo-600 bg-indigo-50 font-semibold text-indigo-800 dark:border-indigo-500 dark:bg-indigo-500/20 dark:text-indigo-200"
                      : "border-slate-200 bg-slate-50/60 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/50"
                  }`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt.textMl}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() =>
                  setExamAnswers((prev) => ({ ...prev, [q._id]: null }))
                }
                className="text-xs font-semibold text-slate-500 hover:text-slate-700"
              >
                Clear Response
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => i - 1)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={currentIndex >= activeTest.questions.length - 1}
                  onClick={() => setCurrentIndex((i) => i + 1)}
                  className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/50 dark:text-rose-300">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {/* Main Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "mock_tests", label: "Mock Exams", icon: ClipboardCheck },
            { id: "practice", label: "Practice Questions", icon: FileQuestion },
            {
              id: "history",
              label: `Score History (${attempts.length})`,
              icon: Trophy,
            },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                activeTab === tab.id
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Mock Exams */}
      {activeTab === "mock_tests" && (
        <>
          {!isPremiumAccess && tests.some((t) => t.isLocked) && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-white to-indigo-50 p-4 dark:border-amber-900/50 dark:from-amber-950/30 dark:via-slate-900 dark:to-indigo-950/30">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-xs">
                  <Crown size={20} />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Free Preview: 3 Sample Tests Included
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Pay{" "}
                    <span className="font-bold text-indigo-700 dark:text-indigo-300">
                      ₹99 once
                    </span>{" "}
                    to unlock{" "}
                    <strong>
                      {testTypeFilter === "all"
                        ? `ALL ${tests.length} Mock Tests`
                        : "ALL 91 Mock Tests"}
                    </strong>{" "}
                    (Full Papers, Subject &amp; Chapter Tests) &amp;{" "}
                    <strong>4,600+ Official PYQs</strong> — valid till LDC 2027.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setUpgradeMsg(
                    "Unlock every official PYQ paper, topic test, and full Current Affairs bank."
                  );
                  setUpgradeOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-700"
              >
                <Crown size={14} /> Unlock for ₹99
              </button>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All Tests" },
                  { id: "subject", label: "Subject-wise" },
                  { id: "chapter", label: "Chapter-wise" },
                  { id: "full_mock", label: "Full Exam Papers" },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTestTypeFilter(f.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    testTypeFilter === f.id
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                      : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={testSearch}
              onChange={(e) => setTestSearch(e.target.value)}
              placeholder="Search History, Physics, Geography..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 sm:w-64"
            />
          </div>

          {loading ? (
            <div className="grid gap-4 md:grid-cols-2">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="h-36 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
                />
              ))}
            </div>
          ) : (() => {
            const q = testSearch.trim().toLowerCase();
            const visibleTests = q
              ? tests.filter(
                  (t) =>
                    t.titleMl.toLowerCase().includes(q) ||
                    (t.titleEn || "").toLowerCase().includes(q) ||
                    (t.subject?.titleMl || "").toLowerCase().includes(q)
                )
              : tests;

            if (visibleTests.length === 0) {
              return (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900">
                  <ClipboardCheck className="mx-auto text-slate-400" size={30} />
                  <p className="mt-3 text-sm font-semibold">
                    No matching mock tests found
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Try clearing your search or switching the test type filter.
                  </p>
                </div>
              );
            }

            const renderTestCard = (test: MockTestSummary) => {
              const locked = Boolean(test.isLocked && !isPremiumAccess);
              return (
              <div
                key={test._id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition dark:bg-slate-900 ${
                  locked
                    ? "border-slate-200/80 opacity-95 hover:border-amber-300 dark:border-slate-800"
                    : "border-slate-200/80 hover:border-indigo-200 dark:border-slate-800"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                          test.testType === "full_mock"
                            ? "bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300"
                            : "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                        }`}
                      >
                        {test.testType === "full_mock"
                          ? "Full Paper"
                          : test.testType.replace("_", " ")}
                      </span>
                      {locked ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                          <Lock size={10} /> Locked
                        </span>
                      ) : test.isFreePreview && !isPremiumAccess ? (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          Free Sample
                        </span>
                      ) : null}
                    </div>
                    <span className="text-xs text-slate-400">
                      {test.durationMinutes} min • -{test.negativeMark} neg
                    </span>
                  </div>

                  <h4 className="mt-2.5 text-base font-bold">
                    {test.titleMl}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {test.questionCount} questions •{" "}
                    {test.titleEn || test.subject?.titleMl || "All LDC Subjects"}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <span className="text-xs text-slate-500">
                    {test.lastAttempt
                      ? `Last: ${test.lastAttempt.score}/${test.lastAttempt.maxScore} (${test.lastAttempt.accuracyPercent}%)`
                      : locked
                        ? "Included in ₹99 All-Access Pass"
                        : "Not attempted"}
                  </span>

                  {locked ? (
                    <button
                      type="button"
                      onClick={() => {
                        setUpgradeMsg(
                          `Pay ₹99 once (not per test) to unlock "${test.titleMl}" and ALL other Mock Tests, PYQs & Current Affairs.`
                        );
                        setUpgradeOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
                    >
                      <Lock size={12} />
                      Unlock
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={submitting || test.questionCount === 0}
                      onClick={() => handleStartTest(test._id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                    >
                      <Play size={13} />
                      Start Test
                    </button>
                  )}
                </div>
              </div>
              );
            };

            const getTestPriority = (t: MockTestSummary) => {
              const title = t.titleMl || "";
              if (/Degree Prelims/i.test(title)) return 2;
              if (/LDC|എൽ\.ഡി\.സി|Official PYQ|Chapter Quiz|Sports & Awards/i.test(title)) {
                return 0;
              }
              return 1;
            };

            const sortLdcFirst = (list: MockTestSummary[]) =>
              [...list].sort((a, b) => getTestPriority(a) - getTestPriority(b));

            if (testTypeFilter !== "all") {
              return (
                <div className="grid gap-4 md:grid-cols-2">
                  {sortLdcFirst(visibleTests).map(renderTestCard)}
                </div>
              );
            }

            const fullPapers = sortLdcFirst(
              visibleTests.filter((t) => t.testType === "full_mock")
            );
            const topicTests = sortLdcFirst(
              visibleTests.filter((t) => t.testType !== "full_mock")
            );

            return (
              <div className="space-y-6">
                {fullPapers.length > 0 && (
                  <section className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                        Full Official LDC &amp; Prelims Exam Papers ({fullPapers.length})
                      </h3>
                      <span className="text-xs text-slate-500">
                        Complete 75-minute timed exams
                      </span>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      {fullPapers.map(renderTestCard)}
                    </div>
                  </section>
                )}

                {topicTests.length > 0 && (
                  <section className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                        Subject &amp; Topic-Wise Tests ({topicTests.length})
                      </h3>
                      <span className="text-xs text-slate-500">
                        LDC Topics first • History, Geography, Science, CA &amp; more
                      </span>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      {topicTests.map(renderTestCard)}
                    </div>
                  </section>
                )}
              </div>
            );
          })()}
        </>
      )}

      {/* Tab 2: Practice Questions */}
      {activeTab === "practice" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={practiceSubjectId}
              onChange={(e) => setPracticeSubjectId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="">All Subjects</option>
              {subjects.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.titleMl}
                </option>
              ))}
            </select>

            {(
              [
                { id: "all", label: "All Categories" },
                { id: "official_pyq", label: "Official PYQ" },
                { id: "verified_practice", label: "Verified Practice" },
                { id: "model", label: "Model Questions" },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setPracticeCategory(cat.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  practiceCategory === cat.id
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {practiceQuestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900">
              <FileQuestion className="mx-auto text-slate-400" size={30} />
              <p className="mt-3 text-sm font-semibold">
                No practice questions available in this filter
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Only verified and categorized questions uploaded via Admin
                Panel are displayed here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {practiceQuestions.map((q, idx) => {
                const selected = practiceSelections[q._id];
                const result = practiceResults[q._id];

                return (
                  <div
                    key={q._id}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          CATEGORY_BADGES[q.category].badgeClass
                        }`}
                      >
                        {CATEGORY_BADGES[q.category].label}
                        {q.examYear ? ` • ${q.examYear}` : ""}
                      </span>
                      <span className="text-xs text-slate-400">
                        {q.subjectId?.titleMl}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm font-semibold">
                      {idx + 1}. {q.questionMl}
                    </p>

                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = selected === optIdx;
                        const isCorrect =
                          result && result.correctOptionIndex === optIdx;
                        const isWrongPick =
                          result &&
                          result.selectedOptionIndex === optIdx &&
                          !result.isCorrect;

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={Boolean(result)}
                            onClick={() =>
                              setPracticeSelections((prev) => ({
                                ...prev,
                                [q._id]: optIdx,
                              }))
                            }
                            className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                              isCorrect
                                ? "border-emerald-500 bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                                : isWrongPick
                                  ? "border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
                                  : isPicked
                                    ? "border-indigo-600 bg-indigo-50 font-semibold text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-200"
                                    : "border-slate-200 bg-slate-50/50 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/40"
                            }`}
                          >
                            {opt.textMl}
                          </button>
                        );
                      })}
                    </div>

                    {!result ? (
                      <div className="mt-3 flex justify-end">
                        <button
                          type="button"
                          disabled={selected === undefined}
                          onClick={() => handleCheckPractice(q._id)}
                          className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
                        >
                          Check Answer
                        </button>
                      </div>
                    ) : (
                      result.explanationMl && (
                        <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          <span className="font-semibold">Explanation:</span>{" "}
                          {result.explanationMl}
                        </p>
                      )
                    )}
                  </div>
                );
              })}

              {practiceLimited && !isPremiumAccess && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-indigo-50 p-5 dark:border-amber-900/50 dark:from-amber-950/30 dark:to-indigo-950/30">
                  <div>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                      Showing {practiceQuestions.length} of {practiceTotalCount}{" "}
                      verified questions (Free Preview)
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      Unlock all 4,600+ Official PYQs &amp; practice bank with
                      the ₹99 Launch Offer.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUpgradeMsg(
                        "Unlock the complete 4,600+ official PYQ practice question bank."
                      );
                      setUpgradeOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
                  >
                    <Crown size={14} /> Unlock All (₹99)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Score History */}
      {activeTab === "history" && (
        <div className="space-y-3">
          {attempts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900">
              <Trophy className="mx-auto text-slate-400" size={30} />
              <p className="mt-3 text-sm font-semibold">No test attempts yet</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Complete a mock test to track your scores and accuracy history.
              </p>
            </div>
          ) : (
            attempts.map((att) => (
              <div
                key={att._id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <h4 className="text-sm font-bold">
                    {att.mockTestId?.titleMl || "Mock Test"}
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {new Date(att.submittedAt).toLocaleString()} • Correct:{" "}
                    {att.correctCount} • Wrong: {att.wrongCount}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-base font-extrabold text-indigo-600 dark:text-indigo-400">
                    {att.score}/{att.maxScore}
                  </p>
                  <p className="text-xs font-semibold text-slate-500">
                    {att.accuracyPercent}% accuracy
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <UpgradePassModal
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        contextMessage={upgradeMsg}
      />
    </div>
  );
}
