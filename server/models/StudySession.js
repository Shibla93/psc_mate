import mongoose from "mongoose";

const studySessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required"],
    },
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: [true, "Subject reference is required"],
    },
    chapterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chapter",
      default: null,
    },
    dateKey: {
      type: String,
      required: [true, "Date key (YYYY-MM-DD) is required"],
      match: [/^\d{4}-\d{2}-\d{2}$/, "Date key must be YYYY-MM-DD"],
    },
    startedAt: {
      type: Date,
      required: [true, "Start time is required"],
    },
    endedAt: {
      type: Date,
      required: [true, "End time is required"],
    },
    durationMinutes: {
      type: Number,
      required: [true, "Duration in minutes is required"],
      min: [1, "Session must be at least 1 minute"],
      max: [720, "Single session cannot exceed 720 minutes"],
    },
    source: {
      type: String,
      enum: ["timer", "manual"],
      default: "timer",
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, "Session notes cannot exceed 500 characters"],
      default: "",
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

studySessionSchema.index({ userId: 1, startedAt: -1 });
studySessionSchema.index({ userId: 1, dateKey: 1 });
studySessionSchema.index({ userId: 1, subjectId: 1 });

export const StudySession = mongoose.model("StudySession", studySessionSchema);
