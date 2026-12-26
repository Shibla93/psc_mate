import { useEffect, useState, type FormEvent } from "react";
import {
  BookOpen,
  CalendarClock,
  ClipboardCheck,
  Loader2,
  Newspaper,
  Save,
  Users,
} from "lucide-react";
import { extractApiErrorMessage } from "../../services/api";
import {
  adminService,
  type AdminStats,
  type ExamSettingRecord,
} from "../../services/adminService";

export function AdminOverviewTab() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [setting, setSetting] = useState<ExamSettingRecord>({
    examTitle: "Kerala PSC LDC 2027",
    isExamDateAnnounced: false,
    officialExamDate: null,
    announcementNote: "",
  });
  const [dateInput, setDateInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([adminService.getStats(), adminService.getExamSetting()])
      .then(([s, cfg]) => {
        if (!active) return;
        setStats(s);
        setSetting(cfg);
        setDateInput(
          cfg.officialExamDate
            ? new Date(cfg.officialExamDate).toISOString().slice(0, 10)
            : ""
        );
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
  }, []);

  const handleSaveSetting = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSaved("");
    try {
      const updated = await adminService.updateExamSetting({
        ...setting,
        officialExamDate:
          setting.isExamDateAnnounced && dateInput ? dateInput : null,
      });
      setSetting(updated);
      setSaved("Exam countdown settings updated.");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="h-28 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}
      {saved && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {saved}
        </div>
      )}

      {stats && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Registered Students",
              value: stats.students.total,
              sub: `${stats.students.active} active`,
              icon: Users,
            },
            {
              label: "Syllabus Chapters",
              value: stats.syllabus.chapters,
              sub: `${stats.syllabus.subjects} subjects • ${stats.syllabus.topics} topics`,
              icon: BookOpen,
            },
            {
              label: "Questions & Tests",
              value: stats.assessments.totalQuestions,
              sub: `${stats.assessments.pyqQuestions} PYQs • ${stats.assessments.publishedMockTests} live tests`,
              icon: ClipboardCheck,
            },
            {
              label: "Current Affairs",
              value: stats.currentAffairs.published,
              sub: `${stats.currentAffairs.total} total entries`,
              icon: Newspaper,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <Icon size={20} className="text-indigo-600" />
                <p className="mt-3 text-xs font-medium text-slate-500">
                  {card.label}
                </p>
                <h4 className="mt-1 text-2xl font-extrabold">{card.value}</h4>
                <p className="mt-0.5 text-[11px] text-slate-400">{card.sub}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* Official Exam Date Setting */}
      <form
        onSubmit={handleSaveSetting}
        className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center gap-2">
          <CalendarClock size={18} className="text-indigo-600" />
          <h3 className="text-base font-bold">
            Official LDC 2027 Exam Countdown Configuration
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Exam Title
            </label>
            <input
              type="text"
              value={setting.examTitle}
              onChange={(e) =>
                setSetting((prev) => ({ ...prev, examTitle: e.target.value }))
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Official Exam Date (only when announced)
            </label>
            <input
              type="date"
              disabled={!setting.isExamDateAnnounced}
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={setting.isExamDateAnnounced}
            onChange={(e) =>
              setSetting((prev) => ({
                ...prev,
                isExamDateAnnounced: e.target.checked,
              }))
            }
            className="h-4 w-4 rounded accent-indigo-600"
          />
          Official Kerala PSC LDC 2027 exam date has been announced
        </label>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {saving ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Save size={14} />
            )}
            Save Exam Config
          </button>
        </div>
      </form>
    </div>
  );
}
