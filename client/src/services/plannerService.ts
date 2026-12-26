import { api } from "./api";

export interface PlannerSubjectRef {
  _id: string;
  titleMl: string;
  titleEn?: string;
  marks?: number;
}

export interface StudyTaskItem {
  _id: string;
  title: string;
  subjectId: PlannerSubjectRef | null;
  targetDate: string | null;
  isCompleted: boolean;
  completedAt: string | null;
}

export interface DailyStudyPlan {
  _id?: string;
  dateKey: string;
  targetMinutes: number;
  selectedSubjectIds: PlannerSubjectRef[];
  tasks: StudyTaskItem[];
}

export interface CalendarPlanSummary {
  dateKey: string;
  targetMinutes: number;
  subjectCount: number;
  totalTasks: number;
  completedTasks: number;
}

export interface PendingTaskItem {
  _id: string;
  dateKey: string;
  title: string;
  subjectTitleMl: string;
  targetDate: string | null;
}

export interface StudySessionItem {
  _id: string;
  subjectId: PlannerSubjectRef;
  dateKey: string;
  durationMinutes: number;
  source: "timer" | "manual";
  notes: string;
  startedAt: string;
  endedAt: string;
}

export const plannerService = {
  async getDailyPlan(dateKey: string) {
    const res = await api.get<{
      success: boolean;
      data: { plan: DailyStudyPlan };
    }>(`/planner?date=${dateKey}`);
    return res.data.data.plan;
  },

  async getCalendarPlans(start: string, end: string) {
    const res = await api.get<{
      success: boolean;
      data: { plans: CalendarPlanSummary[] };
    }>(`/planner/range?start=${start}&end=${end}`);
    return res.data.data.plans;
  },

  async getPendingTasks() {
    const res = await api.get<{
      success: boolean;
      data: { tasks: PendingTaskItem[] };
    }>("/planner/pending");
    return res.data.data.tasks;
  },

  async updateDailyPlan(
    dateKey: string,
    payload: { targetMinutes?: number; selectedSubjectIds?: string[] }
  ) {
    const res = await api.put<{
      success: boolean;
      data: { plan: DailyStudyPlan };
    }>(`/planner/${dateKey}`, payload);
    return res.data.data.plan;
  },

  async addTask(
    dateKey: string,
    payload: {
      title: string;
      subjectId?: string | null;
      targetDate?: string | null;
    }
  ) {
    const res = await api.post<{
      success: boolean;
      data: { plan: DailyStudyPlan };
    }>(`/planner/${dateKey}/tasks`, payload);
    return res.data.data.plan;
  },

  async toggleTask(dateKey: string, taskId: string, isCompleted: boolean) {
    const res = await api.patch<{
      success: boolean;
      data: { plan: DailyStudyPlan };
    }>(`/planner/${dateKey}/tasks/${taskId}`, { isCompleted });
    return res.data.data.plan;
  },

  async deleteTask(dateKey: string, taskId: string) {
    const res = await api.delete<{
      success: boolean;
      data: { plan: DailyStudyPlan };
    }>(`/planner/${dateKey}/tasks/${taskId}`);
    return res.data.data.plan;
  },

  async getSessions(dateKey?: string) {
    const query = dateKey ? `?date=${dateKey}` : "";
    const res = await api.get<{
      success: boolean;
      data: { sessions: StudySessionItem[] };
    }>(`/sessions${query}`);
    return res.data.data.sessions;
  },

  async logSession(payload: {
    subjectId: string;
    dateKey?: string;
    durationMinutes: number;
    source: "timer" | "manual";
    notes?: string;
  }) {
    const res = await api.post<{
      success: boolean;
      data: { session: StudySessionItem };
    }>("/sessions", payload);
    return res.data.data.session;
  },
};
