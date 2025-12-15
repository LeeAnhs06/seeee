import { createSlice } from "@reduxjs/toolkit";
import type { initState } from "../../types/user";
import { adduser, deleteuser, edituser, getuser } from "../../api/User.api";

const initState: initState = {
  status: "idle",
  data: [],
  error: null,
};
const userSlice = createSlice({
  name: "user",
  initialState: initState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getuser.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(getuser.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(getuser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || null;
      })
      .addCase(adduser.fulfilled, (state, action) => {
        state.data.push(action.payload);
      })
      .addCase(deleteuser.fulfilled, (state, action) => {
        state.data = state.data.filter((u) => u.id !== action.payload);
      })
      .addCase(edituser.fulfilled, (state, action) => {
        state.data = state.data.map((e) =>
          e.id == action.payload.id ? { ...e, ...action.payload } : e
        );
      });
  },
});
export default userSlice.reducer;