import { api } from "./api";

export type CurrentAffairCategory =
  | "kerala"
  | "national"
  | "international"
  | "science"
  | "sports"
  | "awards"
  | "appointments"
  | "days"
  | "schemes"
  | "other";

export interface CaQuizItem {
  _id: string;
  questionMl: string;
  options: string[];
}

export interface CurrentAffairItem {
  _id: string;
  date: string;
  dateKey: string;
  category: CurrentAffairCategory;
  titleMl: string;
  summaryMl: string;
  keyFactsMl: string[];
  sourceName: string;
  isBookmarked: boolean;
  quizQuestions: CaQuizItem[];
}

export interface CaQuizCheckResult {
  quizId: string;
  selectedOptionIndex: number;
  correctOptionIndex: number;
  isCorrect: boolean;
  explanationMl: string;
}

export type BookmarkItemType = "Chapter" | "Question" | "CurrentAffair";

export interface BookmarkRecord {
  _id: string;
  itemType: BookmarkItemType;
  itemId: {
    _id: string;
    titleMl?: string;
    questionMl?: string;
    summaryMl?: string;
    dateKey?: string;
  } | null;
  note: string;
  createdAt: string;
}

export interface NoteRecord {
  _id: string;
  subjectId: {
    _id: string;
    titleMl: string;
    titleEn?: string;
  };
  chapterId?: {
    _id: string;
    titleMl: string;
  } | null;
  title: string;
  content: string;
  tags: string[];
  isPinned: boolean;
  updatedAt: string;
}

export const contentService = {
  async getCurrentAffairs(params: {
    category?: string;
    dateKey?: string;
    search?: string;
    limit?: number;
  }) {
    const query = new URLSearchParams();
    if (params.category && params.category !== "all") {
      query.set("category", params.category);
    }
    if (params.dateKey) query.set("dateKey", params.dateKey);
    if (params.search?.trim()) query.set("search", params.search.trim());
    if (params.limit) query.set("limit", String(params.limit));
    const qs = query.toString();
    const res = await api.get<{
      success: boolean;
      data: {
        items: CurrentAffairItem[];
        isPreview?: boolean;
        totalAvailableCount?: number;
        previewLimit?: number;
      };
    }>(`/current-affairs${qs ? `?${qs}` : ""}`);
    return res.data.data;
  },

  async checkCaQuiz(
    caId: string,
    quizId: string,
    selectedOptionIndex: number
  ) {
    const res = await api.post<{
      success: boolean;
      data: CaQuizCheckResult;
    }>(`/current-affairs/${caId}/quiz/${quizId}/check`, {
      selectedOptionIndex,
    });
    return res.data.data;
  },

  async toggleBookmark(payload: {
    itemType: BookmarkItemType;
    itemId: string;
    note?: string;
  }) {
    const res = await api.post<{
      success: boolean;
      data: { bookmarked: boolean };
    }>("/bookmarks/toggle", payload);
    return res.data.data;
  },

  async getBookmarks(itemType?: BookmarkItemType) {
    const q = itemType ? `?itemType=${itemType}` : "";
    const res = await api.get<{
      success: boolean;
      data: { bookmarks: BookmarkRecord[] };
    }>(`/bookmarks${q}`);
    return res.data.data.bookmarks;
  },

  async getNotes(params: { subjectId?: string; search?: string }) {
    const query = new URLSearchParams();
    if (params.subjectId) query.set("subjectId", params.subjectId);
    if (params.search?.trim()) query.set("search", params.search.trim());
    const qs = query.toString();
    const res = await api.get<{
      success: boolean;
      data: { notes: NoteRecord[] };
    }>(`/notes${qs ? `?${qs}` : ""}`);
    return res.data.data.notes;
  },

  async createNote(payload: {
    subjectId: string;
    title: string;
    content: string;
    tags?: string[];
    isPinned?: boolean;
  }) {
    const res = await api.post<{
      success: boolean;
      data: { note: NoteRecord };
    }>("/notes", payload);
    return res.data.data.note;
  },

  async updateNote(
    noteId: string,
    payload: {
      subjectId?: string;
      title?: string;
      content?: string;
      tags?: string[];
      isPinned?: boolean;
    }
  ) {
    const res = await api.patch<{
      success: boolean;
      data: { note: NoteRecord };
    }>(`/notes/${noteId}`, payload);
    return res.data.data.note;
  },

  async deleteNote(noteId: string) {
    await api.delete(`/notes/${noteId}`);
  },
};
