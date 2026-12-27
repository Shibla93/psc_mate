import { useState, type FormEvent } from "react";
import { CheckCircle2, Crown, Loader2, LogOut, Save, User } from "lucide-react";
import { UpgradePassModal } from "../components/UpgradePassModal";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { logoutUser, updateUserProfile } from "../redux/slices/authSlice";
import type { PreferredLanguage } from "../services/authService";

export function ProfilePage() {
  const dispatch = useAppDispatch();
  const { user, subscription, isSubmitting, error } = useAppSelector(
    (state) => state.auth
  );

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [dailyTargetMinutes, setDailyTargetMinutes] = useState(
    user?.dailyTargetMinutes || 180
  );
  const [preferredLanguage, setPreferredLanguage] =
    useState<PreferredLanguage>(user?.preferredLanguage || "ml");
  const [savedNotice, setSavedNotice] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const isPremiumAccess =
    user?.role === "admin" || Boolean(subscription?.isPremium);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSavedNotice(false);
    const result = await dispatch(
      updateUserProfile({
        name,
        phone,
        dailyTargetMinutes: Number(dailyTargetMinutes),
        preferredLanguage,
      })
    );
    if (updateUserProfile.fulfilled.match(result)) {
      setSavedNotice(true);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Profile Hero Card */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-600 p-6 text-white shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
            <User size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold">{user?.name}</h3>
            <p className="text-sm text-indigo-100">{user?.email}</p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-1 sm:items-end">
          <div className="flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide">
            <Crown size={14} />
            {subscription?.plan === "exam_pass"
              ? "LDC 2027 Exam Pass"
              : `${subscription?.plan || "free"} Plan`}
          </div>
          {subscription?.plan === "exam_pass" ? (
            <span className="text-[11px] text-indigo-100">
              {subscription.expiresAt
                ? `Valid until exam (${new Date(subscription.expiresAt).toLocaleDateString()})`
                : "Valid until LDC 2027 exam completes"}
            </span>
          ) : !isPremiumAccess ? (
            <button
              type="button"
              onClick={() => setUpgradeOpen(true)}
              className="mt-1 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-extrabold text-slate-950 shadow-xs transition hover:bg-amber-300"
            >
              Upgrade All-Access • ₹99
            </button>
          ) : (
            subscription?.plan !== "free" &&
            subscription?.expiresAt && (
              <span className="text-[11px] text-indigo-100">
                Expires {new Date(subscription.expiresAt).toLocaleDateString()}
              </span>
            )
          )}
        </div>
      </div>

      {/* Settings Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Profile & Study Target
        </h4>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/50 dark:text-rose-300">
            {error}
          </div>
        )}

        {savedNotice && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/50 dark:text-emerald-300">
            <CheckCircle2 size={18} />
            Profile updated successfully.
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Phone (Optional)
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 9876543210"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Daily Study Target (Minutes)
            </label>
            <input
              type="number"
              min={15}
              max={960}
              step={15}
              value={dailyTargetMinutes}
              onChange={(e) => setDailyTargetMinutes(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Approx. {(dailyTargetMinutes / 60).toFixed(1)} hours / day
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Syllabus Language
            </label>
            <select
              value={preferredLanguage}
              onChange={(e) =>
                setPreferredLanguage(e.target.value as PreferredLanguage)
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="ml">Malayalam (മലയാളം)</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={() => dispatch(logoutUser())}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/50 dark:text-rose-300"
          >
            <LogOut size={16} />
            Logout
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:opacity-70"
          >
            {isSubmitting ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Save size={16} />
            )}
            Save Changes
          </button>
        </div>
      </form>

      <UpgradePassModal
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        contextMessage="Pay ₹99 once to unlock ALL 53+ Mock Tests, 1,250+ Official PYQs & Full Current Affairs."
      />
    </div>
  );
}
