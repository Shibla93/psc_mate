import mongoose from "mongoose";

const bookmarkSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required"],
    },
    itemType: {
      type: String,
      enum: ["Chapter", "Question", "CurrentAffair"],
      required: [true, "Bookmark item type is required"],
    },
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Bookmarked item reference is required"],
      refPath: "itemType",
    },
    note: {
      type: String,
      trim: true,
      maxlength: [300, "Bookmark note cannot exceed 300 characters"],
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

bookmarkSchema.index({ userId: 1, itemType: 1, itemId: 1 }, { unique: true });
bookmarkSchema.index({ userId: 1, createdAt: -1 });

export const Bookmark = mongoose.model("Bookmark", bookmarkSchema);
