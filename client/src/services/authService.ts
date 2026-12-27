import { api } from "./api";

export type UserRole = "student" | "admin";
export type PreferredLanguage = "ml" | "en";

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  preferredLanguage: PreferredLanguage;
  dailyTargetMinutes: number;
  targetExam: string;
  phone: string;
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface UserSubscription {
  plan: "free" | "monthly" | "yearly" | "exam_pass";
  status: "active" | "expired" | "cancelled" | "pending";
  expiresAt?: string | null;
  isPremium?: boolean;
}

interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  preferredLanguage?: PreferredLanguage;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface UpdateProfilePayload {
  name?: string;
  preferredLanguage?: PreferredLanguage;
  dailyTargetMinutes?: number;
  phone?: string;
}

export const authService = {
  async register(payload: RegisterPayload) {
    const res = await api.post<
      ApiEnvelope<{
        user: AuthUser;
        token: string;
        subscription?: UserSubscription;
      }>
    >("/auth/register", payload);
    return res.data;
  },

  async login(payload: LoginPayload) {
    const res = await api.post<
      ApiEnvelope<{
        user: AuthUser;
        token: string;
        subscription?: UserSubscription;
      }>
    >("/auth/login", payload);
    return res.data;
  },

  async logout() {
    const res = await api.post<ApiEnvelope<null>>("/auth/logout");
    return res.data;
  },

  async getMe() {
    const res = await api.get<
      ApiEnvelope<{ user: AuthUser; subscription: UserSubscription }>
    >("/auth/me");
    return res.data;
  },

  async updateProfile(payload: UpdateProfilePayload) {
    const res = await api.patch<ApiEnvelope<{ user: AuthUser }>>(
      "/auth/profile",
      payload
    );
    return res.data;
  },

  async forgotPassword(email: string) {
    const res = await api.post<ApiEnvelope<null>>("/auth/forgot-password", {
      email,
    });
    return res.data;
  },

  async resetPassword(token: string, password: string) {
    const res = await api.post<ApiEnvelope<null>>("/auth/reset-password", {
      token,
      password,
    });
    return res.data;
  },
};
