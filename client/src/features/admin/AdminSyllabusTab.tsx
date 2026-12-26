import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { fetchSyllabus } from "../../redux/slices/syllabusSlice";
import { adminService } from "../../services/adminService";
import { extractApiErrorMessage } from "../../services/api";
import type { SyllabusTopicNode } from "../../services/syllabusService";

const flattenTopics = (topics: SyllabusTopicNode[]): SyllabusTopicNode[] => {
  const list: SyllabusTopicNode[] = [];
  for (const t of topics) {
    list.push(t);
    list.push(...flattenTopics(t.topics));
  }
  return list;
};

export function AdminSyllabusTab() {
  const dispatch = useAppDispatch();
  const { subjects } = useAppSelector((state) => state.syllabus);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Subject form
  const [subCode, setSubCode] = useState("");
  const [subTitleMl, setSubTitleMl] = useState("");
  const [subMarks, setSubMarks] = useState(10);

  // Topic form
  const [topicSubjectId, setTopicSubjectId] = useState("");
  const [topicCode, setTopicCode] = useState("");
  const [topicTitleMl, setTopicTitleMl] = useState("");

  // Chapter form
  const [chSubjectId, setChSubjectId] = useState("");
  const [chTopicId, setChTopicId] = useState("");
  const [chCode, setChCode] = useState("");
  const [chTitleMl, setChTitleMl] = useState("");
  const [chSubtopicsText, setChSubtopicsText] = useState("");

  useEffect(() => {
    if (subjects.length === 0) {
      dispatch(fetchSyllabus());
    }
  }, [dispatch, subjects.length]);

  const activeTopicSubjectId = topicSubjectId || subjects[0]?._id || "";
  const activeChSubjectId = chSubjectId || subjects[0]?._id || "";

  const availableTopics = useMemo(() => {
    const subj = subjects.find((s) => s._id === activeChSubjectId);
    return subj ? flattenTopics(subj.topics) : [];
  }, [activeChSubjectId, subjects]);

  const activeChTopicId =
    chTopicId && availableTopics.some((t) => t._id === chTopicId)
      ? chTopicId
      : availableTopics[0]?._id || "";

  const notify = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 2500);
  };

  const handleAddSubject = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await adminService.createSubject({
        code: subCode,
        titleMl: subTitleMl,
        marks: Number(subMarks),
        order: subjects.length + 1,
      });
      setSubCode("");
      setSubTitleMl("");
      dispatch(fetchSyllabus());
      notify("Subject added.");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleAddTopic = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await adminService.createTopic({
        subjectId: activeTopicSubjectId,
        code: topicCode,
        titleMl: topicTitleMl,
      });
      setTopicCode("");
      setTopicTitleMl("");
      dispatch(fetchSyllabus());
      notify("Topic added.");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleAddChapter = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const subtopics = chSubtopicsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((titleMl, idx) => ({ titleMl, order: idx + 1 }));

      await adminService.createChapter({
        subjectId: activeChSubjectId,
        topicId: activeChTopicId,
        code: chCode,
        titleMl: chTitleMl,
        subtopics,
      });
      setChCode("");
      setChTitleMl("");
      setChSubtopicsText("");
      dispatch(fetchSyllabus());
      notify("Chapter added.");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleDeleteChapter = async (chapterId: string) => {
    try {
      await adminService.deleteChapter(chapterId);
      dispatch(fetchSyllabus());
      notify("Chapter removed.");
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

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Add Subject */}
        <form
          onSubmit={handleAddSubject}
          className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
        >
          <h4 className="text-sm font-bold">Add Subject</h4>
          <input
            type="text"
            required
            value={subCode}
            onChange={(e) => setSubCode(e.target.value)}
            placeholder="Code (e.g. kerala-renaissance)"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <input
            type="text"
            required
            value={subTitleMl}
            onChange={(e) => setSubTitleMl(e.target.value)}
            placeholder="Malayalam Title"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <input
            type="number"
            required
            min={0}
            max={100}
            value={subMarks}
            onChange={(e) => setSubMarks(Number(e.target.value))}
            placeholder="Marks"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Plus size={14} /> Add Subject
          </button>
        </form>

        {/* Add Topic */}
        <form
          onSubmit={handleAddTopic}
          className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
        >
          <h4 className="text-sm font-bold">Add Topic</h4>
          <select
            value={activeTopicSubjectId}
            onChange={(e) => setTopicSubjectId(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            {subjects.map((s) => (
              <option key={s._id} value={s._id}>
                {s.titleMl}
              </option>
            ))}
          </select>
          <input
            type="text"
            required
            value={topicCode}
            onChange={(e) => setTopicCode(e.target.value)}
            placeholder="Topic code (e.g. renaissance-leaders)"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <input
            type="text"
            required
            value={topicTitleMl}
            onChange={(e) => setTopicTitleMl(e.target.value)}
            placeholder="Topic Malayalam Title"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Plus size={14} /> Add Topic
          </button>
        </form>

        {/* Add Chapter */}
        <form
          onSubmit={handleAddChapter}
          className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
        >
          <h4 className="text-sm font-bold">Add Chapter & Subtopics</h4>
          <select
            value={activeChSubjectId}
            onChange={(e) => setChSubjectId(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            {subjects.map((s) => (
              <option key={s._id} value={s._id}>
                {s.titleMl}
              </option>
            ))}
          </select>
          <select
            value={activeChTopicId}
            onChange={(e) => setChTopicId(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            {availableTopics.map((t) => (
              <option key={t._id} value={t._id}>
                {t.titleMl}
              </option>
            ))}
          </select>
          <input
            type="text"
            required
            value={chCode}
            onChange={(e) => setChCode(e.target.value)}
            placeholder="Chapter code (e.g. kr1)"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <input
            type="text"
            required
            value={chTitleMl}
            onChange={(e) => setChTitleMl(e.target.value)}
            placeholder="Chapter Malayalam Title"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <textarea
            rows={2}
            value={chSubtopicsText}
            onChange={(e) => setChSubtopicsText(e.target.value)}
            placeholder="Subtopics (one per line, optional)"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <button
            type="submit"
            disabled={!activeChTopicId}
            className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Plus size={14} /> Add Chapter
          </button>
        </form>
      </div>

      {/* Existing Syllabus Overview */}
      <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h4 className="text-sm font-bold">
          Current Syllabus Chapters ({subjects.length} subjects)
        </h4>
        {subjects.map((subj) => (
          <details
            key={subj._id}
            className="rounded-xl border border-slate-200 p-3 dark:border-slate-800"
          >
            <summary className="cursor-pointer text-xs font-bold">
              {subj.titleMl} ({subj.stats.totalChapters} chapters • {subj.marks}{" "}
              marks)
            </summary>
            <div className="mt-3 space-y-2">
              {flattenTopics(subj.topics).map((topic) => (
                <div key={topic._id} className="pl-2">
                  <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {topic.titleMl}
                  </p>
                  <ul className="mt-1 space-y-1">
                    {topic.chapters.map((ch) => (
                      <li
                        key={ch._id}
                        className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300"
                      >
                        <span className="truncate">{ch.titleMl}</span>
                        <button
                          type="button"
                          onClick={() => handleDeleteChapter(ch._id)}
                          className="ml-2 text-slate-400 hover:text-rose-600"
                          aria-label="Delete chapter"
                        >
                          <Trash2 size={13} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
