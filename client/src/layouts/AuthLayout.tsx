import type { ReactNode } from "react";
import { Award, BookOpenCheck, Flame, Sparkles } from "lucide-react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const highlights = [
  {
    icon: BookOpenCheck,
    text: "Official Kerala PSC LDC Syllabus & Chapter Tracking",
  },
  {
    icon: Flame,
    text: "Daily Study Planner, Streaks & Smart Revision",
  },
  {
    icon: Award,
    text: "Practice Tests, PYQs & Performance Analytics",
  },
];

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-teal-50/40 px-4 py-6 sm:px-6 lg:flex lg:items-center lg:justify-center lg:px-8">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-indigo-950/5 lg:grid-cols-12">
        {/* Brand Panel */}
        <div className="relative flex flex-col justify-between bg-gradient-to-br from-indigo-600 via-indigo-700 to-teal-600 p-7 text-white sm:p-10 lg:col-span-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Sparkles size={14} />
              Kerala PSC LDC 2027
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight">
              PSC Mate
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-indigo-100">
              Your smart, structured study companion built for Kerala PSC LDC
              2027 aspirants.
            </p>
          </div>

          <div className="mt-8 space-y-3.5">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm backdrop-blur-sm"
                >
                  <Icon size={18} className="shrink-0 text-teal-200" />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-xs text-indigo-200/90">
            Consistent Study • Smart Revision • Rank-Ready Preparation
          </p>
        </div>

        {/* Form Panel */}
        <div className="p-6 sm:p-10 lg:col-span-7">
          <div className="mx-auto max-w-md">
            <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
            <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>
            <div className="mt-7">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
