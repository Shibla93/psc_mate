import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Bookmark,
  Edit3,
  Loader2,
  Pin,
  Plus,
  Search,
  StickyNote,
  Trash2,
} from "lucide-react";
import { api, extractApiErrorMessage } from "../services/api";
import {
  contentService,
  type BookmarkItemType,
  type BookmarkRecord,
  type NoteRecord,
} from "../services/contentService";

interface SubjectRef {
  _id: string;
  titleMl: string;
}

export function BookmarksNotesPage() {
  const [activeTab, setActiveTab] = useState<"notes" | "bookmarks">("notes");
  const [subjects, setSubjects] = useState<SubjectRef[]>([]);

  // Notes state
  const [notes, setNotes] = useState<NoteRecord[]>([]);
  const [noteSubjectFilter, setNoteSubjectFilter] = useState("");
  const [noteSearch, setNoteSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formSubjectId, setFormSubjectId] = useState("");
  const [formTitle, setFormTitle] = useState("");
  const [formContent, setFormContent] = useState("");
  const [formTags, setFormTags] = useState("");
  const [formPinned, setFormPinned] = useState(false);

  // Bookmarks state
  const [bookmarkFilter, setBookmarkFilter] = useState<
    BookmarkItemType | "all"
  >("all");
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get<{ data: { subjects: SubjectRef[] } }>("/syllabus/subjects")
      .then((res) => {
        if (!active) return;
        const list = res.data.data.subjects;
        setSubjects(list);
        if (list.length > 0) {
          setFormSubjectId((prev) => prev || list[0]._id);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const refreshNotes = useCallback(async () => {
    const list = await contentService.getNotes({
      subjectId: noteSubjectFilter || undefined,
      search: noteSearch,
    });
    setNotes(list);
  }, [noteSearch, noteSubjectFilter]);

  const refreshBookmarks = useCallback(async () => {
    const list = await contentService.getBookmarks(
      bookmarkFilter === "all" ? undefined : bookmarkFilter
    );
    setBookmarks(list);
  }, [bookmarkFilter]);

  useEffect(() => {
    let active = true;
    Promise.all([
      contentService.getNotes({
        subjectId: noteSubjectFilter || undefined,
        search: noteSearch,
      }),
      contentService.getBookmarks(
        bookmarkFilter === "all" ? undefined : bookmarkFilter
      ),
    ])
      .then(([noteList, bmList]) => {
        if (!active) return;
        setNotes(noteList);
        setBookmarks(bmList);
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
  }, [bookmarkFilter, noteSearch, noteSubjectFilter]);

  const resetForm = () => {
    setEditingId(null);
    setFormTitle("");
    setFormContent("");
    setFormTags("");
    setFormPinned(false);
  };

  const handleSaveNote = async (e: FormEvent) => {
    e.preventDefault();
    if (!formSubjectId) return;
    setSaving(true);
    setError("");
    const tags = formTags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      if (editingId) {
        await contentService.updateNote(editingId, {
          subjectId: formSubjectId,
          title: formTitle,
          content: formContent,
          tags,
          isPinned: formPinned,
        });
      } else {
        await contentService.createNote({
          subjectId: formSubjectId,
          title: formTitle,
          content: formContent,
          tags,
          isPinned: formPinned,
        });
      }
      resetForm();
      await refreshNotes();
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleStartEdit = (note: NoteRecord) => {
    setEditingId(note._id);
    setFormSubjectId(note.subjectId._id);
    setFormTitle(note.title);
    setFormContent(note.content);
    setFormTags(note.tags.join(", "));
    setFormPinned(note.isPinned);
  };

  const handleDeleteNote = async (id: string) => {
    try {
      await contentService.deleteNote(id);
      await refreshNotes();
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleRemoveBookmark = async (bm: BookmarkRecord) => {
    if (!bm.itemId) return;
    try {
      await contentService.toggleBookmark({
        itemType: bm.itemType,
        itemId: bm.itemId._id,
      });
      await refreshBookmarks();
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

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("notes")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
            activeTab === "notes"
              ? "bg-indigo-600 text-white shadow-xs"
              : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          }`}
        >
          <StickyNote size={15} />
          Personal Notes ({notes.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("bookmarks")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
            activeTab === "bookmarks"
              ? "bg-indigo-600 text-white shadow-xs"
              : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          }`}
        >
          <Bookmark size={15} />
          Bookmarks ({bookmarks.length})
        </button>
      </div>

      {/* Tab 1: Personal Notes */}
      {activeTab === "notes" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSaveNote}
            className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-5"
          >
            <h3 className="text-base font-bold">
              {editingId ? "Edit Note" : "Create New Note"}
            </h3>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Subject
              </label>
              <select
                value={formSubjectId}
                onChange={(e) => setFormSubjectId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {subjects.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.titleMl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Title
              </label>
              <input
                type="text"
                required
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="Note title..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Content
              </label>
              <textarea
                rows={4}
                required
                value={formContent}
                onChange={(e) => setFormContent(e.target.value)}
                placeholder="Write key facts, dates, or formulas..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={formTags}
                onChange={(e) => setFormTags(e.target.value)}
                placeholder="amendments, kerala, dates"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <input
                type="checkbox"
                checked={formPinned}
                onChange={(e) => setFormPinned(e.target.checked)}
                className="h-4 w-4 rounded accent-indigo-600"
              />
              Pin this note to top
            </label>

            <div className="flex gap-2">
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                disabled={saving}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Plus size={14} />
                )}
                {editingId ? "Update Note" : "Save Note"}
              </button>
            </div>
          </form>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={noteSearch}
                  onChange={(e) => setNoteSearch(e.target.value)}
                  placeholder="Search saved notes..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs outline-none dark:border-slate-700 dark:bg-slate-900"
                />
              </div>

              <select
                value={noteSubjectFilter}
                onChange={(e) => setNoteSubjectFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="">All Subjects</option>
                {subjects.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.titleMl}
                  </option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="h-36 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
            ) : notes.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900">
                <StickyNote className="mx-auto text-slate-400" size={28} />
                <p className="mt-2.5 text-sm font-semibold">No notes found</p>
                <p className="mt-1 text-xs text-slate-500">
                  Save short revision notes organized by subject.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {notes.map((n) => (
                  <div
                    key={n._id}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          {n.isPinned && (
                            <Pin size={13} className="text-indigo-600" />
                          )}
                          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                            {n.subjectId?.titleMl}
                          </span>
                        </div>
                        <h4 className="mt-1.5 text-sm font-bold">{n.title}</h4>
                      </div>

                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(n)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800"
                          aria-label="Edit note"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteNote(n._id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                          aria-label="Delete note"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {n.content}
                    </p>

                    {n.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {n.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Bookmarks */}
      {activeTab === "bookmarks" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All" },
                { id: "Chapter", label: "Chapters" },
                { id: "Question", label: "Questions" },
                { id: "CurrentAffair", label: "Current Affairs" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setBookmarkFilter(f.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${
                  bookmarkFilter === f.id
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {bookmarks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900">
              <Bookmark className="mx-auto text-slate-400" size={28} />
              <p className="mt-2.5 text-sm font-semibold">No bookmarks saved</p>
              <p className="mt-1 text-xs text-slate-500">
                Bookmark important chapters, questions, or current affairs to
                revisit them quickly.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarks.map((bm) => (
                <div
                  key={bm._id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="min-w-0">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                      {bm.itemType}
                    </span>
                    <p className="mt-1.5 text-sm font-semibold">
                      {bm.itemId?.titleMl ||
                        bm.itemId?.questionMl ||
                        "Saved item"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveBookmark(bm)}
                    className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:border-slate-700 dark:hover:bg-rose-950/40"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
