import { CheckCircle2, Crown, Loader2, RefreshCw, Smartphone, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch } from "../redux/hooks";
import { checkAuthSession } from "../redux/slices/authSlice";

interface UpgradePassModalProps {
  open: boolean;
  onClose: () => void;
  contextMessage?: string;
}

const PASS_FEATURES = [
  "One-time ₹99 payment unlocks everything (not per test!)",
  "All 53+ Official Mock Tests & Full LDC Papers",
  "1,250+ Verified PYQs & Topic Practice Bank",
  "Full 2023–2026 Current Affairs, Daily Updates & MCQs",
  "Valid until LDC 2027 exam completes",
];

export function UpgradePassModal({
  open,
  onClose,
  contextMessage,
}: UpgradePassModalProps) {
  const dispatch = useAppDispatch();
  const [checking, setChecking] = useState(false);

  if (!open) return null;

  const handleRefreshAccess = async () => {
    setChecking(true);
    try {
      await dispatch(checkAuthSession());
      onClose();
    } finally {
      setChecking(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-indigo-200/70 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close upgrade popup"
          className="absolute right-4 top-4 rounded-full bg-white/15 p-1.5 text-white transition hover:bg-white/25"
        >
          <X size={18} />
        </button>

        {/* Top Header */}
        <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 px-6 pb-6 pt-7 text-white">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-950">
            <Sparkles size={12} /> Launch Offer • Limited Time
          </span>
          <h3 className="mt-3 flex items-center gap-2 text-2xl font-extrabold">
            <Crown className="text-amber-300" size={24} />
            LDC 2027 Exam Pass
          </h3>
          {contextMessage && (
            <p className="mt-1.5 text-xs text-indigo-100/95">{contextMessage}</p>
          )}

          <div className="mt-4 flex items-baseline gap-2.5">
            <span className="text-4xl font-black text-amber-300">₹99</span>
            <span className="text-lg font-semibold text-indigo-200/80 line-through">
              ₹299
            </span>
            <span className="rounded-full bg-emerald-500/25 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
              One-Time • All Access
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-4 p-6">
          <ul className="space-y-2.5">
            {PASS_FEATURES.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
            <p className="font-bold">How to Unlock Instantly:</p>
            <p className="mt-1">
              1. Pay <strong>₹99 via GPay / UPI</strong> (DM{" "}
              <strong>&quot;PASS&quot;</strong> on Instagram or message us on
              WhatsApp for the QR code).
              <br />
              2. Share your registered email &amp; payment screenshot.
              <br />
              3. Access is activated within minutes!
            </p>
          </div>

          <Link
            to="/pay"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-xs font-extrabold text-slate-950 shadow-xs transition hover:bg-amber-300"
          >
            <Smartphone size={15} />
            Pay ₹99 Now (GPay / PhonePe / UPI)
          </Link>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              disabled={checking}
              onClick={handleRefreshAccess}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {checking ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <RefreshCw size={14} />
              )}
              Already Paid? Refresh Access
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Continue Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
