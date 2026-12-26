import mongoose from "mongoose";

const optionSchema = new mongoose.Schema(
  {
    textMl: {
      type: String,
      required: [true, "Option Malayalam text is required"],
      trim: true,
    },
    textEn: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: false }
);

const questionSchema = new mongoose.Schema(
  {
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
      default: null,
    },
    category: {
      type: String,
      enum: ["official_pyq", "verified_practice", "model"],
      required: [true, "Question category is required"],
    },
    examName: {
      type: String,
      trim: true,
      default: "",
    },
    examYear: {
      type: Number,
      default: null,
    },
    questionMl: {
      type: String,
      required: [true, "Question text is required"],
      trim: true,
    },
    questionEn: {
      type: String,
      trim: true,
      default: "",
    },
    options: {
      type: [optionSchema],
      validate: {
        validator(arr) {
          return Array.isArray(arr) && arr.length === 4;
        },
        message: "Exactly 4 options are required",
      },
    },
    correctOptionIndex: {
      type: Number,
      required: [true, "Correct option index is required"],
      min: [0, "Option index must be between 0 and 3"],
      max: [3, "Option index must be between 0 and 3"],
    },
    explanationMl: {
      type: String,
      trim: true,
      default: "",
    },
    explanationEn: {
      type: String,
      trim: true,
      default: "",
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    },
    isVerified: {
      type: Boolean,
      default: false,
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

questionSchema.index({ subjectId: 1, category: 1, isActive: 1 });
questionSchema.index({ chapterId: 1, isActive: 1 });

export const Question = mongoose.model("Question", questionSchema);
