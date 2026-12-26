import mongoose from "mongoose";

const appSettingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    examTitle: {
      type: String,
      trim: true,
      default: "Kerala PSC LDC 2027",
    },
    officialExamDate: {
      type: Date,
      default: null,
    },
    isExamDateAnnounced: {
      type: Boolean,
      default: false,
    },
    announcementNote: {
      type: String,
      trim: true,
      default: "",
    },
    updatedBy: {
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

export const AppSetting = mongoose.model("AppSetting", appSettingSchema);
