import { createSlice } from "@reduxjs/toolkit";
import type { PackageState, Package } from "../../types/Package";
import type { RootState } from "../store";
import { getPackage} from "../../api/Package.api";

const initialState: PackageState = {
  data: [],
  status: "idle",
  error: null,
};

const packageSlice = createSlice({
  name: "package",
  initialState,
  reducers: {
    addPackage: (state, action: { payload: Package }) => {
      state.data.push(action.payload);
    },
    updatePackage: (state, action: { payload: Package }) => {
      state.data = state.data.map((pkg) =>
        pkg.id === action.payload.id ? action.payload : pkg
      );
    },
    deletePackage: (state, action: { payload: number }) => {
      state.data = state.data.filter((pkg) => pkg.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getPackage.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(getPackage.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(getPackage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Something went wrong";
      })
  },
});

export const { addPackage, updatePackage, deletePackage } =packageSlice.actions;
export const selectPackages = (state: RootState) => state.Package.data;
export const selectPackageStatus = (state: RootState) => state.Package.status;
export const selectPackageError = (state: RootState) => state.Package.error;
export default packageSlice.reducer;
