import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Artist } from "../types/Artist";

export const getArtist=createAsyncThunk("artist/getartist",async ()=>{
    const res =await axios.get("http://localhost:8080/artist");
    return res.data
})
export const addArtist=createAsyncThunk("artist/addArtist",async(data:Artist)=>{
    const res=await axios.post("http://localhost:8080/artist",data);
    return res.data
})