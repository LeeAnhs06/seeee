import { createSlice } from "@reduxjs/toolkit";
import type { initialState } from "../../types/Artist";
import { addArtist, getArtist } from "../../api/Artist.api";

const initState: initialState = {
  status: "idle",
  data: [],
  error: null,
};

const artistSlice = createSlice({
  name: "artist",
  initialState: initState,
  reducers: {},
  extraReducers: (builder) => {
    builder 
      .addCase(getArtist.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(getArtist.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(getArtist.rejected, (state, action) => {
        state.status="failed"
        state.error = action.error.message || "Lỗi tải artist";
      });
    builder.addCase(addArtist.fulfilled, (state, action) => {
      state.data.push(action.payload);
    });
  },
});

export default artistSlice.reducer;