import { createSlice } from "@reduxjs/toolkit";
import type { initialState } from "../../types/Music";
import { editmusic, getMusic } from "../../api/Music.api";

const initialState: initialState = {
  data: [],
  error: null,
  status: "idle",
};
const MusicReducer = createSlice({
  name: "music",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getMusic.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(getMusic.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(getMusic.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(editmusic.fulfilled, (state, action) => {
        state.status = "success";
        state.data = state.data.map((e) =>
          e.id === action.payload.id ? { ...e, ...action.payload } : e
        );
      });
  },
});
export default MusicReducer.reducer;
