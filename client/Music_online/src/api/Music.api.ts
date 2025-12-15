import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Music } from "../types/Music";

export const getMusic=createAsyncThunk("music/getmusic",async()=>{
    const res=await axios.get("http://localhost:8080/Music");
    return res.data;
})
export const editmusic=createAsyncThunk("music/editmusic",async(data:Music)=>{
    const res=await axios.patch(`http://localhost:8080/Music/${data.id}`,data);
    return res.data
})