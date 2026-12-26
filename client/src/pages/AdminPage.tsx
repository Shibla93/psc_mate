import { useState } from "react";
import {
  BookOpen,
  ClipboardCheck,
  FileQuestion,
  LayoutDashboard,
  Newspaper,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AdminCurrentAffairsTab } from "../features/admin/AdminCurrentAffairsTab";
import { AdminOverviewTab } from "../features/admin/AdminOverviewTab";
import { AdminQuestionsTab } from "../features/admin/AdminQuestionsTab";
import { AdminStudentsTab } from "../features/admin/AdminStudentsTab";
import { AdminSyllabusTab } from "../features/admin/AdminSyllabusTab";
import { AdminTestsTab } from "../features/admin/AdminTestsTab";

type AdminTabId =
  | "overview"
  | "students"
  | "syllabus"
  | "questions"
  | "tests"
  | "current_affairs";

const TABS = [
  { id: "overview" as const, label: "Overview", icon: LayoutDashboard },
  { id: "students" as const, label: "Students", icon: Users },
  { id: "syllabus" as const, label: "Syllabus", icon: BookOpen },
  { id: "questions" as const, label: "Questions", icon: FileQuestion },
  { id: "tests" as const, label: "Mock Tests", icon: ClipboardCheck },
  { id: "current_affairs" as const, label: "Current Affairs", icon: Newspaper },
];

export function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTabId>("overview");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900 p-5 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h3 className="text-lg font-bold">Admin Control Panel</h3>
            <p className="text-xs text-slate-300">
              Manage students, official syllabus, verified questions, mock
              tests, and current affairs.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === tab.id
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "overview" && <AdminOverviewTab />}
      {activeTab === "students" && <AdminStudentsTab />}
      {activeTab === "syllabus" && <AdminSyllabusTab />}
      {activeTab === "questions" && <AdminQuestionsTab />}
      {activeTab === "tests" && <AdminTestsTab />}
      {activeTab === "current_affairs" && <AdminCurrentAffairsTab />}
    </div>
  );
}
