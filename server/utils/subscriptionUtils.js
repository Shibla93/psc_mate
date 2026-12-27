import { Subscription } from "../models/Subscription.js";

export const hasActivePremiumPass = async (user) => {
  if (!user) return false;
  if (user.role === "admin") return true;

  const userId = user._id || user.id;
  if (!userId) return false;

  const activeSub = await Subscription.findOne({
    userId,
    status: "active",
  }).sort({ createdAt: -1 });

  return Boolean(activeSub && activeSub.isValidPremium());
};

export const getUserSubscriptionSummary = async (user) => {
  if (!user) {
    return { plan: "free", status: "active", isPremium: false };
  }
  if (user.role === "admin") {
    return { plan: "exam_pass", status: "active", isPremium: true };
  }

  const userId = user._id || user.id;
  const activeSub = await Subscription.findOne({
    userId,
    status: "active",
  }).sort({ createdAt: -1 });

  if (!activeSub) {
    return { plan: "free", status: "active", isPremium: false };
  }

  const isPremium = activeSub.isValidPremium();
  const isExpired =
    activeSub.plan !== "free" &&
    activeSub.expiresAt &&
    activeSub.expiresAt <= new Date();

  return {
    plan: activeSub.plan,
    status: isExpired ? "expired" : activeSub.status,
    expiresAt: activeSub.expiresAt || null,
    isPremium,
  };
};
