import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getPackage=createAsyncThunk("music/package",async()=>{
    const res=await axios.get("http://localhost:8080/Package");
    return res.data;
})