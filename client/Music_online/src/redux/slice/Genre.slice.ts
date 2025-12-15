import { createSlice } from "@reduxjs/toolkit";
import type { initialState } from "../../types/genre";
import { getGender } from "../../api/Genre.api";


const initialState: initialState = {
  data: [],
  error: null,
  status: "idle",
};
const GenreReducer = createSlice({
  name: "Genre",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getGender.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(getGender.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(getGender.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});
export default GenreReducer.reducer