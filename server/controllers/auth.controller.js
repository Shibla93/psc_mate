import { env } from "../config/env.js";
import { Subscription } from "../models/Subscription.js";
import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendPasswordResetEmail } from "../utils/emailUtils.js";
import { getUserSubscriptionSummary } from "../utils/subscriptionUtils.js";
import {
  createPasswordResetToken,
  hashToken,
  signAccessToken,
} from "../utils/tokenUtils.js";

const COOKIE_NAME = "psc_token";

const cookieOptions = () => ({
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: env.nodeEnv === "production" ? "none" : "lax",
});

const sendAuthCookie = (res, token) => {
  res.cookie(COOKIE_NAME, token, {
    ...cookieOptions(),
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, preferredLanguage } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, "An account with this email already exists.");
  }

  const user = await User.create({
    name,
    email,
    password,
    role: "student",
    preferredLanguage: preferredLanguage || "ml",
  });

  await Subscription.create({
    userId: user._id,
    plan: "free",
    status: "active",
  });

  const token = signAccessToken(user);
  sendAuthCookie(res, token);

  res.status(201).json(
    new ApiResponse(201, "Registration successful", {
      user: user.toJSON(),
      token,
      subscription: { plan: "free", status: "active", isPremium: false },
    })
  );
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password.");
  }

  if (!user.isActive) {
    throw new ApiError(403, "Your account is deactivated. Contact support.");
  }

  user.lastLoginAt = new Date();
  await user.save({ validateBeforeSave: false });

  const token = signAccessToken(user);
  sendAuthCookie(res, token);
  const subscription = await getUserSubscriptionSummary(user);

  res.status(200).json(
    new ApiResponse(200, "Login successful", {
      user: user.toJSON(),
      token,
      subscription,
    })
  );
});

export const logout = asyncHandler(async (_req, res) => {
  res.clearCookie(COOKIE_NAME, cookieOptions());

  res.status(200).json(new ApiResponse(200, "Logged out successfully"));
});

export const getMe = asyncHandler(async (req, res) => {
  const subscription = await getUserSubscriptionSummary(req.user);

  res.status(200).json(
    new ApiResponse(200, "Profile loaded", {
      user: req.user.toJSON(),
      subscription,
    })
  );
});

export const updateProfile = asyncHandler(async (req, res) => {
  const allowedFields = [
    "name",
    "preferredLanguage",
    "dailyTargetMinutes",
    "phone",
  ];

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      req.user[field] = req.body[field];
    }
  }

  await req.user.save();

  res.status(200).json(
    new ApiResponse(200, "Profile updated successfully", {
      user: req.user.toJSON(),
    })
  );
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  if (user && user.isActive) {
    const { rawToken, tokenHash } = createPasswordResetToken();
    user.passwordResetTokenHash = tokenHash;
    user.passwordResetExpiresAt = new Date(
      Date.now() + env.resetTokenExpiresMin * 60 * 1000
    );
    await user.save({ validateBeforeSave: false });

    const resetUrl = `${env.clientUrl}/reset-password?token=${rawToken}`;
    await sendPasswordResetEmail({
      to: user.email,
      name: user.name,
      resetUrl,
    });
  }

  res.status(200).json(
    new ApiResponse(
      200,
      "If an account with that email exists, password reset instructions have been sent."
    )
  );
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;
  const tokenHash = hashToken(token);

  const user = await User.findOne({
    passwordResetTokenHash: tokenHash,
    passwordResetExpiresAt: { $gt: new Date() },
  }).select("+passwordResetTokenHash +passwordResetExpiresAt");

  if (!user) {
    throw new ApiError(400, "Password reset token is invalid or expired.");
  }

  user.password = password;
  user.passwordResetTokenHash = undefined;
  user.passwordResetExpiresAt = undefined;
  await user.save();

  res.status(200).json(
    new ApiResponse(
      200,
      "Password reset successful. You can now log in with your new password."
    )
  );
});
