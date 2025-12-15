import { createSlice } from "@reduxjs/toolkit";
import type { AdsState } from "../../types/Ads";
import { getAds } from "../../api/Ads.api";

const initialState: AdsState = {
  data: [],
  status: "idle",
  error: null,
};

const adsReducer = createSlice({
  name: "ads",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAds.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getAds.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(getAds.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Lỗi khi tải quảng cáo";
      });
  },
});

export default adsReducer.reducer;
