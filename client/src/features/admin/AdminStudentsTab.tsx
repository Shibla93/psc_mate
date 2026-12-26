import { useCallback, useEffect, useState } from "react";
import { Crown, Loader2, Search, ShieldAlert, UserCheck } from "lucide-react";
import { extractApiErrorMessage } from "../../services/api";
import {
  adminService,
  type AdminStudentRecord,
  type SubscriptionPlan,
} from "../../services/adminService";

const PLAN_LABELS: Record<SubscriptionPlan, string> = {
  free: "Free",
  exam_pass: "LDC 2027 Pass",
  monthly: "Monthly",
  yearly: "Yearly",
};

export function AdminStudentsTab() {
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState<AdminStudentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Manual GPay/UPI plan drawer state
  const [managingStudentId, setManagingStudentId] = useState<string | null>(
    null
  );
  const [plan, setPlan] = useState<SubscriptionPlan>("exam_pass");
  const [amountInr, setAmountInr] = useState(299);
  const [paymentRef, setPaymentRef] = useState("");
  const [savingPlan, setSavingPlan] = useState(false);

  const fetchList = useCallback(async (q: string) => {
    const list = await adminService.getStudents(q);
    setStudents(list);
  }, []);

  useEffect(() => {
    let active = true;
    adminService
      .getStudents(search)
      .then((list) => {
        if (active) {
          setStudents(list);
          setError("");
        }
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
  }, [search]);

  const handleToggleActive = async (student: AdminStudentRecord) => {
    try {
      await adminService.setStudentActive(student._id, !student.isActive);
      await fetchList(search);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    }
  };

  const openPlanEditor = (student: AdminStudentRecord) => {
    if (managingStudentId === student._id) {
      setManagingStudentId(null);
      return;
    }
    const currentPlan = student.subscription?.plan || "free";
    setManagingStudentId(student._id);
    setPlan(currentPlan === "free" ? "exam_pass" : currentPlan);
    setAmountInr(
      student.subscription?.amountInr || 299
    );
    setPaymentRef(student.subscription?.paymentReference || "");
  };

  const handleSavePlan = async (student: AdminStudentRecord) => {
    setSavingPlan(true);
    setError("");
    try {
      await adminService.setStudentSubscription(student._id, {
        plan,
        amountInr: plan === "free" ? 0 : Number(amountInr) || 0,
        paymentReference: paymentRef.trim(),
      });
      setManagingStudentId(null);
      await fetchList(search);
      setNotice(
        `Updated ${student.name}'s access to ${PLAN_LABELS[plan]}.`
      );
      window.setTimeout(() => setNotice(""), 3000);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setSavingPlan(false);
    }
  };

  return (
    <div className="space-y-4">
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

      <div className="relative max-w-md">
        <Search
          size={16}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search students by name or email..."
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none dark:border-slate-700 dark:bg-slate-900"
        />
      </div>

      {loading ? (
        <div className="h-40 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      ) : students.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          No registered students found.
        </div>
      ) : (
        <div className="space-y-3">
          {students.map((stu) => {
            const sub = stu.subscription;
            const subPlan = sub?.plan || "free";
            const isExpired = sub?.status === "expired";
            const isEditing = managingStudentId === stu._id;

            return (
              <div
                key={stu._id}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {stu.name}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          subPlan !== "free" && !isExpired
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                            : isExpired
                              ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                              : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        <Crown size={11} />
                        {isExpired ? "Expired" : PLAN_LABELS[subPlan]}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          stu.isActive
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                            : "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
                        }`}
                      >
                        {stu.isActive ? "Active" : "Deactivated"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {stu.email}
                      {subPlan === "exam_pass"
                        ? sub?.expiresAt
                          ? ` • Until Exam (${new Date(sub.expiresAt).toLocaleDateString()})`
                          : " • Valid until LDC 2027 exam completes"
                        : sub?.expiresAt && subPlan !== "free"
                          ? ` • Expires: ${new Date(sub.expiresAt).toLocaleDateString()}`
                          : ""}
                      {sub?.paymentReference
                        ? ` • Ref: ${sub.paymentReference}`
                        : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openPlanEditor(stu)}
                      className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300"
                    >
                      <Crown size={13} />
                      Manage Plan
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleActive(stu)}
                      className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold ${
                        stu.isActive
                          ? "bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300"
                          : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300"
                      }`}
                    >
                      {stu.isActive ? (
                        <>
                          <ShieldAlert size={13} /> Deactivate
                        </>
                      ) : (
                        <>
                          <UserCheck size={13} /> Activate
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {isEditing && (
                  <div className="mt-4 grid gap-3 rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/20 sm:grid-cols-12">
                    <div className="sm:col-span-3">
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                        Plan
                      </label>
                      <select
                        value={plan}
                        onChange={(e) => {
                          const next = e.target.value as SubscriptionPlan;
                          setPlan(next);
                          setAmountInr(next === "free" ? 0 : 299);
                        }}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
                      >
                        <option value="exam_pass">
                          LDC 2027 Exam Pass (One-Time)
                        </option>
                        <option value="free">Free</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                        Amount (₹)
                      </label>
                      <input
                        type="number"
                        min={0}
                        disabled={plan === "free"}
                        value={amountInr}
                        onChange={(e) => setAmountInr(Number(e.target.value))}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900"
                      />
                    </div>

                    <div className="sm:col-span-4">
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                        GPay UTR / Instagram DM Note
                      </label>
                      <input
                        type="text"
                        value={paymentRef}
                        onChange={(e) => setPaymentRef(e.target.value)}
                        placeholder="e.g. GPay #123456 / @insta_handle"
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
                      />
                    </div>

                    <div className="flex items-end gap-2 sm:col-span-3">
                      <button
                        type="button"
                        disabled={savingPlan}
                        onClick={() => handleSavePlan(stu)}
                        className="inline-flex w-full items-center justify-center gap-1 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                      >
                        {savingPlan && (
                          <Loader2 size={13} className="animate-spin" />
                        )}
                        Activate Plan
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
