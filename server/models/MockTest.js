import mongoose from "mongoose";

const mockTestSchema = new mongoose.Schema(
  {
    titleMl: {
      type: String,
      required: [true, "Mock test Malayalam title is required"],
      trim: true,
    },
    titleEn: {
      type: String,
      trim: true,
      default: "",
    },
    testType: {
      type: String,
      enum: ["subject", "chapter", "full_mock"],
      required: [true, "Test type is required"],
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
    questionIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question",
      },
    ],
    durationMinutes: {
      type: Number,
      required: [true, "Duration in minutes is required"],
      min: [5, "Duration must be at least 5 minutes"],
      max: [180, "Duration cannot exceed 180 minutes"],
    },
    marksPerQuestion: {
      type: Number,
      default: 1,
      min: [0.25, "Marks per question must be positive"],
    },
    negativeMark: {
      type: Number,
      default: 0.33,
      min: [0, "Negative mark cannot be negative"],
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    isPremium: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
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

mockTestSchema.index({ testType: 1, isPublished: 1 });
mockTestSchema.index({ subjectId: 1, isPublished: 1 });

export const MockTest = mongoose.model("MockTest", mockTestSchema);
