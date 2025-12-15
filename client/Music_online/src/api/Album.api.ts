import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { album } from "../types/Album";

export const getAlbum=createAsyncThunk("music/getalbum",async()=>{
    const res=await axios.get("http://localhost:8080/Album");
    return res.data;
})
export const editalbum=createAsyncThunk("album/addalbum",async(data:album)=>{
    const res=await axios.patch(`http://localhost:8080/Album/${data.id}`,data)
    return res.data
})