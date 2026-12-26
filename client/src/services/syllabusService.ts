import { api } from "./api";

export type ProgressStatus = "not_started" | "in_progress" | "completed";
export type ChapterPriority = "low" | "medium" | "high";

export interface ChapterProgress {
  status: ProgressStatus;
  priority: ChapterPriority;
  personalNote: string;
  completedAt: string | null;
}

export interface SubtopicItem {
  _id: string;
  titleMl: string;
  titleEn?: string;
  order: number;
}

export interface SyllabusChapter {
  _id: string;
  code: string;
  titleMl: string;
  titleEn?: string;
  subtopics: SubtopicItem[];
  estimatedMinutes: number;
  order: number;
  progress: ChapterProgress;
}

export interface TopicStats {
  totalChapters: number;
  completedChapters: number;
  inProgressChapters: number;
  completionPercent: number;
}

export interface SyllabusTopicNode {
  _id: string;
  code: string;
  titleMl: string;
  titleEn?: string;
  order: number;
  parentTopicId: string | null;
  topics: SyllabusTopicNode[];
  chapters: SyllabusChapter[];
  stats: TopicStats;
}

export interface SyllabusSubjectNode {
  _id: string;
  code: string;
  titleMl: string;
  titleEn?: string;
  marks: number;
  order: number;
  stats: TopicStats;
  topics: SyllabusTopicNode[];
}

export interface SyllabusSummary {
  totalSubjects: number;
  totalChapters: number;
  completedChapters: number;
  inProgressChapters: number;
  pendingChapters: number;
  completionPercent: number;
}

export interface SyllabusResponseData {
  summary: SyllabusSummary;
  subjects: SyllabusSubjectNode[];
}

export interface UpdateProgressPayload {
  status?: ProgressStatus;
  priority?: ChapterPriority;
  personalNote?: string;
}

export interface UpdateProgressResponseData {
  progress: ChapterProgress & { chapterId: string };
  summary: {
    totalChapters: number;
    completedChapters: number;
    pendingChapters: number;
    completionPercent: number;
  };
  subjectSummary: {
    subjectId: string;
    totalChapters: number;
    completedChapters: number;
    completionPercent: number;
  };
}

export const syllabusService = {
  async getSyllabus() {
    const res = await api.get<{
      success: boolean;
      data: SyllabusResponseData;
    }>("/syllabus");
    return res.data.data;
  },

  async updateChapterProgress(
    chapterId: string,
    payload: UpdateProgressPayload
  ) {
    const res = await api.put<{
      success: boolean;
      data: UpdateProgressResponseData;
    }>(`/progress/${chapterId}`, payload);
    return res.data.data;
  },
};
