import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { extractApiErrorMessage } from "../../services/api";
import {
  syllabusService,
  type ChapterProgress,
  type SyllabusSubjectNode,
  type SyllabusSummary,
  type SyllabusTopicNode,
  type TopicStats,
  type UpdateProgressPayload,
} from "../../services/syllabusService";

interface SyllabusState {
  summary: SyllabusSummary | null;
  subjects: SyllabusSubjectNode[];
  isLoading: boolean;
  error: string | null;
  savingChapterIds: Record<string, boolean>;
  saveError: string | null;
}

const initialState: SyllabusState = {
  summary: null,
  subjects: [],
  isLoading: false,
  error: null,
  savingChapterIds: {},
  saveError: null,
};

const recomputeTopicStats = (topic: SyllabusTopicNode): TopicStats => {
  let total = topic.chapters.length;
  let completed = topic.chapters.filter(
    (c) => c.progress.status === "completed"
  ).length;
  let inProgress = topic.chapters.filter(
    (c) => c.progress.status === "in_progress"
  ).length;

  for (const child of topic.topics) {
    const childStats = recomputeTopicStats(child);
    total += childStats.totalChapters;
    completed += childStats.completedChapters;
    inProgress += childStats.inProgressChapters;
  }

  topic.stats = {
    totalChapters: total,
    completedChapters: completed,
    inProgressChapters: inProgress,
    completionPercent: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
  return topic.stats;
};

const updateChapterInTopics = (
  topics: SyllabusTopicNode[],
  chapterId: string,
  newProgress: ChapterProgress
): boolean => {
  for (const topic of topics) {
    const match = topic.chapters.find((ch) => ch._id === chapterId);
    if (match) {
      match.progress = newProgress;
      return true;
    }
    if (updateChapterInTopics(topic.topics, chapterId, newProgress)) {
      return true;
    }
  }
  return false;
};

export const fetchSyllabus = createAsyncThunk(
  "syllabus/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await syllabusService.getSyllabus();
    } catch (err) {
      return rejectWithValue(
        extractApiErrorMessage(err, "Failed to load syllabus")
      );
    }
  }
);

export const saveChapterProgress = createAsyncThunk(
  "syllabus/saveProgress",
  async (
    {
      chapterId,
      payload,
    }: { chapterId: string; payload: UpdateProgressPayload },
    { rejectWithValue }
  ) => {
    try {
      const data = await syllabusService.updateChapterProgress(
        chapterId,
        payload
      );
      return { chapterId, data };
    } catch (err) {
      return rejectWithValue(
        extractApiErrorMessage(err, "Failed to save chapter progress")
      );
    }
  }
);

const syllabusSlice = createSlice({
  name: "syllabus",
  initialState,
  reducers: {
    clearSaveError(state) {
      state.saveError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSyllabus.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSyllabus.fulfilled, (state, action) => {
        state.isLoading = false;
        state.summary = action.payload.summary;
        state.subjects = action.payload.subjects;
      })
      .addCase(fetchSyllabus.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || "Failed to load syllabus";
      })
      .addCase(saveChapterProgress.pending, (state, action) => {
        state.savingChapterIds[action.meta.arg.chapterId] = true;
        state.saveError = null;
      })
      .addCase(saveChapterProgress.fulfilled, (state, action) => {
        const { chapterId, data } = action.payload;
        delete state.savingChapterIds[chapterId];

        const nextProgress: ChapterProgress = {
          status: data.progress.status,
          priority: data.progress.priority,
          personalNote: data.progress.personalNote,
          completedAt: data.progress.completedAt,
        };

        let overallTotal = 0;
        let overallCompleted = 0;
        let overallInProgress = 0;

        for (const subject of state.subjects) {
          updateChapterInTopics(subject.topics, chapterId, nextProgress);

          let subTotal = 0;
          let subCompleted = 0;
          let subInProgress = 0;

          for (const topic of subject.topics) {
            const st = recomputeTopicStats(topic);
            subTotal += st.totalChapters;
            subCompleted += st.completedChapters;
            subInProgress += st.inProgressChapters;
          }

          subject.stats = {
            totalChapters: subTotal,
            completedChapters: subCompleted,
            inProgressChapters: subInProgress,
            completionPercent:
              subTotal > 0 ? Math.round((subCompleted / subTotal) * 100) : 0,
          };

          overallTotal += subTotal;
          overallCompleted += subCompleted;
          overallInProgress += subInProgress;
        }

        state.summary = {
          totalSubjects: state.subjects.length,
          totalChapters: overallTotal,
          completedChapters: overallCompleted,
          inProgressChapters: overallInProgress,
          pendingChapters: Math.max(0, overallTotal - overallCompleted),
          completionPercent:
            overallTotal > 0
              ? Math.round((overallCompleted / overallTotal) * 100)
              : 0,
        };
      })
      .addCase(saveChapterProgress.rejected, (state, action) => {
        delete state.savingChapterIds[action.meta.arg.chapterId];
        state.saveError =
          (action.payload as string) || "Failed to save chapter progress";
      });
  },
});

export const { clearSaveError } = syllabusSlice.actions;
export default syllabusSlice.reducer;
