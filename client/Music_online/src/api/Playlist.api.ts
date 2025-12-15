import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getPlaylist=createAsyncThunk("music/playlist",async()=>{
    const res=await axios.get("http://localhost:8080/Playlist");
    return res.data;
})