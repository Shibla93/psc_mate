import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { extractApiErrorMessage } from "../../services/api";
import {
  dashboardService,
  type DashboardData,
} from "../../services/dashboardService";

interface DashboardState {
  data: DashboardData | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  data: null,
  isLoading: false,
  error: null,
};

export const fetchDashboard = createAsyncThunk(
  "dashboard/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await dashboardService.getDashboard();
    } catch (err) {
      return rejectWithValue(
        extractApiErrorMessage(err, "Failed to load dashboard data")
      );
    }
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboard.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDashboard.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchDashboard.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as string) || "Failed to load dashboard data";
      });
  },
});

export default dashboardSlice.reducer;
