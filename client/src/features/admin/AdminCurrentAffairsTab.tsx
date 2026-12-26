import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import {
  adminService,
  type AdminCurrentAffairRecord,
} from "../../services/adminService";
import { extractApiErrorMessage } from "../../services/api";
import type { CurrentAffairCategory } from "../../services/contentService";

export function AdminCurrentAffairsTab() {
  const [items, setItems] = useState<AdminCurrentAffairRecord[]>([]);
  const [dateKey, setDateKey] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [category, setCategory] = useState<CurrentAffairCategory>("kerala");
  const [titleMl, setTitleMl] = useState("");
  const [summaryMl, setSummaryMl] = useState("");
  const [factsText, setFactsText] = useState("");
  const [sourceName, setSourceName] = useState("");
  const [isPublished, setIsPublished] = useState(true);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadList = useCallback(async () => {
    const list = await adminService.getCurrentAffairs();
    setItems(list);
  }, []);

  useEffect(() => {
    let active = true;
    adminService
      .getCurrentAffairs()
      .then((list) => {
        if (active) setItems(list);
      })
      .catch((err) => {
        if (active) setError(extractApiErrorMessage(err));
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const keyFactsMl = factsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

      await adminService.createCurrentAffair({
        dateKey,
        category,
        titleMl,
        summaryMl,
        keyFactsMl,
        sourceName,
        isPublished,
      });
      setTitleMl("");
      setSummaryMl("");
      setFactsText("");
      setSourceName("");
      await loadList();
      setNotice("Current affair entry saved.");
      window.setTimeout(() => setNotice(""), 2500);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleTogglePublish = async (item: AdminCurrentAffairRecord) => {
    try {
      await adminService.updateCurrentAffair(item._id, {
        isPublished: !item.isPublished,
      });
      await loadList();
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await adminService.deleteCurrentAffair(id);
      await loadList();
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

      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
      >
        <h4 className="text-sm font-bold">Publish Verified Current Affairs</h4>

        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="date"
            required
            value={dateKey}
            onChange={(e) => setDateKey(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as CurrentAffairCategory)
            }
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="kerala">Kerala</option>
            <option value="national">National</option>
            <option value="international">International</option>
            <option value="science">Science & Tech</option>
            <option value="sports">Sports</option>
            <option value="awards">Awards</option>
            <option value="appointments">Appointments</option>
            <option value="days">Important Days</option>
            <option value="schemes">Schemes</option>
            <option value="other">Other</option>
          </select>

          <input
            type="text"
            value={sourceName}
            onChange={(e) => setSourceName(e.target.value)}
            placeholder="Source (e.g. PIB / PRD Kerala)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
        </div>

        <input
          type="text"
          required
          value={titleMl}
          onChange={(e) => setTitleMl(e.target.value)}
          placeholder="Malayalam Headline..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />

        <textarea
          rows={3}
          required
          value={summaryMl}
          onChange={(e) => setSummaryMl(e.target.value)}
          placeholder="Detailed Malayalam explanation..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />

        <textarea
          rows={2}
          value={factsText}
          onChange={(e) => setFactsText(e.target.value)}
          placeholder="Key facts (one fact per line)"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
        />

        <label className="inline-flex items-center gap-2 text-xs">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="h-4 w-4 accent-indigo-600"
          />
          Publish immediately
        </label>

        <div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Plus size={14} /> Save Current Affair
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item._id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase text-slate-400">
                {item.dateKey} • {item.category}
              </p>
              <h4 className="mt-0.5 text-sm font-bold">{item.titleMl}</h4>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleTogglePublish(item)}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  item.isPublished
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                    : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {item.isPublished ? <Eye size={13} /> : <EyeOff size={13} />}
                {item.isPublished ? "Published" : "Draft"}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item._id)}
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
