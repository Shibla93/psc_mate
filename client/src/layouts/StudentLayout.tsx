import { useState, type ReactNode } from "react";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Newspaper,
  RotateCcw,
  ShieldCheck,
  StickyNote,
  Sun,
  UserCircle2,
  X,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { logoutUser } from "../redux/slices/authSlice";

const navItems = [
  { name: "Dashboard", shortName: "Home", path: "/", icon: LayoutDashboard },
  { name: "Syllabus", shortName: "Syllabus", path: "/syllabus", icon: BookOpen },
  { name: "Study Planner", shortName: "Planner", path: "/planner", icon: CalendarDays },
  { name: "Mock Tests", shortName: "Tests", path: "/tests", icon: ClipboardCheck },
  { name: "Revision", shortName: "Revision", path: "/revision", icon: RotateCcw },
  { name: "Current Affairs", shortName: "News", path: "/current-affairs", icon: Newspaper },
  { name: "Notes & Saved", shortName: "Notes", path: "/notes", icon: StickyNote },
  { name: "Analytics", shortName: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "Profile", shortName: "Profile", path: "/profile", icon: UserCircle2 },
];

const mobileBottomItems = navItems.slice(0, 4);
const mobileMoreItems = navItems.slice(4);

interface StudentLayoutProps {
  children: ReactNode;
}

export function StudentLayout({ children }: StudentLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { apiStatus } = useAppSelector((state) => state.app);
  const { user } = useAppSelector((state) => state.auth);

  const isAdmin = user?.role === "admin";
  const sidebarItems = isAdmin
    ? [...navItems, { name: "Admin Panel", shortName: "Admin", path: "/admin", icon: ShieldCheck }]
    : navItems;
  const moreSheetItems = isAdmin
    ? [...mobileMoreItems, { name: "Admin Panel", shortName: "Admin", path: "/admin", icon: ShieldCheck }]
    : mobileMoreItems;

  const activeNav =
    sidebarItems.find((item) => item.path === location.pathname) || navItems[0];

  const apiDotClass = {
    idle: "bg-slate-400",
    checking: "bg-amber-400 animate-pulse",
    connected: "bg-emerald-500",
    disconnected: "bg-rose-500",
  }[apiStatus];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100 md:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden w-68 shrink-0 flex-col justify-between border-r border-slate-200/80 bg-white px-5 py-6 dark:border-slate-800 dark:bg-slate-900 md:flex">
        <div>
          <div className="flex items-center gap-3 px-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-500 text-white shadow-md shadow-indigo-600/20">
              <GraduationCap size={22} />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                PSC Mate
              </h1>
              <p className="text-xs font-medium text-slate-400">
                Kerala PSC LDC 2027
              </p>
            </div>
          </div>

          <nav className="mt-8 space-y-1.5">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-indigo-50 font-semibold text-indigo-600 shadow-xs dark:bg-indigo-500/15 dark:text-indigo-300"
                        : "text-slate-600 hover:bg-slate-100/80 dark:text-slate-400 dark:hover:bg-slate-800"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-800/70">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              {user?.name?.charAt(0).toUpperCase() || "S"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                {user?.name || "Student"}
              </p>
              <p className="truncate text-xs text-slate-400">{user?.email}</p>
            </div>
          </div>

          <button
            onClick={() => dispatch(logoutUser())}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile More Sheet */}
      {moreOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/40 md:hidden"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="w-full rounded-t-3xl bg-white p-5 pb-8 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold">More Modules</h3>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {moreSheetItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-2xl border p-3.5 text-sm font-semibold transition ${
                        isActive
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200"
                          : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      }`
                    }
                  >
                    <Icon size={18} />
                    {item.name}
                  </NavLink>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col pb-20 md:pb-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 px-4 py-3.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/85 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-500 text-white md:hidden">
                <GraduationCap size={19} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                  {activeNav.name}
                </h2>
                <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
                  Welcome back, {user?.name || "Aspirant"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span
                title={`API status: ${apiStatus}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <span className={`h-2 w-2 rounded-full ${apiDotClass}`} />
                <span className="hidden sm:inline">
                  {apiStatus === "connected" ? "Synced" : apiStatus}
                </span>
              </span>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle light or dark mode"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
              </button>

              <Link
                to="/profile"
                aria-label="Open profile"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 md:hidden"
              >
                {user?.name?.charAt(0).toUpperCase() || "S"}
              </Link>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-white/95 px-2 py-1.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 md:hidden">
        <div className="grid grid-cols-5 gap-1">
          {mobileBottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-medium transition ${
                    isActive
                      ? "bg-indigo-50 font-semibold text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"
                      : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                  }`
                }
              >
                <Icon size={20} />
                <span className="mt-0.5">{item.shortName}</span>
              </NavLink>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            className="flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400"
          >
            <Menu size={20} />
            <span className="mt-0.5">More</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
