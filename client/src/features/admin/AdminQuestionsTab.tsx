import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { FileUp, Loader2, Plus, Trash2, Upload } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { fetchSyllabus } from "../../redux/slices/syllabusSlice";
import {
  adminService,
  type AdminQuestionRecord,
  type ParsedPdfQuestion,
} from "../../services/adminService";
import { extractApiErrorMessage } from "../../services/api";
import type { QuestionCategory } from "../../services/testService";

export function AdminQuestionsTab() {
  const dispatch = useAppDispatch();
  const { subjects } = useAppSelector((state) => state.syllabus);

  const [questions, setQuestions] = useState<AdminQuestionRecord[]>([]);
  const [filterCategory, setFilterCategory] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [category, setCategory] =
    useState<QuestionCategory>("official_pyq");
  const [examName, setExamName] = useState("");
  const [examYear, setExamYear] = useState("");
  const [questionMl, setQuestionMl] = useState("");
  const [optionsText, setOptionsText] = useState(["", "", "", ""]);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [explanationMl, setExplanationMl] = useState("");

  // Bulk JSON & PDF import state
  const [bulkJson, setBulkJson] = useState("");
  const [showBulk, setShowBulk] = useState(false);
  const [showPdfImporter, setShowPdfImporter] = useState(false);
  const [pdfParsing, setPdfParsing] = useState(false);
  const [pdfQuestions, setPdfQuestions] = useState<ParsedPdfQuestion[]>([]);
  const [pdfRawPreview, setPdfRawPreview] = useState("");
  const [pdfEncodingWarning, setPdfEncodingWarning] = useState("");

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (subjects.length === 0) {
      dispatch(fetchSyllabus());
    }
  }, [dispatch, subjects.length]);

  const activeSubjectId = subjectId || subjects[0]?._id || "";

  const loadQuestions = useCallback(async () => {
    const list = await adminService.getQuestions({
      category: filterCategory || undefined,
    });
    setQuestions(list);
  }, [filterCategory]);

  useEffect(() => {
    let active = true;
    adminService
      .getQuestions({ category: filterCategory || undefined })
      .then((list) => {
        if (active) setQuestions(list);
      })
      .catch((err) => {
        if (active) setError(extractApiErrorMessage(err));
      });
    return () => {
      active = false;
    };
  }, [filterCategory]);

  const notify = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 3000);
  };

  const handleAddQuestion = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await adminService.createQuestion({
        subjectId: activeSubjectId,
        category,
        examName: examName.trim(),
        examYear: examYear ? Number(examYear) : null,
        questionMl,
        options: optionsText.map((t) => ({ textMl: t.trim() })),
        correctOptionIndex: Number(correctIndex),
        explanationMl,
        isVerified: true,
      });
      setQuestionMl("");
      setOptionsText(["", "", "", ""]);
      setExplanationMl("");
      await loadQuestions();
      notify("Question added to Question Bank.");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleBulkImport = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const parsed = JSON.parse(bulkJson);
      if (!Array.isArray(parsed)) {
        setError("JSON must be an array of question objects.");
        return;
      }
      const enriched = parsed.map((q) => ({
        subjectId: q.subjectId || activeSubjectId,
        category: q.category || "official_pyq",
        examName: q.examName || examName,
        examYear: q.examYear || (examYear ? Number(examYear) : null),
        questionMl: q.questionMl,
        options: q.options,
        correctOptionIndex: q.correctOptionIndex,
        explanationMl: q.explanationMl || "",
        isVerified: true,
      }));
      const count = await adminService.bulkImportQuestions(enriched);
      setBulkJson("");
      setShowBulk(false);
      await loadQuestions();
      notify(`Imported ${count} questions successfully.`);
    } catch (err) {
      setError(extractApiErrorMessage(err, "Invalid JSON format"));
    }
  };

  const handlePdfUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setPdfParsing(true);
    try {
      const result = await adminService.parseQuestionsPdf(file);
      setPdfQuestions(result.parsedQuestions);
      setPdfRawPreview(result.rawTextPreview);
      setPdfEncodingWarning(result.encodingWarning || "");
      if (result.encodingWarning) {
        setError(result.encodingWarning);
      } else if (result.totalExtracted === 0) {
        setError(
          "No numbered (A)-(D) MCQ blocks matched automatically. Inspect the raw PDF text preview below or use JSON bulk import."
        );
      } else {
        notify(`Extracted ${result.totalExtracted} questions from PDF.`);
      }
    } catch (err) {
      setError(extractApiErrorMessage(err, "Failed to parse PDF"));
    } finally {
      setPdfParsing(false);
    }
  };

  const handleImportParsedPdf = async () => {
    if (pdfQuestions.length === 0) return;
    setError("");
    try {
      const payload = pdfQuestions.map((q) => ({
        subjectId: activeSubjectId,
        category,
        examName: examName.trim(),
        examYear: examYear ? Number(examYear) : null,
        questionMl: q.questionMl,
        options: q.options,
        correctOptionIndex: q.correctOptionIndex,
        explanationMl: q.explanationMl || "",
        isVerified: true,
      }));
      const count = await adminService.bulkImportQuestions(payload);
      setPdfQuestions([]);
      setPdfRawPreview("");
      setShowPdfImporter(false);
      await loadQuestions();
      notify(`Imported ${count} PDF questions into Question Bank.`);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await adminService.deleteQuestion(id);
      await loadQuestions();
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-bold">
          Question Bank ({questions.length})
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowPdfImporter((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2 text-xs font-semibold text-teal-700 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300"
          >
            <FileUp size={14} />
            {showPdfImporter ? "Hide PDF Importer" : "Import from PSC PDF"}
          </button>

          <button
            type="button"
            onClick={() => setShowBulk((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300"
          >
            <Upload size={14} />
            {showBulk ? "Hide Bulk JSON" : "Bulk JSON Import"}
          </button>
        </div>
      </div>

      {/* PSC PDF PYQ Importer */}
      {showPdfImporter && (
        <div className="space-y-4 rounded-2xl border border-teal-200 bg-teal-50/40 p-5 dark:border-teal-900/50 dark:bg-teal-950/20">
          <div>
            <h4 className="text-sm font-bold">
              Official PSC Bulletin / Question Paper PDF Importer
            </h4>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Select the target Subject, Category, Exam Name & Year below, then
              upload an official PDF to extract numbered MCQs for preview.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700">
              {pdfParsing ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <FileUp size={14} />
              )}
              {pdfParsing ? "Extracting PDF..." : "Choose PSC PDF File"}
              <input
                type="file"
                accept="application/pdf"
                onChange={handlePdfUpload}
                className="hidden"
              />
            </label>
            <span className="text-xs text-slate-500">
              Max 15 MB • Extracts (A)-(D) options & inline/trailing answer keys
            </span>
          </div>

          {pdfEncodingWarning && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200">
              {pdfEncodingWarning}
            </div>
          )}

          {pdfQuestions.length > 0 && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold">
                  Preview Extracted Questions ({pdfQuestions.length})
                </p>
                <button
                  type="button"
                  onClick={handleImportParsedPdf}
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Import All {pdfQuestions.length} Questions
                </button>
              </div>

              <div className="max-h-72 space-y-2.5 overflow-y-auto">
                {pdfQuestions.map((pq, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="font-semibold">
                      {pq.questionNumber}. {pq.questionMl}
                    </p>
                    <p className="mt-1 text-slate-500">
                      Options: {pq.options.map((o) => o.textMl).join(" | ")}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-[11px] font-semibold">Answer:</span>
                      <select
                        value={pq.correctOptionIndex}
                        onChange={(e) =>
                          setPdfQuestions((prev) =>
                            prev.map((item, i) =>
                              i === idx
                                ? {
                                    ...item,
                                    correctOptionIndex: Number(e.target.value),
                                  }
                                : item
                            )
                          )
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] dark:border-slate-700 dark:bg-slate-900"
                      >
                        <option value={0}>A</option>
                        <option value={1}>B</option>
                        <option value={2}>C</option>
                        <option value={3}>D</option>
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          setPdfQuestions((prev) =>
                            prev.filter((_, i) => i !== idx)
                          )
                        }
                        className="ml-auto text-rose-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {pdfRawPreview && pdfQuestions.length === 0 && (
            <pre className="max-h-40 overflow-auto rounded-xl border border-slate-200 bg-white p-3 text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              {pdfRawPreview}
            </pre>
          )}
        </div>
      )}

      {showBulk && (
        <form
          onSubmit={handleBulkImport}
          className="space-y-3 rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20"
        >
          <p className="text-xs font-semibold">
            Paste a JSON array of 2021–2026 PSC questions (defaulting to
            selected Subject & Category if omitted per item):
          </p>
          <textarea
            rows={5}
            required
            value={bulkJson}
            onChange={(e) => setBulkJson(e.target.value)}
            placeholder={`[{"questionMl":"...","options":[{"textMl":"A"},{"textMl":"B"},{"textMl":"C"},{"textMl":"D"}],"correctOptionIndex":1,"category":"official_pyq","examYear":2024}]`}
            className="w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
          />
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Import Questions
          </button>
        </form>
      )}

      {/* Single Question Form (also sets target metadata for PDF/Bulk import) */}
      <form
        onSubmit={handleAddQuestion}
        className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
      >
        <h4 className="text-sm font-bold">Add Question</h4>

        <div className="grid gap-3 sm:grid-cols-4">
          <select
            value={activeSubjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            {subjects.map((s) => (
              <option key={s._id} value={s._id}>
                {s.titleMl}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as QuestionCategory)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="official_pyq">Official PYQ</option>
            <option value="verified_practice">Verified Practice</option>
            <option value="model">Model Question</option>
          </select>

          <input
            type="text"
            value={examName}
            onChange={(e) => setExamName(e.target.value)}
            placeholder="Exam name (e.g. LDC 2024)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />

          <input
            type="number"
            min={1990}
            max={2030}
            value={examYear}
            onChange={(e) => setExamYear(e.target.value)}
            placeholder="Year (e.g. 2024)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
        </div>

        <textarea
          rows={2}
          required
          value={questionMl}
          onChange={(e) => setQuestionMl(e.target.value)}
          placeholder="Question text (Malayalam / English)..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />

        <div className="grid gap-2.5 sm:grid-cols-2">
          {optionsText.map((opt, idx) => (
            <input
              key={idx}
              type="text"
              required
              value={opt}
              onChange={(e) =>
                setOptionsText((prev) =>
                  prev.map((v, i) => (i === idx ? e.target.value : v))
                )
              }
              placeholder={`Option ${String.fromCharCode(65 + idx)}`}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <select
            value={correctIndex}
            onChange={(e) => setCorrectIndex(Number(e.target.value))}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            <option value={0}>Correct Answer: Option A</option>
            <option value={1}>Correct Answer: Option B</option>
            <option value={2}>Correct Answer: Option C</option>
            <option value={3}>Correct Answer: Option D</option>
          </select>

          <input
            type="text"
            value={explanationMl}
            onChange={(e) => setExplanationMl(e.target.value)}
            placeholder="Explanation (optional)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 sm:col-span-2"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          <Plus size={14} /> Add Question
        </button>
      </form>

      {/* Existing Questions */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="">All Categories</option>
            <option value="official_pyq">Official PYQ</option>
            <option value="verified_practice">Verified Practice</option>
            <option value="model">Model Question</option>
          </select>
        </div>

        {questions.map((q) => (
          <div
            key={q._id}
            className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="min-w-0">
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                {q.category}
                {q.examYear ? ` • ${q.examYear}` : ""}
              </span>
              <p className="mt-1.5 text-sm font-medium">{q.questionMl}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(q._id)}
              className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
