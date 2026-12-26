import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { checkApiHealth } from "../../services/api";

export type ApiStatus = "idle" | "checking" | "connected" | "disconnected";

interface AppState {
  apiStatus: ApiStatus;
  apiMessage: string;
}

const initialState: AppState = {
  apiStatus: "idle",
  apiMessage: "",
};

export const fetchApiHealth = createAsyncThunk(
  "app/fetchApiHealth",
  async () => {
    const result = await checkApiHealth();
    return result.message;
  }
);

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchApiHealth.pending, (state) => {
        state.apiStatus = "checking";
      })
      .addCase(fetchApiHealth.fulfilled, (state, action) => {
        state.apiStatus = "connected";
        state.apiMessage = action.payload;
      })
      .addCase(fetchApiHealth.rejected, (state) => {
        state.apiStatus = "disconnected";
        state.apiMessage = "Backend unreachable";
      });
  },
});

export default appSlice.reducer;
