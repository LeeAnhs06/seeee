import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getAds = createAsyncThunk("ads/getAds", async () => {
  const res = await axios.get("http://localhost:8080/Ads");
  return res.data;
});
