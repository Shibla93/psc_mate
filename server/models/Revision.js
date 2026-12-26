import mongoose from "mongoose";

const revisionHistorySchema = new mongoose.Schema(
  {
    revisedAt: {
      type: Date,
      default: Date.now,
    },
    confidence: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [300, "Revision note cannot exceed 300 characters"],
      default: "",
    },
  },
  { _id: true }
);

const revisionSchema = new mongoose.Schema(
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
    topicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Topic",
      default: null,
    },
    chapterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chapter",
      required: [true, "Chapter reference is required"],
    },
    scheduleDays: {
      type: [Number],
      default: [1, 3, 7, 30],
      validate: {
        validator(arr) {
          return Array.isArray(arr) && arr.length > 0 && arr.every((d) => d >= 1);
        },
        message: "Revision schedule must contain positive day intervals",
      },
    },
    currentStepIndex: {
      type: Number,
      default: 0,
      min: 0,
    },
    nextRevisionDate: {
      type: Date,
      required: [true, "Next revision date is required"],
    },
    lastRevisedAt: {
      type: Date,
      default: null,
    },
    needsExtraRevision: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["scheduled", "due", "mastered"],
      default: "scheduled",
    },
    history: {
      type: [revisionHistorySchema],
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

revisionSchema.index({ userId: 1, chapterId: 1 }, { unique: true });
revisionSchema.index({ userId: 1, nextRevisionDate: 1, status: 1 });

export const Revision = mongoose.model("Revision", revisionSchema);
