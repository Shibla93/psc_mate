import mongoose from "mongoose";

const subtopicSchema = new mongoose.Schema(
  {
    titleMl: {
      type: String,
      required: [true, "Subtopic Malayalam title is required"],
      trim: true,
    },
    titleEn: {
      type: String,
      trim: true,
      default: "",
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { _id: true }
);

const chapterSchema = new mongoose.Schema(
  {
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: [true, "Subject reference is required"],
    },
    topicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Topic",
      required: [true, "Topic reference is required"],
    },
    code: {
      type: String,
      required: [true, "Chapter code is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    titleMl: {
      type: String,
      required: [true, "Malayalam title is required"],
      trim: true,
    },
    titleEn: {
      type: String,
      trim: true,
      default: "",
    },
    subtopics: {
      type: [subtopicSchema],
      default: [],
    },
    estimatedMinutes: {
      type: Number,
      default: 45,
      min: [5, "Estimated minutes must be at least 5"],
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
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

chapterSchema.index({ topicId: 1, order: 1 });
chapterSchema.index({ subjectId: 1, isActive: 1 });

export const Chapter = mongoose.model("Chapter", chapterSchema);
