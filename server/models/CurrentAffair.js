import mongoose from "mongoose";

const caQuizSchema = new mongoose.Schema(
  {
    questionMl: {
      type: String,
      required: [true, "Quiz question is required"],
      trim: true,
    },
    options: {
      type: [String],
      validate: {
        validator(arr) {
          return Array.isArray(arr) && arr.length === 4;
        },
        message: "Quiz question must have 4 options",
      },
    },
    correctOptionIndex: {
      type: Number,
      required: true,
      min: 0,
      max: 3,
    },
    explanationMl: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: true }
);

const currentAffairSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: [true, "Current affair date is required"],
    },
    dateKey: {
      type: String,
      required: [true, "Date key (YYYY-MM-DD) is required"],
      match: [/^\d{4}-\d{2}-\d{2}$/, "Date key must be YYYY-MM-DD"],
    },
    category: {
      type: String,
      enum: [
        "kerala",
        "national",
        "international",
        "science",
        "sports",
        "awards",
        "appointments",
        "days",
        "schemes",
        "other",
      ],
      required: [true, "Category is required"],
    },
    titleMl: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    summaryMl: {
      type: String,
      required: [true, "Summary explanation is required"],
      trim: true,
    },
    keyFactsMl: {
      type: [String],
      default: [],
    },
    quizQuestions: {
      type: [caQuizSchema],
      default: [],
    },
    sourceName: {
      type: String,
      trim: true,
      default: "",
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    publishedBy: {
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

currentAffairSchema.index({ isPublished: 1, date: -1 });
currentAffairSchema.index({ category: 1, date: -1 });

export const CurrentAffair = mongoose.model(
  "CurrentAffair",
  currentAffairSchema
);
