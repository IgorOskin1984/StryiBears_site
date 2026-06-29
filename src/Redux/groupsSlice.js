import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchGroups, fetchChildren } from "../api/sheetsApi";

// Асинхронні дії
export const loadGroups = createAsyncThunk("groups/loadGroups", async () => {
  return await fetchGroups();
});

export const loadChildren = createAsyncThunk(
  "groups/loadChildren",
  async () => {
    return await fetchChildren();
  },
);

const groupsSlice = createSlice({
  name: "groups",
  initialState: {
    groups: [],
    children: [],
    status: "idle", // 'idle' | 'loading' | 'success' | 'error'
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadGroups.pending, (state) => {
        state.status = "loading";
      })
      .addCase(loadGroups.fulfilled, (state, action) => {
        state.status = "success";
        state.groups = action.payload;
      })
      .addCase(loadGroups.rejected, (state, action) => {
        state.status = "error";
        state.error = action.error.message;
      })
      .addCase(loadChildren.fulfilled, (state, action) => {
        state.children = action.payload;
      });
  },
});

export default groupsSlice.reducer;
