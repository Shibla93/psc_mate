import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  ExternalLink,
  GraduationCap,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const OFFER_PRICE_INR = 99;
const ORIGINAL_PRICE_INR = 299;

const INCLUDED_FEATURES = [
  "ALL 91 Official Mock Tests & Full LDC Papers",
  "4,600+ Verified Official PYQs & Practice Bank",
  "Complete 2023–2026 Current Affairs, Daily Updates & Quizzes",
  "Syllabus Tracker (247 Chapters), Planner & Smart Revision",
  "One-time payment — valid until LDC 2027 exam completes",
];

export function PayPage() {
  const [copied, setCopied] = useState(false);

  const upiId = (import.meta.env.VITE_UPI_ID || "").trim();
  const upiName = (import.meta.env.VITE_UPI_NAME || "PSC Mate").trim();
  const instagramHandle = (
    import.meta.env.VITE_INSTAGRAM_HANDLE || "pscmate_ldc"
  )
    .trim()
    .replace(/^@/, "");
  const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(
    /\D/g,
    ""
  );
  const hasWhatsapp = whatsappNumber.length >= 10;
  const whatsappUrl = hasWhatsapp
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Hi, I paid ₹${OFFER_PRICE_INR} for PSC Mate LDC 2027 Pass. Here is my screenshot and registered email:`
      )}`
    : "";

  const hasUpiId = Boolean(upiId && upiId.includes("@"));
  const upiDeepLink = hasUpiId
    ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
        upiName
      )}&am=${OFFER_PRICE_INR}&cu=INR&tn=${encodeURIComponent(
        "PSC Mate LDC 2027 Pass"
      )}`
    : "";

  const instagramDmUrl = `https://ig.me/m/${encodeURIComponent(instagramHandle)}`;

  const handleCopyUpi = async () => {
    if (!hasUpiId) return;
    try {
      await navigator.clipboard.writeText(upiId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:py-12">
      <div className="mx-auto max-w-lg space-y-5">
        {/* Top Brand Bar */}
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-500 text-white shadow-md shadow-indigo-600/20">
              <GraduationCap size={21} />
            </div>
            <div>
              <p className="text-base font-extrabold leading-tight">PSC Mate</p>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Kerala PSC LDC 2027
              </p>
            </div>
          </Link>

          <Link
            to="/login"
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            Sign In
          </Link>
        </div>

        {/* Main Checkout Card */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-indigo-950/5 dark:border-slate-800 dark:bg-slate-900">
          {/* Header */}
          <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 px-6 pb-6 pt-7 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-950">
              <Sparkles size={12} /> Launch Offer • All-Access Pass
            </span>

            <h1 className="mt-3 flex items-center gap-2 text-2xl font-extrabold">
              <Crown className="text-amber-300" size={24} />
              LDC 2027 Exam Pass
            </h1>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-4xl font-black text-amber-300">
                ₹{OFFER_PRICE_INR}
              </span>
              <span className="text-lg font-semibold text-indigo-200/80 line-through">
                ₹{ORIGINAL_PRICE_INR}
              </span>
              <span className="rounded-full bg-emerald-500/25 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                One-Time Payment
              </span>
            </div>
            <p className="mt-1.5 text-xs text-indigo-100/90">
              Pay once — unlocks everything (not per test). Valid until LDC 2027
              exam completes.
            </p>
          </div>

          <div className="space-y-5 p-6">
            {/* UPI Redirect / Copy Section */}
            {hasUpiId ? (
              <div className="space-y-3">
                <a
                  href={upiDeepLink}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-700"
                >
                  <Smartphone size={18} />
                  Pay ₹{OFFER_PRICE_INR} with GPay / PhonePe / Paytm
                </a>
                <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">
                  Opens your UPI app with ₹{OFFER_PRICE_INR} pre-filled
                  (Android). On iPhone/PC, copy the UPI ID below:
                </p>

                <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/70">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      UPI ID
                    </p>
                    <p className="truncate font-mono text-sm font-bold text-slate-900 dark:text-white">
                      {upiId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      copied
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-900 text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                    }`}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                <p className="font-bold">Direct UPI Payment via Instagram DM</p>
                <p className="mt-1 leading-relaxed">
                  Message <strong>@{instagramHandle}</strong> on Instagram to
                  get the active GPay QR / UPI ID for the{" "}
                  <strong>₹{OFFER_PRICE_INR}</strong> Launch Offer.
                </p>
              </div>
            )}

            {/* After Payment Steps */}
            <div className="space-y-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/20">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-900 dark:text-emerald-300">
                <ShieldCheck size={15} /> After Payment — Unlock in 5 Minutes
              </p>
              <ol className="list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-emerald-950/90 dark:text-emerald-100/90">
                <li>
                  Create your free account at{" "}
                  <Link
                    to="/register"
                    className="font-bold underline decoration-emerald-500"
                  >
                    PSC Mate
                  </Link>{" "}
                  (if you haven&apos;t already).
                </li>
                <li>
                  Send your <strong>Payment Screenshot</strong> +{" "}
                  <strong>registered Email ID</strong>{" "}
                  {hasWhatsapp ? (
                    <>
                      on <strong>WhatsApp</strong> (or{" "}
                      <strong>@{instagramHandle}</strong>).
                    </>
                  ) : (
                    <>
                      to <strong>@{instagramHandle}</strong>.
                    </>
                  )}
                </li>
                <li>
                  We verify and activate your{" "}
                  <strong>LDC 2027 Exam Pass</strong> within minutes!
                </li>
              </ol>

              <div className="flex flex-col gap-2">
                {hasWhatsapp && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                  >
                    <MessageCircle size={15} />
                    Send Screenshot on WhatsApp <ExternalLink size={13} />
                  </a>
                )}

                <a
                  href={instagramDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                    hasWhatsapp
                      ? "border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300"
                      : "bg-emerald-600 text-white hover:bg-emerald-700"
                  }`}
                >
                  Send Screenshot on @{instagramHandle}{" "}
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            {/* Included Features */}
            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wide text-slate-400">
                What You Unlock
              </p>
              <ul className="space-y-2">
                {INCLUDED_FEATURES.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200 sm:text-sm"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2 pt-1 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300"
              >
                Try 3 Free Sample Tests <ArrowRight size={13} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
              >
                Already Registered? Login
              </Link>
            </div>
          </div>
        </div>

        <p className="text-center text-[11px] text-slate-400">
          Need help? DM{" "}
          <a
            href={instagramDmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 dark:text-indigo-400"
          >
            @{instagramHandle}
          </a>{" "}
          on Instagram.
        </p>
      </div>
    </div>
  );
}
