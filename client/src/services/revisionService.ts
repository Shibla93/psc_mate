import { api } from "./api";

export type RevisionConfidence = "low" | "medium" | "high";
export type RevisionFilter =
  | "all"
  | "due"
  | "upcoming"
  | "needs_revision"
  | "mastered";

export interface RevisionHistoryEntry {
  _id: string;
  revisedAt: string;
  confidence: RevisionConfidence;
  notes: string;
}

export interface RevisionItem {
  _id: string;
  subjectId: {
    _id: string;
    titleMl: string;
    titleEn?: string;
  };
  topicId?: {
    _id: string;
    titleMl: string;
  } | null;
  chapterId: {
    _id: string;
    titleMl: string;
    titleEn?: string;
  };
  scheduleDays: number[];
  currentStepIndex: number;
  nextRevisionDate: string;
  lastRevisedAt: string | null;
  needsExtraRevision: boolean;
  status: "scheduled" | "due" | "mastered";
  isDue?: boolean;
  history: RevisionHistoryEntry[];
}

export interface RevisionStats {
  total: number;
  dueCount: number;
  upcomingCount: number;
  needsExtraCount: number;
  masteredCount: number;
}

export const revisionService = {
  async getRevisions(filter: RevisionFilter = "all") {
    const res = await api.get<{
      success: boolean;
      data: { stats: RevisionStats; revisions: RevisionItem[] };
    }>(`/revisions?filter=${filter}`);
    return res.data.data;
  },

  async createRevision(payload: {
    chapterId: string;
    scheduleDays?: number[];
    startImmediately?: boolean;
  }) {
    const res = await api.post<{
      success: boolean;
      data: { revision: RevisionItem };
    }>("/revisions", payload);
    return res.data.data.revision;
  },

  async completeRevision(
    revisionId: string,
    payload: { confidence: RevisionConfidence; notes?: string }
  ) {
    const res = await api.post<{
      success: boolean;
      data: { revision: RevisionItem };
    }>(`/revisions/${revisionId}/complete`, payload);
    return res.data.data.revision;
  },

  async updateRevision(
    revisionId: string,
    payload: {
      scheduleDays?: number[];
      nextRevisionDate?: string;
      needsExtraRevision?: boolean;
    }
  ) {
    const res = await api.patch<{
      success: boolean;
      data: { revision: RevisionItem };
    }>(`/revisions/${revisionId}`, payload);
    return res.data.data.revision;
  },

  async deleteRevision(revisionId: string) {
    await api.delete(`/revisions/${revisionId}`);
  },
};
