import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required"],
      index: true,
    },
    plan: {
      type: String,
      enum: ["free", "monthly", "yearly", "exam_pass"],
      default: "free",
    },
    status: {
      type: String,
      enum: ["active", "expired", "cancelled", "pending"],
      default: "active",
    },
    startsAt: {
      type: Date,
      default: Date.now,
    },
    expiresAt: {
      type: Date,
      default: null,
      validate: {
        validator(value) {
          if (
            this.plan !== "free" &&
            this.plan !== "exam_pass" &&
            !value
          ) {
            return false;
          }
          return true;
        },
        message: "Expiry date is required for paid subscription plans",
      },
    },
    amountInr: {
      type: Number,
      default: 0,
      min: [0, "Amount cannot be negative"],
    },
    paymentProvider: {
      type: String,
      trim: true,
      default: "",
    },
    paymentReference: {
      type: String,
      trim: true,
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

subscriptionSchema.index({ userId: 1, status: 1, expiresAt: 1 });

subscriptionSchema.methods.isValidPremium = function () {
  if (this.plan === "free" || this.status !== "active") {
    return false;
  }
  return !this.expiresAt || this.expiresAt > new Date();
};

export const Subscription = mongoose.model("Subscription", subscriptionSchema);
