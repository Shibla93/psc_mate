import mongoose from "mongoose";

const studyTaskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxlength: [200, "Task title cannot exceed 200 characters"],
    },
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      default: null,
    },
    chapterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chapter",
      default: null,
    },
    targetDate: {
      type: Date,
      default: null,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { _id: true }
);

const studyPlanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required"],
    },
    dateKey: {
      type: String,
      required: [true, "Date key (YYYY-MM-DD) is required"],
      match: [/^\d{4}-\d{2}-\d{2}$/, "Date key must be YYYY-MM-DD"],
    },
    planDate: {
      type: Date,
      required: [true, "Plan date is required"],
    },
    targetMinutes: {
      type: Number,
      default: 180,
      min: [15, "Target must be at least 15 minutes"],
      max: [960, "Target cannot exceed 960 minutes"],
    },
    selectedSubjectIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subject",
      },
    ],
    tasks: {
      type: [studyTaskSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

studyPlanSchema.index({ userId: 1, dateKey: 1 }, { unique: true });
studyPlanSchema.index({ userId: 1, planDate: 1 });

export const StudyPlan = mongoose.model("StudyPlan", studyPlanSchema);
