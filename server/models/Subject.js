import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, "Subject code is required"],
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
    marks: {
      type: Number,
      required: [true, "Marks weightage is required"],
      min: [0, "Marks cannot be negative"],
      max: [100, "Marks cannot exceed 100"],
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

subjectSchema.index({ isActive: 1, order: 1 });

export const Subject = mongoose.model("Subject", subjectSchema);
