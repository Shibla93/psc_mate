import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Check, Eye, EyeOff, Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { fetchSyllabus } from "../../redux/slices/syllabusSlice";
import {
  adminService,
  type AdminMockTestRecord,
  type AdminQuestionRecord,
} from "../../services/adminService";
import { extractApiErrorMessage } from "../../services/api";
import type { QuestionCategory, TestType } from "../../services/testService";

export function AdminTestsTab() {
  const dispatch = useAppDispatch();
  const { subjects } = useAppSelector((state) => state.syllabus);

  const [tests, setTests] = useState<AdminMockTestRecord[]>([]);
  const [questions, setQuestions] = useState<AdminQuestionRecord[]>([]);

  // Auto-generate state
  const [autoTitle, setAutoTitle] = useState("LDC 2027 Full Mock Test");
  const [autoType, setAutoType] = useState<"full_mock" | "subject">(
    "full_mock"
  );
  const [autoSubjectId, setAutoSubjectId] = useState("");
  const [autoCount, setAutoCount] = useState(100);
  const [autoDuration, setAutoDuration] = useState(75);
  const [autoNegative, setAutoNegative] = useState(0.33);
  const [autoCategory, setAutoCategory] = useState<"all" | QuestionCategory>(
    "all"
  );
  const [autoGenerating, setAutoGenerating] = useState(false);

  // Manual test state
  const [titleMl, setTitleMl] = useState("");
  const [testType, setTestType] = useState<TestType>("subject");
  const [subjectId, setSubjectId] = useState("");
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [negativeMark, setNegativeMark] = useState(0.33);
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>([]);
  const [isPublished, setIsPublished] = useState(true);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (subjects.length === 0) {
      dispatch(fetchSyllabus());
    }
  }, [dispatch, subjects.length]);

  const loadData = useCallback(async () => {
    const [testList, qList] = await Promise.all([
      adminService.getMockTests(),
      adminService.getQuestions(),
    ]);
    setTests(testList);
    setQuestions(qList);
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([adminService.getMockTests(), adminService.getQuestions()])
      .then(([testList, qList]) => {
        if (!active) return;
        setTests(testList);
        setQuestions(qList);
      })
      .catch((err) => {
        if (active) setError(extractApiErrorMessage(err));
      });
    return () => {
      active = false;
    };
  }, []);

  const toggleQuestion = (id: string) => {
    setSelectedQuestionIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAutoGenerate = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setAutoGenerating(true);
    try {
      const res = await adminService.autoGenerateMockTest({
        titleMl: autoTitle,
        testType: autoType,
        subjectId: autoType === "subject" ? autoSubjectId || subjects[0]?._id : null,
        questionCount: Number(autoCount),
        durationMinutes: Number(autoDuration),
        negativeMark: Number(autoNegative),
        category: autoCategory,
        isPublished: true,
      });
      await loadData();
      setNotice(
        `Auto-generated mock test with ${res.selectedQuestionCount} verified questions & ${autoDuration}-min timer.`
      );
      window.setTimeout(() => setNotice(""), 3500);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setAutoGenerating(false);
    }
  };

  const handleCreateTest = async (e: FormEvent) => {
    e.preventDefault();
    if (selectedQuestionIds.length === 0) {
      setError("Select at least 1 question for the mock test.");
      return;
    }
    setError("");
    try {
      await adminService.createMockTest({
        titleMl,
        testType,
        subjectId: subjectId || null,
        questionIds: selectedQuestionIds,
        durationMinutes: Number(durationMinutes),
        marksPerQuestion: 1,
        negativeMark: Number(negativeMark),
        isPublished,
      });
      setTitleMl("");
      setSelectedQuestionIds([]);
      await loadData();
      setNotice("Mock test created.");
      window.setTimeout(() => setNotice(""), 2500);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleTogglePublish = async (test: AdminMockTestRecord) => {
    try {
      await adminService.updateMockTest(test._id, {
        isPublished: !test.isPublished,
      });
      await loadData();
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await adminService.deleteMockTest(id);
      await loadData();
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}
      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {notice}
        </div>
      )}

      {/* 1-Click Auto-Generate Mock Test */}
      <form
        onSubmit={handleAutoGenerate}
        className="space-y-4 rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 shadow-xs dark:border-indigo-900/50 dark:bg-indigo-950/20"
      >
        <div className="flex items-center gap-2">
          <Sparkles size={17} className="text-indigo-600" />
          <h4 className="text-sm font-bold">
            1-Click Auto-Generate Mock Test (with Countdown Timer)
          </h4>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          Automatically samples verified questions from the Question Bank
          following Kerala PSC LDC subject weightage (50 GK / 20 CA / 10 Maths /
          10 English / 10 Malayalam).
        </p>

        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            value={autoTitle}
            onChange={(e) => setAutoTitle(e.target.value)}
            placeholder="Mock Test Title"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900 sm:col-span-2"
          />

          <select
            value={autoType}
            onChange={(e) =>
              setAutoType(e.target.value as "full_mock" | "subject")
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="full_mock">Full LDC Blueprint</option>
            <option value="subject">Subject-wise Auto</option>
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-4">
          {autoType === "subject" && (
            <select
              value={autoSubjectId || subjects[0]?._id || ""}
              onChange={(e) => setAutoSubjectId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
            >
              {subjects.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.titleMl}
                </option>
              ))}
            </select>
          )}

          <select
            value={autoCategory}
            onChange={(e) =>
              setAutoCategory(e.target.value as "all" | QuestionCategory)
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="all">All Verified Questions</option>
            <option value="official_pyq">Official PYQs Only</option>
            <option value="verified_practice">Verified Practice</option>
            <option value="model">Model Questions</option>
          </select>

          <input
            type="number"
            min={5}
            max={100}
            value={autoCount}
            onChange={(e) => setAutoCount(Number(e.target.value))}
            placeholder="Questions (e.g. 100)"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
          />

          <input
            type="number"
            min={5}
            max={180}
            value={autoDuration}
            onChange={(e) => setAutoDuration(Number(e.target.value))}
            placeholder="Timer mins (e.g. 75)"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
          />

          <input
            type="number"
            min={0}
            max={2}
            step={0.01}
            value={autoNegative}
            onChange={(e) => setAutoNegative(Number(e.target.value))}
            placeholder="Negative (0.33)"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
          />
        </div>

        <button
          type="submit"
          disabled={autoGenerating}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {autoGenerating ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Sparkles size={14} />
          )}
          {autoGenerating ? "Generating..." : "Auto-Generate & Publish Test"}
        </button>
      </form>

      {/* Create Mock Test Manually */}
      <form
        onSubmit={handleCreateTest}
        className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
      >
        <h4 className="text-sm font-bold">Create Mock Test (Manual Selection)</h4>

        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            value={titleMl}
            onChange={(e) => setTitleMl(e.target.value)}
            placeholder="Test title (e.g. LDC 2024 PYQ Mock 1)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 sm:col-span-2"
          />

          <select
            value={testType}
            onChange={(e) => setTestType(e.target.value as TestType)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="subject">Subject-wise</option>
            <option value="chapter">Chapter-wise</option>
            <option value="full_mock">Full LDC Mock</option>
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="">All Subjects</option>
            {subjects.map((s) => (
              <option key={s._id} value={s._id}>
                {s.titleMl}
              </option>
            ))}
          </select>

          <input
            type="number"
            min={5}
            max={180}
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(Number(e.target.value))}
            placeholder="Duration (mins)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />

          <input
            type="number"
            min={0}
            max={2}
            step={0.01}
            value={negativeMark}
            onChange={(e) => setNegativeMark(Number(e.target.value))}
            placeholder="Negative mark (0.33)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            Select Questions ({selectedQuestionIds.length} selected):
          </p>
          <div className="max-h-48 space-y-1.5 overflow-y-auto rounded-xl border border-slate-200 p-2.5 dark:border-slate-700">
            {questions.length === 0 ? (
              <p className="text-xs text-slate-400">
                Add questions in the Questions tab first.
              </p>
            ) : (
              questions.map((q) => {
                const checked = selectedQuestionIds.includes(q._id);
                return (
                  <button
                    key={q._id}
                    type="button"
                    onClick={() => toggleQuestion(q._id)}
                    className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs ${
                      checked
                        ? "bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Check
                      size={14}
                      className={checked ? "opacity-100" : "opacity-20"}
                    />
                    <span className="truncate">{q.questionMl}</span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="h-4 w-4 accent-indigo-600"
          />
          Publish immediately for students
        </label>

        <div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Plus size={14} /> Create Mock Test
          </button>
        </div>
      </form>

      {/* Mock Tests List */}
      <div className="space-y-3">
        {tests.map((test) => (
          <div
            key={test._id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <h4 className="text-sm font-bold">{test.titleMl}</h4>
              <p className="text-xs text-slate-400">
                {test.questionIds.length} questions • {test.durationMinutes} min
                • -{test.negativeMark} neg
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleTogglePublish(test)}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  test.isPublished
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                    : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {test.isPublished ? <Eye size={13} /> : <EyeOff size={13} />}
                {test.isPublished ? "Published" : "Draft"}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(test._id)}
                className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
