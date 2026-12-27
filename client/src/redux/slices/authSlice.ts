import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { extractApiErrorMessage, TOKEN_STORAGE_KEY } from "../../services/api";
import {
  authService,
  type AuthUser,
  type LoginPayload,
  type RegisterPayload,
  type UpdateProfilePayload,
  type UserSubscription,
} from "../../services/authService";

interface AuthState {
  user: AuthUser | null;
  subscription: UserSubscription | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  isSubmitting: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  subscription: null,
  isAuthenticated: false,
  isInitializing: true,
  isSubmitting: false,
  error: null,
};

export const checkAuthSession = createAsyncThunk(
  "auth/checkSession",
  async (_, { rejectWithValue }) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!token) {
      return rejectWithValue("No active session");
    }

    try {
      const response = await authService.getMe();
      return response.data;
    } catch {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      return rejectWithValue("Session expired");
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (payload: RegisterPayload, { rejectWithValue }) => {
    try {
      const response = await authService.register(payload);
      localStorage.setItem(TOKEN_STORAGE_KEY, response.data.token);
      return response.data;
    } catch (err) {
      return rejectWithValue(extractApiErrorMessage(err, "Registration failed"));
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      const response = await authService.login(payload);
      localStorage.setItem(TOKEN_STORAGE_KEY, response.data.token);
      return response.data;
    } catch (err) {
      return rejectWithValue(extractApiErrorMessage(err, "Login failed"));
    }
  }
);

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  try {
    await authService.logout();
  } finally {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
});

export const updateUserProfile = createAsyncThunk(
  "auth/updateProfile",
  async (payload: UpdateProfilePayload, { rejectWithValue }) => {
    try {
      const response = await authService.updateProfile(payload);
      return response.data.user;
    } catch (err) {
      return rejectWithValue(
        extractApiErrorMessage(err, "Could not update profile")
      );
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkAuthSession.pending, (state) => {
        state.isInitializing = true;
      })
      .addCase(checkAuthSession.fulfilled, (state, action) => {
        state.isInitializing = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.subscription = action.payload.subscription;
      })
      .addCase(checkAuthSession.rejected, (state) => {
        state.isInitializing = false;
        state.isAuthenticated = false;
        state.user = null;
        state.subscription = null;
      })
      .addCase(registerUser.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.subscription = action.payload.subscription || {
          plan: "free",
          status: "active",
          isPremium: false,
        };
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = (action.payload as string) || "Registration failed";
      })
      .addCase(loginUser.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.subscription = action.payload.subscription || {
          plan: "free",
          status: "active",
          isPremium: action.payload.user.role === "admin",
        };
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = (action.payload as string) || "Login failed";
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.subscription = null;
        state.isAuthenticated = false;
        state.error = null;
      })
      .addCase(updateUserProfile.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.user = action.payload;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = (action.payload as string) || "Profile update failed";
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
