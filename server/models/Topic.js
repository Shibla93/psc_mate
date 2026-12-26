import mongoose from "mongoose";

const topicSchema = new mongoose.Schema(
  {
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: [true, "Subject reference is required"],
      index: true,
    },
    parentTopicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Topic",
      default: null,
    },
    code: {
      type: String,
      required: [true, "Topic code is required"],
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

topicSchema.index({ subjectId: 1, code: 1 }, { unique: true });
topicSchema.index({ subjectId: 1, parentTopicId: 1, order: 1 });

export const Topic = mongoose.model("Topic", topicSchema);
